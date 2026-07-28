// Supabase Edge Function: phonics-audio
// Generates and caches carrier-word audio for phonics combos via ElevenLabs.
// Audio files are stored in Supabase Storage (phonics-audio bucket) for instant
// retrieval on subsequent requests. The API key never reaches the browser.
//
// Deploy: supabase functions deploy phonics-audio
// Set secret: supabase secrets set ELEVENLABS_API_KEY=your_key_here

import { createClient } from "https://esm.sh/@supabase/supabase-js@2";

const ELEVENLABS_API = "https://api.elevenlabs.io/v1";
const BUCKET = "phonics-audio";

// ─── Carrier words per language + combo ────────────────────────────────────
const CARRIER_WORDS: Record<string, Record<string, string>> = {
  french: {
    ch: "chat", ou: "tout", oi: "moi", on: "bon", an: "dans", in: "vin",
    eau: "beau", au: "auto", eu: "feu", ill: "fille", gn: "montagne",
    qu: "qui", ph: "photo", ei: "moi", en: "temps",
  },
  english: {
    th: "the", sh: "she", ch: "child", ph: "phone", wh: "what", ck: "back",
    ng: "sing", igh: "night", ough: "through", tion: "nation", sion: "television",
    tch: "match", dge: "bridge", ai: "rain", ea: "eat", oo: "food",
  },
  german: {
    sch: "schon", ch: "ich", ei: "ein", ie: "die", eu: "heute", äu: "Häuser",
    ß: "groß", ph: "Photo", th: "Theater", qu: "Qual", st: "Stuhl", sp: "Spiel",
  },
  spanish: {
    ll: "calle", rr: "perro", ñ: "año", ch: "leche", gu: "guerra", qu: "que",
    ce: "cerveza", ci: "cinco", ge: "gente", gi: "giro", j: "jugar", h: "hola",
  },
  arabic: {
    ع: "عين", ح: "حب", خ: "خروف", غ: "غزال", ق: "قلب", ث: "ثلاثة",
    ذ: "ذهب", ض: "ضوء", ط: "طير", ظ: "ظرف", ص: "صديق", ش: "شمس",
  },
};

// ─── ElevenLabs voice IDs ───────────────────────────────────────────────────
const VOICE_IDS: Record<string, string> = {
  french:  "EXAVITQu4vr4xnSDxMaL",  // Bella — warm, expressive French female
  english: "21m00Tcm4TlvDq8ikWAM",  // Rachel — warm, clear English female
  german:  "MF3mGyEYCl7XYWbV9V6O",  // Elli — clear German female
  spanish: "pFZP5JQG7iQjIQuC4Bku",  // Lily — natural Spanish female
  arabic:  "EUojVLG1QfxaqqH4ce6s",  // Razan — Academic, clear MSA female
};

const VOICE_SETTINGS: Record<string, object> = {
  french:  { stability: 0.5, similarity_boost: 0.8, style: 0.3, use_speaker_boost: true },
  english: { stability: 0.5, similarity_boost: 0.8, style: 0.3, use_speaker_boost: true },
  german:  { stability: 0.5, similarity_boost: 0.8, style: 0.3, use_speaker_boost: true },
  spanish: { stability: 0.5, similarity_boost: 0.8, style: 0.3, use_speaker_boost: true },
  arabic:  { stability: 0.5, similarity_boost: 0.8, style: 0.3, use_speaker_boost: true },
};

const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers": "authorization, x-client-info, apikey, content-type",
};

async function ensureBucket(admin: ReturnType<typeof createClient>) {
  const { data: buckets } = await admin.storage.listBuckets();
  const exists = buckets?.some((b: { name: string }) => b.name === BUCKET);
  if (!exists) {
    await admin.storage.createBucket(BUCKET, {
      public: true,
      fileSizeLimit: 102400,
      allowedMimeTypes: ["audio/mpeg", "audio/wav", "audio/ogg"],
    });
  }
}

async function getFromStorage(
  admin: ReturnType<typeof createClient>,
  path: string,
): Promise<ArrayBuffer | null> {
  const { data, error } = await admin.storage.from(BUCKET).download(path);
  if (error || !data) return null;
  return await data.arrayBuffer();
}

async function uploadToStorage(
  admin: ReturnType<typeof createClient>,
  path: string,
  body: ArrayBuffer,
): Promise<void> {
  await admin.storage.from(BUCKET).upload(path, body, {
    contentType: "audio/mpeg",
    upsert: true,
  });
}

async function generateAudio(
  apiKey: string,
  text: string,
  lang: string,
): Promise<{ audio: ArrayBuffer | null; error?: string }> {
  const voiceId = VOICE_IDS[lang] ?? VOICE_IDS.english;
  const settings = VOICE_SETTINGS[lang] ?? VOICE_SETTINGS.english;

  console.log(`[phonics-audio] ElevenLabs request: voice=${voiceId}, text="${text}", lang=${lang}`);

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

  console.log(`[phonics-audio] ElevenLabs response: ${res.status} ${res.statusText}, Content-Type: ${res.headers.get("Content-Type")}`);

  if (!res.ok) {
    const errBody = await res.text().catch(() => "unknown");
    const errorMsg = `ElevenLabs ${res.status}: ${errBody.slice(0, 200)}`;
    console.error(`[phonics-audio] ElevenLabs FAILED:`, errorMsg);
    return { audio: null, error: errorMsg };
  }

  const audio = await res.arrayBuffer();
  console.log(`[phonics-audio] Audio received: ${audio.byteLength} bytes`);
  return { audio };
}

