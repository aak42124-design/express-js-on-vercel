// Cloud TTS via Supabase Edge Function (server-side ElevenLabs proxy).
// The API key never reaches the browser — it's stored only in Supabase's server-side env.

import { supabase } from "./supabase";
import { getCachedAudio, setCachedAudio } from "./audio-cache";

const VOICE_IDS: Record<string, string> = {
  fr: "EXAVITQu4vr4xnSDxMaL",  // Bella — warm, expressive French female
  de: "MF3mGyEYCl7XYWbV9V6O",  // Elli — clear German female
  es: "pFZP5JQG7iQjIQuC4Bku",  // Lily — natural Spanish female
  en: "21m00Tcm4TlvDq8ikWAM",  // Rachel — warm, clear English female
  ar: "EUojVLG1QfxaqqH4ce6s",  // Razan — Academic, clear MSA female
};

export function isCloudTtsAvailable(): boolean {
  return !!supabase;
}

async function fetchAudio(text: string, lang: string): Promise<Blob | null> {
  try {
    const session = await supabase.auth.getSession();
    const token = session.data.session?.access_token;
    if (!token) {
      console.warn(`[tts-cloud] No auth token — cannot synthesize "${text.slice(0, 30)}…" (${lang})`);
      return null;
    }

    const fnUrl = `${supabase.supabaseUrl}/functions/v1/tts`;
    const res = await fetch(fnUrl, {
      method: "POST",
      headers: {
        Authorization: `Bearer ${token}`,
        apikey: (supabase as unknown as { supabaseKey: string }).supabaseKey,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ text, lang }),
    });

    if (!res.ok) {
      const errBody = await res.text().catch(() => "");
      console.error(`[tts-cloud] Edge Function returned ${res.status} for "${text.slice(0, 30)}…" (${lang}):`, errBody);
      return null;
    }
    return await res.blob();
  } catch (e) {
    console.error(`[tts-cloud] Network/fetch error for "${text.slice(0, 30)}…" (${lang}):`, e);
    return null;
  }
}

/**
 * Synthesize speech using ElevenLabs via Edge Function.
 * Returns an AudioBlob on success, null on failure (caller should fall back).
 */
export async function synthesizeCloud(
  text: string,
  lang: string,
): Promise<Blob | null> {
  if (!isCloudTtsAvailable()) return null;

  // Check cache first
  const cached = await getCachedAudio(text, `elevenlabs-${VOICE_IDS[lang]}`, lang);
  if (cached) return cached;

  const blob = await fetchAudio(text, lang);
  if (blob) {
    await setCachedAudio(text, `elevenlabs-${VOICE_IDS[lang]}`, lang, blob);
  }
  return blob;
}

/** Play an audio blob, returns a promise that resolves when playback ends. */
export function playAudioBlob(blob: Blob): Promise<void> {
  return new Promise((resolve, reject) => {
    const url = URL.createObjectURL(blob);
    const audio = new Audio(url);
    audio.preload = "auto";

    const cleanup = () => {
      URL.revokeObjectURL(url);
    };

    audio.onended = () => {
      cleanup();
      resolve();
    };

    audio.onerror = (e) => {
      cleanup();
      reject(new Error("Audio playback error"));
    };

    const playPromise = audio.play();
    if (playPromise && typeof playPromise.catch === "function") {
      playPromise.catch((err) => {
        cleanup();
        reject(err);
      });
    }
  });
}
