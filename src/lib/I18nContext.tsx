import { createContext, useContext, ReactNode } from "react";
import type { UILang } from "./i18n";
import { t, TKey, isRTL } from "./i18n";

interface I18nContextValue {
  lang: UILang;
  dir: "ltr" | "rtl";
  t: (key: TKey) => string;
}

const I18nContext = createContext<I18nContextValue>({
  lang: "en",
  dir: "ltr",
  t: (key) => t(key, "en"),
});

export function I18nProvider({ lang, children }: { lang: UILang; children: ReactNode }) {
  const dir = isRTL(lang) ? "rtl" : "ltr";

  // Apply RTL direction to the document root
  if (typeof document !== "undefined") {
    document.documentElement.dir = dir;
    document.documentElement.lang = lang;
    if (lang === "ar") {
      document.documentElement.style.fontFamily = "'Cairo', 'Noto Sans Arabic', sans-serif";
    } else {
      document.documentElement.style.fontFamily = "";
    }
  }

  return (
    <I18nContext.Provider value={{ lang, dir, t: (key: TKey) => t(key, lang) }}>
      {children}
    </I18nContext.Provider>
  );
}

export function useI18n() {
  return useContext(I18nContext);
}
