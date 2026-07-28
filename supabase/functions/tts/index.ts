// Supabase Edge Function: TTS proxy for ElevenLabs API.
// The API key stays server-side only — never exposed to the browser.
//
// Deploy: supabase functions deploy tts
// Set secret: supabase secrets set ELEVENLABS_API_KEY=your_key_here

import { createClient } from "https://esm.sh/@supabase/supabase-js@2";

const ELEVENLABS_API = "https://api.elevenlabs.io/v1";

const VOICES: Record<string, string> = {
  fr: "EXAVITQu4vr4xnSDxMaL",  // Bella — warm, expressive French female
  de: "MF3mGyEYCl7XYWbV9V6O",  // Elli — clear German female
  es: "pFZP5JQG7iQjIQuC4Bku",  // Lily — natural Spanish female
  en: "21m00Tcm4TlvDq8ikWAM",  // Rachel — warm, clear English female
  ar: "EUojVLG1QfxaqqH4ce6s",  // Razan — Academic, clear MSA female
};

const SETTINGS: Record<string, object> = {
  fr: { stability: 0.5, similarity_boost: 0.8, style: 0.3, use_speaker_boost: true },
  de: { stability: 0.5, similarity_boost: 0.8, style: 0.3, use_speaker_boost: true },
  es: { stability: 0.5, similarity_boost: 0.8, style: 0.3, use_speaker_boost: true },
  en: { stability: 0.5, similarity_boost: 0.8, style: 0.3, use_speaker_boost: true },
  ar: { stability: 0.5, similarity_boost: 0.8, style: 0.3, use_speaker_boost: true },
};

const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers": "authorization, x-client-info, apikey, content-type",
};

Deno.serve(async (req) => {
  // CORS preflight
  if (req.method === "OPTIONS") {
    return new Response("ok", { headers: corsHeaders });
  }

  const requestId = crypto.randomUUID().slice(0, 8);
  console.log(`[tts:${requestId}] Request received`);

  try {
    // ── Auth verification ──────────────────────────────────────────
    const authHeader = req.headers.get("Authorization");
    if (!authHeader) {
      console.warn(`[tts:${requestId}] Missing authorization header`);
      return new Response(
        JSON.stringify({ error: "Missing authorization" }),
        { status: 401, headers: { ...corsHeaders, "Content-Type": "application/json" } },
      );
    }
    const supabaseUrl = Deno.env.get("SUPABASE_URL");
    const anonKey = Deno.env.get("SUPABASE_ANON_KEY");
    if (!supabaseUrl || !anonKey) {
      console.error(`[tts:${requestId}] Missing SUPABASE_URL or SUPABASE_ANON_KEY`);
      return new Response(
        JSON.stringify({ error: "Server not configured" }),
        { status: 500, headers: { ...corsHeaders, "Content-Type": "application/json" } },
      );
    }
    const userClient = createClient(supabaseUrl, anonKey, {
      global: { headers: { Authorization: authHeader } },
    });
    const { data: { user }, error: authError } = await userClient.auth.getUser();
    if (authError || !user) {
      console.warn(`[tts:${requestId}] Auth failed:`, authError?.message ?? "no user");
      return new Response(
        JSON.stringify({ error: "Unauthorized" }),
        { status: 401, headers: { ...corsHeaders, "Content-Type": "application/json" } },
      );
    }
    console.log(`[tts:${requestId}] Auth OK, user=${user.id.slice(0, 8)}...`);

    const apiKey = Deno.env.get("ELEVENLABS_API_KEY");
    if (!apiKey) {
      console.error(`[tts:${requestId}] ELEVENLABS_API_KEY not set in environment!`);
      return new Response(
        JSON.stringify({ error: "TTS service not configured" }),
        { status: 500, headers: { ...corsHeaders, "Content-Type": "application/json" } },
      );
    }
    console.log(`[tts:${requestId}] API key present (${apiKey.slice(0, 4)}...${apiKey.slice(-4)})`);

    const { text, lang = "fr" } = await req.json();
    if (!text || typeof text !== "string") {
      return new Response(
        JSON.stringify({ error: "text is required" }),
        { status: 400, headers: { ...corsHeaders, "Content-Type": "application/json" } },
      );
    }
    if (text.length > 500) {
      return new Response(
        JSON.stringify({ error: "text too long (max 500 chars)" }),
        { status: 400, headers: { ...corsHeaders, "Content-Type": "application/json" } },
      );
    }

    const voiceId = VOICES[lang] ?? VOICES.fr;
    const settings = SETTINGS[lang] ?? SETTINGS.fr;
    console.log(`[tts:${requestId}] Calling ElevenLabs: voice=${voiceId}, lang=${lang}, text="${text.slice(0, 40)}${text.length > 40 ? '...' : ''}"`);

    const res = await fetch(`${ELEVENLABS_API}/text-to-speech/${voiceId}`, {
      method: "POST",
      headers: {
        "xi-api-key": apiKey,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        text,
        model_id: "eleven_multilingual_v2",
        voice_settings: settings,
      }),
    });

    console.log(`[tts:${requestId}] ElevenLabs response: ${res.status} ${res.statusText}, Content-Type: ${res.headers.get("Content-Type")}`);

    if (!res.ok) {
      const err = await res.text().catch(() => "unknown");
      console.error(`[tts:${requestId}] ElevenLabs error ${res.status}:`, err.slice(0, 300));
      return new Response(
        JSON.stringify({ error: `ElevenLabs error: ${res.status}`, detail: err.slice(0, 200) }),
        { status: 502, headers: { ...corsHeaders, "Content-Type": "application/json" } },
      );
    }

    const audioBlob = await res.blob();
    console.log(`[tts:${requestId}] Audio received: ${audioBlob.size} bytes`);

    return new Response(audioBlob, {
      headers: {
        ...corsHeaders,
        "Content-Type": "audio/mpeg",
        "Cache-Control": "public, max-age=86400",
      },
    });
  } catch (e) {
    console.error(`[tts:${requestId}] Unhandled error:`, e);
    return new Response(
      JSON.stringify({ error: e.message ?? "Internal error" }),
      { status: 500, headers: { ...corsHeaders, "Content-Type": "application/json" } },
    );
  }
});
