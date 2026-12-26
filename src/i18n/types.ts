import { ScreenId } from '../config/foxusContent';

export type LanguageCode =
  | 'en'
  | 'hi'
  | 'es'
  | 'fr'
  | 'de'
  | 'pt'
  | 'ar'
  | 'zh'
  | 'ja'
  | 'ko'
  | 'ru'
  | 'id';

export interface LanguageMeta {
  code: LanguageCode;
  name: string;
  nativeName: string;
  dir: 'ltr' | 'rtl';
}

export const SUPPORTED_LANGUAGES: LanguageMeta[] = [
  { code: 'en', name: 'English', nativeName: 'English', dir: 'ltr' },
  { code: 'hi', name: 'Hindi', nativeName: 'हिन्दी', dir: 'ltr' },
  { code: 'es', name: 'Spanish', nativeName: 'Español', dir: 'ltr' },
  { code: 'fr', name: 'French', nativeName: 'Français', dir: 'ltr' },
  { code: 'de', name: 'German', nativeName: 'Deutsch', dir: 'ltr' },
  { code: 'pt', name: 'Portuguese', nativeName: 'Português', dir: 'ltr' },
  { code: 'ar', name: 'Arabic', nativeName: 'العربية', dir: 'rtl' },
  { code: 'zh', name: 'Chinese', nativeName: '中文', dir: 'ltr' },
  { code: 'ja', name: 'Japanese', nativeName: '日本語', dir: 'ltr' },
  { code: 'ko', name: 'Korean', nativeName: '한국어', dir: 'ltr' },
  { code: 'ru', name: 'Russian', nativeName: 'Русский', dir: 'ltr' },
  { code: 'id', name: 'Indonesian', nativeName: 'Bahasa Indonesia', dir: 'ltr' },
];

export interface TranslationBundle {
  preloader: {
    subtitle: string;
    loading: string;
  };
  nav: {
    home: string;
    features: string;
    howItWorks: string;
    faq: string;
    downloadApp: string;
    language: string;
    searchLanguage: string;
  };
  hero: {
    kicker: string;
    headline: string;
    subheadline: string;
    description: string;
    primaryCta: string;
    secondaryCta: string;
    androidApk: string;
    freeToDownload: string;
  };
  showcase: {
    kicker: string;
    title: string;
    description: string;
    screenLabel: string;
    appScreenshot: string;
    uiPreview: string;
    prev: string;
    next: string;
    screens: Partial<Record<ScreenId, { title: string; shortLabel: string; description: string }>>;
  };
  highlights: {
    kicker: string;
    title: string;
    description: string;
    forestKicker: string;
    examKicker: string;
    forestVariants: Record<string, { label: string; title: string; description: string }>;
    examVariants: Record<string, { label: string; title: string; description: string }>;
  };
  features: {
    kicker: string;
    title: string;
    description: string;
    motionPillLeft: string;
    forestPillLeft: string;
    forestPillRight: string;
    items: Record<string, { title: string; description: string }>;
  };
  howItWorks: {
    kicker: string;
    title: string;
    stepPrefix: string;
    steps: Array<{ title: string; description: string }>;
  };
  brandStory: {
    kicker: string;
    title: string;
    description: string;
    words: [string, string, string];
  };
  download: {
    kicker: string;
    title: string;
    description: string;
    cta: string;
    comingSoon: string;
    startedTitle: string;
    fallbackPrefix: string;
    fallbackLink: string;
    apkNote: string;
    infoHeading: string;
    androidPackage: string;
    version: string;
    fileSize: string;
    releaseDate: string;
    minAndroid: string;
    distribution: string;
    ready: string;
    pending: string;
  };
  faq: {
    kicker: string;
    title: string;
    description: string;
    items: Record<string, { question: string; answer: string }>;
  };
  footer: {
    tagline: string;
    home: string;
    features: string;
    download: string;
    contact: string;
    privacy: string;
    terms: string;
    officialLabel: string;
    copyright: string;
  };
  legal: {
    placeholderLabel: string;
    close: string;
    contact: { title: string; notice: string; s1h: string; s1b: string; s2h: string; s2b: string };
    privacy: { title: string; notice: string; s1h: string; s1b: string; s2h: string; s2b: string };
    terms: { title: string; notice: string; s1h: string; s1b: string; s2h: string; s2b: string };
  };
}

export type BaseTranslationBundle = Omit<TranslationBundle, 'highlights'>;