Deno.serve(async (req) => {
  if (req.method === "OPTIONS") {
    return new Response("ok", { headers: corsHeaders });
  }

  const requestId = crypto.randomUUID().slice(0, 8);

  try {
    // ── Auth verification ──────────────────────────────────────────
    const authHeader = req.headers.get("Authorization");
    if (!authHeader) {
      console.warn(`[phonics-audio:${requestId}] Missing authorization`);
      return new Response(
        JSON.stringify({ error: "Missing authorization" }),
        { status: 401, headers: { ...corsHeaders, "Content-Type": "application/json" } },
      );
    }
    const supabaseUrl = Deno.env.get("SUPABASE_URL");
    const anonKey = Deno.env.get("SUPABASE_ANON_KEY");
    if (!supabaseUrl || !anonKey) {
      console.error(`[phonics-audio:${requestId}] Missing SUPABASE_URL or SUPABASE_ANON_KEY`);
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
      console.warn(`[phonics-audio:${requestId}] Auth failed:`, authError?.message ?? "no user");
      return new Response(
        JSON.stringify({ error: "Unauthorized" }),
        { status: 401, headers: { ...corsHeaders, "Content-Type": "application/json" } },
      );
    }
    console.log(`[phonics-audio:${requestId}] Auth OK, user=${user.id.slice(0, 8)}...`);

    const apiKey = Deno.env.get("ELEVENLABS_API_KEY");
    const serviceKey = Deno.env.get("SUPABASE_SERVICE_ROLE_KEY");

    if (!apiKey || !supabaseUrl || !serviceKey) {
      console.error(`[phonics-audio:${requestId}] MISSING CONFIG:`, { apiKey: !!apiKey, supabaseUrl: !!supabaseUrl, serviceKey: !!serviceKey });
      return new Response(
        JSON.stringify({ error: "Server not configured", missing: { apiKey: !apiKey, supabaseUrl: !supabaseUrl, serviceKey: !serviceKey } }),
        { status: 500, headers: { ...corsHeaders, "Content-Type": "application/json" } },
      );
    }
    console.log(`[phonics-audio:${requestId}] API key present (${apiKey.slice(0, 4)}...${apiKey.slice(-4)})`);

    const { lang, combo } = await req.json();
    console.log(`[phonics-audio:${requestId}] Params: lang=${lang}, combo=${combo}`);
    if (!lang || !combo) {
      return new Response(
        JSON.stringify({ error: "lang and combo are required" }),
        { status: 400, headers: { ...corsHeaders, "Content-Type": "application/json" } },
      );
    }

    const combos = CARRIER_WORDS[lang];
    if (!combos) {
      return new Response(
        JSON.stringify({ error: `Unknown language: ${lang}` }),
        { status: 400, headers: { ...corsHeaders, "Content-Type": "application/json" } },
      );
    }

    const carrierWord = combos[combo];
    if (!carrierWord) {
      return new Response(
        JSON.stringify({ error: `Unknown combo: ${combo} for ${lang}` }),
        { status: 400, headers: { ...corsHeaders, "Content-Type": "application/json" } },
      );
    }

    const path = `${lang}/${combo}.mp3`;
    const admin = createClient(supabaseUrl, serviceKey);

    await ensureBucket(admin);

    // Check Storage cache
    const cached = await getFromStorage(admin, path);
    if (cached) {
      console.log(`[phonics-audio:${requestId}] CACHE HIT: ${path} (${cached.byteLength} bytes)`);
      return new Response(cached, {
        headers: {
          ...corsHeaders,
          "Content-Type": "audio/mpeg",
          "Cache-Control": "public, max-age=31536000, immutable",
        },
      });
    }

    // Generate via ElevenLabs
    console.log(`[phonics-audio:${requestId}] GENERATING: ${path} (word: "${carrierWord}", voice: ${VOICE_IDS[lang]})`);
    const { audio, error } = await generateAudio(apiKey, carrierWord, lang);
    if (!audio) {
      return new Response(
        JSON.stringify({ error: "Failed to generate audio", detail: error }),
        { status: 502, headers: { ...corsHeaders, "Content-Type": "application/json" } },
      );
    }

    await uploadToStorage(admin, path, audio);
    console.log(`[phonics-audio:${requestId}] STORED: ${path} (${audio.byteLength} bytes)`);

    return new Response(audio, {
      headers: {
        ...corsHeaders,
        "Content-Type": "audio/mpeg",
        "Cache-Control": "public, max-age=31536000, immutable",
      },
    });
  } catch (e) {
    console.error(`[phonics-audio:${requestId}] Unhandled error:`, e);
    return new Response(
      JSON.stringify({ error: e.message ?? "Internal error" }),
      { status: 500, headers: { ...corsHeaders, "Content-Type": "application/json" } },
    );
  }
});
