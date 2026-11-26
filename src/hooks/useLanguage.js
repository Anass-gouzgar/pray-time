import { useEffect, useState } from "react";
import { DEFAULT_LANGUAGE, TRANSLATIONS, findLanguage } from "../i18n";

const STORAGE_KEY = "pray-time:language";

function readSavedLanguage() {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    return findLanguage(saved) ? saved : DEFAULT_LANGUAGE;
  } catch {
    return DEFAULT_LANGUAGE;
  }
}

/** The UI language ("ar" or "fr"), remembered between visits and applied to <html lang dir>. */
export function useLanguage() {
  const [lang, setLang] = useState(readSavedLanguage);
  const language = findLanguage(lang);

  useEffect(() => {
    document.documentElement.lang = lang;
    document.documentElement.dir = language.dir;
    document.title = TRANSLATIONS[lang].documentTitle;
    try {
      localStorage.setItem(STORAGE_KEY, lang);
    } catch {
      // Not being able to remember the language is fine.
    }
  }, [lang, language.dir]);

  return { lang, language, t: TRANSLATIONS[lang], setLang };
}
