// Translation via Google Translate public endpoint.
// Uses dj=1 for clean JSON response (not nested arrays).

const LANG_MAP: Record<string, string> = {
  en: "en",
  ar: "ar",
  french: "fr",
  arabic: "ar",
  german: "de",
  spanish: "es",
};

/**
 * Translate text between languages.
 * @param fromLang - app language key ("en", "ar", "french", "arabic", "german")
 * @param toLang   - app language key
 */
export async function translateText(
  text: string,
  fromLang: string,
  toLang: string,
): Promise<string | null> {
  const from = LANG_MAP[fromLang] ?? fromLang;
  const to = LANG_MAP[toLang] ?? toLang;
  if (from === to) return text;
  if (!text.trim()) return null;

  const url =
    `https://translate.googleapis.com/translate_a/single` +
    `?client=gtx&sl=${from}&tl=${to}&dt=t&dj=1` +
    `&q=${encodeURIComponent(text)}`;

  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), 4000);

  try {
    const res = await fetch(url, { signal: controller.signal });
    clearTimeout(timer);
    if (!res.ok) return null;

    const data = await res.json();
    const trans = data?.sentences?.[0]?.trans;
    return typeof trans === "string" && trans.trim() ? trans.trim() : null;
  } catch {
    clearTimeout(timer);
    return null;
  }
}
