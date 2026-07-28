// Speech synthesis utility using ElevenLabs cloud TTS with Web Speech API fallback.
// Prioritizes natural-sounding cloud voices for French and German.
// Falls back to browser-native voices when cloud TTS is unavailable.

import { synthesizeCloud, playAudioBlob, isCloudTtsAvailable } from "./tts-cloud";

type SpeechLang = "fr" | "ar" | "de" | "es" | "en";
const voiceCache: Partial<Record<SpeechLang, SpeechSynthesisVoice | null>> = {};
let voicesLoaded = false;
let cloudPlaying = false;

/** Higher score = more natural-sounding voice (for Web Speech API fallback) */
function scoreVoice(v: SpeechSynthesisVoice, targetLang: string): number {
  let score = 0;
  const name = v.name.toLowerCase();
  const lang = v.lang.toLowerCase();

  // Exact locale match is best
  if (lang === targetLang) score += 15;
  else if (lang.startsWith(targetLang.split('-')[0])) score += 8;

  // Penalize local/offline voices (they sound robotic)
  if (name.includes('local')) score -= 10;
  if (name.includes('offline')) score -= 15;

  // Prefer neural / premium / enhanced voices
  if (name.includes('neural')) score += 25;
  if (name.includes('premium')) score += 20;
  if (name.includes('enhanced')) score += 15;
  if (name.includes('natural')) score += 12;

  // Prefer known high-quality voices
  if (v.name === 'Amélie' || v.name === 'Thomas') score += 10;
  if (name.includes('google') && name.includes('female')) score += 8;
  if (name.startsWith('microsoft') && name.includes('neural')) score += 12;
  if (name.includes('samantha') || name.includes('karen')) score += 6;

  // Prefer remote/cloud voices (better quality)
  if (!v.localService) score += 5;

  return score;
}

function getVoice(lang: SpeechLang): SpeechSynthesisVoice | null {
  if (voiceCache[lang] !== undefined) return voiceCache[lang] ?? null;
  const voices = speechSynthesis.getVoices();
  if (voices.length === 0) return null;
  const targetBcp = lang === "ar" ? "ar-SA" : lang === "de" ? "de-DE" : lang === "es" ? "es-ES" : lang === "en" ? "en-US" : "fr-FR";
  const matching = voices.filter((v) => v.lang.startsWith(lang === "ar" ? "ar" : lang === "de" ? "de" : lang === "es" ? "es" : lang === "en" ? "en" : "fr"));
  if (matching.length === 0) {
    voiceCache[lang] = null;
    return null;
  }
  // Pick highest-scored voice
  const best = matching.reduce((a, b) =>
    scoreVoice(a, targetBcp) >= scoreVoice(b, targetBcp) ? a : b
  );
  voiceCache[lang] = best;
  return best;
}

export function initVoices(): Promise<void> {
  return new Promise((resolve) => {
    if (voicesLoaded) { resolve(); return; }
    let resolved = false;
    const handler = () => {
      if (resolved) return;
      resolved = true;
      voicesLoaded = true;
      voiceCache.fr = undefined;
      voiceCache.ar = undefined;
      voiceCache.de = undefined;
      voiceCache.es = undefined;
      voiceCache.en = undefined;
      resolve();
    };
    if (typeof speechSynthesis !== "undefined") {
      speechSynthesis.onvoiceschanged = handler;
      setTimeout(handler, 1500);
      if (speechSynthesis.getVoices().length > 0) handler();
    } else {
      resolve();
    }
  });
}

/**
 * Speak text using cloud TTS (ElevenLabs) when available,
 * falling back to browser-native Web Speech API.
 */
export function speak(
  text: string,
  opts?: { rate?: number; lang?: SpeechLang; onEnd?: () => void; onStart?: () => void }
): void {
  const lang = opts?.lang ?? "fr";
  const cloudAvailable = isCloudTtsAvailable();

  // Try cloud TTS first
  if (cloudAvailable && typeof window !== "undefined") {
    cloudPlaying = true;
    opts?.onStart?.();

    synthesizeCloud(text, lang)
      .then((blob) => {
        if (blob && cloudPlaying) {
          return playAudioBlob(blob).then(() => {
            cloudPlaying = false;
            opts?.onEnd?.();
          });
        }
        // Fall back to Web Speech API — let speakLocal handle onEnd
        console.warn(`[speech] Cloud TTS returned null for "${text.slice(0, 30)}…" (${lang}), falling back to browser TTS`);
        cloudPlaying = false;
        speakLocal(text, { ...opts, onEnd: opts?.onEnd });
      })
      .catch((err) => {
        console.error(`[speech] Cloud TTS failed for "${text.slice(0, 30)}…" (${lang}):`, err);
        cloudPlaying = false;
        speakLocal(text, { ...opts, onEnd: opts?.onEnd });
      });
    return;
  }

  // Fall back to Web Speech API
  speakLocal(text, opts);
}

/** Browser-native Web Speech API (fallback) */
function speakLocal(
  text: string,
  opts?: { rate?: number; lang?: SpeechLang; onEnd?: () => void; onStart?: () => void }
): void {
  if (typeof window === "undefined" || !("speechSynthesis" in window)) {
    opts?.onEnd?.();
    return;
  }
  speechSynthesis.cancel();

  const lang = opts?.lang ?? "fr";
  const utterance = new SpeechSynthesisUtterance(text);
  const voice = getVoice(lang);
  if (voice) {
    utterance.voice = voice;
    utterance.lang = voice.lang;
  } else {
    utterance.lang = lang === "ar" ? "ar-SA" : lang === "de" ? "de-DE" : lang === "es" ? "es-ES" : "fr-FR";
  }
  utterance.rate = opts?.rate ?? 0.95;
  utterance.pitch = 1.05;
  if (opts?.onEnd) utterance.onend = opts.onEnd;
  if (opts?.onStart) utterance.onstart = opts.onStart;
  speechSynthesis.speak(utterance);
}

export function stopSpeaking(): void {
  cloudPlaying = false;
  if (typeof window !== "undefined" && "speechSynthesis" in window) {
    speechSynthesis.cancel();
  }
}

export function isSpeechSupported(): boolean {
  return typeof window !== "undefined" && "speechSynthesis" in window;
}
