import { useEffect, useMemo, useState } from "react";
import { LanguageContext } from "./context.js";

const STORAGE_KEY = "wyt-site-lang";

function readInitialLanguage() {
  if (typeof window === "undefined") return "en";
  try {
    const saved = window.localStorage.getItem(STORAGE_KEY);
    if (saved === "en" || saved === "zh") return saved;
  } catch {
    // Storage may be blocked in private mode; fall through to browser locale.
  }
  return window.navigator.language?.toLowerCase().startsWith("zh") ? "zh" : "en";
}

export function LanguageProvider({ children }) {
  const [lang, setLang] = useState(readInitialLanguage);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY, lang);
    } catch {
      // Ignore storage failures; the in-memory selection still works.
    }
    document.documentElement.lang = lang === "zh" ? "zh-CN" : "en";
  }, [lang]);

  const value = useMemo(
    () => ({
      lang,
      setLang,
      toggleLang: () => setLang((current) => (current === "en" ? "zh" : "en")),
    }),
    [lang],
  );

  return <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>;
}
