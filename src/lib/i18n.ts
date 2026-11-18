import { useEffect, useState } from "react";

export type Language = "en" | "fr";

const STORAGE_KEY = "portfolio_language";

export function getStoredLanguage(): Language {
  if (typeof window === "undefined") return "en";
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved === "fr" || saved === "en") return saved;
    if (navigator?.language?.startsWith("fr")) return "fr";
  } catch {}
  return "en";
}

export function setLanguage(lang: Language) {
  if (typeof window === "undefined") return;
  try {
    localStorage.setItem(STORAGE_KEY, lang);
  } catch {}
  window.dispatchEvent(
    new CustomEvent("portfolio:language-change", { detail: lang })
  );
}

export function useLanguage() {
  const [lang, setLang] = useState<Language>("en");

  useEffect(() => {
    setLang(getStoredLanguage());

    const handleLanguageChange = (e: Event) => {
      const customEvent = e as CustomEvent<Language>;
      setLang(customEvent.detail);
    };

    window.addEventListener(
      "portfolio:language-change",
      handleLanguageChange as EventListener
    );
    return () => {
      window.removeEventListener(
        "portfolio:language-change",
        handleLanguageChange as EventListener
      );
    };
  }, []);

  const toggleLanguage = () => {
    const nextLang: Language = lang === "en" ? "fr" : "en";
    setLanguage(nextLang);
  };

  return { lang, setLanguage, toggleLanguage };
}
