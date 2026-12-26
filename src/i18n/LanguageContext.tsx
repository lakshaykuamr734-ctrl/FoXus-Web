import React, { createContext, useContext, useEffect, useMemo, useState } from 'react';
import { STUDY_OS_OVERLAY } from './studyOsOverlay';
import { TRANSLATIONS_A } from './translationsA';
import { TRANSLATIONS_B } from './translationsB';
import {
  BaseTranslationBundle,
  LanguageCode,
  LanguageMeta,
  SUPPORTED_LANGUAGES,
  TranslationBundle,
} from './types';

const BASE_TRANSLATIONS: Record<LanguageCode, BaseTranslationBundle> = {
  ...TRANSLATIONS_A,
  ...TRANSLATIONS_B,
};

function mergeTranslation(code: LanguageCode): TranslationBundle {
  const base = BASE_TRANSLATIONS[code];
  const overlay = STUDY_OS_OVERLAY[code];
  return {
    ...base,
    showcase: {
      ...base.showcase,
      screens: {
        ...base.showcase.screens,
        ...overlay.extraScreens,
      },
    },
    highlights: overlay.highlights,
    features: {
      ...base.features,
      motionPillLeft: overlay.motionPillLeft,
      forestPillLeft: overlay.forestPillLeft,
      forestPillRight: overlay.forestPillRight,
      items: {
        ...base.features.items,
        ...overlay.featureItems,
      },
    },
  };
}

const STORAGE_KEY = 'foxus_preferred_language';

function detectInitialLanguage(): LanguageCode {
  try {
    const saved = window.localStorage.getItem(STORAGE_KEY) as LanguageCode | null;
    if (saved && saved in BASE_TRANSLATIONS) return saved;
    const browser = (navigator.language || 'en').slice(0, 2).toLowerCase() as LanguageCode;
    if (browser in BASE_TRANSLATIONS) return browser;
  } catch {
    // Ignore storage/navigator errors
  }
  return 'en';
}

interface LanguageContextValue {
  language: LanguageCode;
  languageMeta: LanguageMeta;
  setLanguage: (code: LanguageCode) => void;
  t: TranslationBundle;
}

const LanguageContext = createContext<LanguageContextValue | null>(null);

export const LanguageProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [language, setLanguageState] = useState<LanguageCode>(() => detectInitialLanguage());

  const languageMeta = useMemo(
    () => SUPPORTED_LANGUAGES.find((item) => item.code === language) ?? SUPPORTED_LANGUAGES[0],
    [language]
  );

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY, language);
    } catch {
      // Ignore storage errors
    }
    document.documentElement.lang = language;
    document.documentElement.dir = languageMeta.dir;
  }, [language, languageMeta.dir]);

  const value = useMemo<LanguageContextValue>(
    () => ({
      language,
      languageMeta,
      setLanguage: setLanguageState,
      t: mergeTranslation(language),
    }),
    [language, languageMeta]
  );

  return <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>;
};

export function useLanguage(): LanguageContextValue {
  const ctx = useContext(LanguageContext);
  if (!ctx) {
    throw new Error('useLanguage must be used within LanguageProvider');
  }
  return ctx;
}
