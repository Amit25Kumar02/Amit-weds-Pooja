"use client";

import React, {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
} from "react";
import { Language, weddingConfig } from "@/config/wedding";
import { translations, TranslationDictionary } from "@/lib/i18n";
import { getThemeCssVariables } from "@/lib/themes";

interface WeddingContextValue {
  lang: Language;
  setLang: (lang: Language) => void;
  t: TranslationDictionary;
  petalsEnabled: boolean;
  togglePetals: () => void;
  envelopeOpened: boolean;
  openEnvelope: () => void;
}

const WeddingContext = createContext<WeddingContextValue | null>(null);

const LANG_STORAGE_KEY = "haryanvi_wedding_lang";
const ENVELOPE_SESSION_KEY = "haryanvi_wedding_envelope_opened";

export function WeddingProvider({ children }: { children: React.ReactNode }) {
  const [lang, setLangState] = useState<Language>("hinglish");
  const [petalsEnabled, setPetalsEnabled] = useState(
    weddingConfig.features.enablePetals
  );
  const [envelopeOpened, setEnvelopeOpened] = useState(
    !weddingConfig.features.showEnvelopeIntro
  );

  useEffect(() => {
    try {
      const savedLang = localStorage.getItem(LANG_STORAGE_KEY) as Language | null;
      if (savedLang === "hi" || savedLang === "en" || savedLang === "hinglish") {
        setLangState(savedLang);
      }
      if (
        weddingConfig.features.showEnvelopeIntro &&
        sessionStorage.getItem(ENVELOPE_SESSION_KEY) === "1"
      ) {
        setEnvelopeOpened(true);
      }
      const prefersReduced = window.matchMedia(
        "(prefers-reduced-motion: reduce)"
      ).matches;
      if (prefersReduced) {
        setPetalsEnabled(false);
      }
    } catch {
      // Ignore storage access errors
    }
  }, []);

  useEffect(() => {
    const vars = getThemeCssVariables(weddingConfig.themePreset);
    const root = document.documentElement;
    Object.entries(vars).forEach(([key, val]) => {
      root.style.setProperty(key, val);
    });
  }, []);

  const setLang = useCallback((nextLang: Language) => {
    setLangState(nextLang);
    try {
      localStorage.setItem(LANG_STORAGE_KEY, nextLang);
    } catch {
      // Ignore storage errors
    }
  }, []);

  const togglePetals = useCallback(() => {
    setPetalsEnabled((prev) => !prev);
  }, []);

  const openEnvelope = useCallback(() => {
    setEnvelopeOpened(true);
    try {
      sessionStorage.setItem(ENVELOPE_SESSION_KEY, "1");
    } catch {
      // Ignore storage errors
    }
  }, []);

  const value = useMemo<WeddingContextValue>(
    () => ({
      lang,
      setLang,
      t: translations[lang],
      petalsEnabled,
      togglePetals,
      envelopeOpened,
      openEnvelope,
    }),
    [lang, setLang, petalsEnabled, togglePetals, envelopeOpened, openEnvelope]
  );

  return (
    <WeddingContext.Provider value={value}>{children}</WeddingContext.Provider>
  );
}

export function useWedding(): WeddingContextValue {
  const ctx = useContext(WeddingContext);
  if (!ctx) {
    throw new Error("useWedding must be used within WeddingProvider");
  }
  return ctx;
}
