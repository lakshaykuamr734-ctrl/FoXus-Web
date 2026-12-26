export const BRAND = {
  name: 'FoXus',
  tagline: 'Focus. Study. Grow.',
  iconPath: '/assets/foxus-infinity-leaf.png',
  transparentIconPath: '/assets/foxus-infinity-leaf-transparent.png',
  logoPath: '/assets/aistudio/6343e676-693a-4a28-9b90-917856012da7_7034462d.png',
  copyright: '© 2026 FoXus. All rights reserved.',
} as const;

export type ScreenId =
  | 'home'
  | 'my-forest'
  | 'ekuu-voice'
  | 'app-blocker'
  | 'focus-session'
  | 'forest-night'
  | 'strict-mode'
  | 'group-study'
  | 'schedules'
  | 'ekuu-coach'
  | 'statistics'
  | 'insights'
  | 'history'
  | 'welcome'
  | 'exam-select'
  | 'class-dial'
  | 'stream-select'
  | 'profile-avatar'
  | 'preferences';

export interface ShowcaseScreen {
  id: ScreenId;
  title: string;
  shortLabel: string;
  description: string;
  screenshotUrl: string;
}

export const HERO_SCREEN_IDS: ScreenId[] = ['home', 'my-forest', 'ekuu-voice'];

export const SHOWCASE_SCREENS: ShowcaseScreen[] = [
  {
    id: 'home',
    title: 'Home Dashboard',
    shortLabel: 'Home',
    description:
      'Redesigned Focus Goal dial with live streak and tree count, seasonal Emerald Forest card, Stamp Book, upcoming Deep Work schedules, and floating bottom bar.',
    screenshotUrl: '/assets/aistudio/WhatsApp_Image_2026-12-26_at_1.30.21_PM_72c22400.jpeg',
  },
  {
    id: 'my-forest',
    title: 'My Forest · Day Live',
    shortLabel: 'Forest',
    description:
      'Live animated sunlit sanctuary with breeze effects, reflective river, dynamic Sun Says prompts, 12 unlockable tree species, Focus Journey milestones, and quick Ekuu access.',
    screenshotUrl: '/assets/aistudio/WhatsApp_Image_2026-12-26_at_1.30.22_PM__1__e13b26bb.jpeg',
  },
  {
    id: 'ekuu-voice',
    title: 'Ekuu Voice 2.0',
    shortLabel: 'Voice 2.0',
    description:
      'Real-time voice study companion powered by Gemini Live HD that listens and responds naturally in Hindi, Hinglish, and English.',
    screenshotUrl: '/assets/aistudio/WhatsApp_Image_2026-12-26_at_1.30.28_PM_c51fe68e.jpeg',
  },
  {
    id: 'app-blocker',
    title: 'App Blocker & YouTube Study Mode',
    shortLabel: 'Blocker',
    description:
      'Real-time distraction shield with 24/7 Adult Blocker, per-app focus blocks (Instagram, Snapchat, Facebook), and YouTube Focus Policy allowing only curated study lectures.',
    screenshotUrl: '/assets/aistudio/WhatsApp_Image_2026-12-26_at_1.30.25_PM_ece3172f.jpeg',
  },
  {
    id: 'focus-session',
    title: 'Focus Session',
    shortLabel: 'Focus',
    description:
      'Placement Focus (physical phone stillness via motion sensors and camera) or Standard, Pomodoro, and Custom timers paired with subject tags and armed distraction blocks.',
    screenshotUrl: '/assets/aistudio/WhatsApp_Image_2026-12-26_at_1.30.24_PM_eaa0c6c4.jpeg',
  },
  {
    id: 'forest-night',
    title: 'My Forest · Aurora Night',
    shortLabel: 'Night',
    description:
      'Automatic Day/Night atmosphere switches your grove under Northern Lights, moonlight, and Moon Says focus reflections with unlockable PRO rewards.',
    screenshotUrl: '/assets/aistudio/WhatsApp_Image_2026-12-26_at_1.30.23_PM__1__c8fd5302.jpeg',
  },
  {
    id: 'strict-mode',
    title: 'Strict Mode & Web Shield',
    shortLabel: 'Strict Mode',
    description:
      'Hardcore focus guards including website blocking, uninstall protection, split-screen & floating window blocking, Strict Session Lock, and Priority Do Not Disturb.',
    screenshotUrl: '/assets/aistudio/WhatsApp_Image_2026-12-26_at_1.30.25_PM__1__6d668712.jpeg',
  },
  {
    id: 'group-study',
    title: 'Study Groups',
    shortLabel: 'Groups',
    description:
      'Join a friend’s live room with a 6-character code or host a synchronized squad session (15m to 90m) with quick rejoin history.',
    screenshotUrl: '/assets/aistudio/WhatsApp_Image_2026-12-26_at_1.30.24_PM__1__fa064be0.jpeg',
  },
  {
    id: 'schedules',
    title: 'Focus Schedules',
    shortLabel: 'Schedules',
    description:
      'Automate recurring Morning Deep Work and Afternoon Study routines with one-tap toggles and smart suggested study schedules.',
    screenshotUrl: '/assets/aistudio/WhatsApp_Image_2026-12-26_at_1.30.26_PM_0c4d5f54.jpeg',
  },
  {
    id: 'ekuu-coach',
    title: 'Ekuu AI Study Coach',
    shortLabel: 'Ekuu Chat',
    description:
      'Context-aware study coach grounded in your live streak, pending tasks, and focus data—ask it to explain concepts, plan schedules, or add exams directly.',
    screenshotUrl: '/assets/aistudio/WhatsApp_Image_2026-12-26_at_1.30.27_PM__1__11615061.jpeg',
  },
  {
    id: 'statistics',
    title: 'Statistics & Focus Ring',
    shortLabel: 'Stats',
    description:
      'Track your daily focus ring, total minutes, completion rate, 30-day consistency, and synced study tasks inside a clean glass layout.',
    screenshotUrl: '/assets/aistudio/WhatsApp_Image_2026-12-26_at_1.30.26_PM__1__433139bb.jpeg',
  },
  {
    id: 'insights',
    title: 'Activity & Insights',
    shortLabel: 'Insights',
    description:
      'Daily, Weekly, and Monthly activity charts paired with Placement vs. Standard distribution, peak focus windows, and Ekuu productivity recommendations.',
    screenshotUrl: '/assets/aistudio/WhatsApp_Image_2026-12-26_at_1.30.28_PM__1__adc17fbb.jpeg',
  },
  {
    id: 'history',
    title: 'Session History',
    shortLabel: 'History',
    description:
      'Filter every Standard and Placement session by All, Completed, Interrupted, or Placement status with species grown and XP earned.',
    screenshotUrl: '/assets/aistudio/WhatsApp_Image_2026-12-26_at_1.30.29_PM_6b1a3250.jpeg',
  },
  {
    id: 'welcome',
    title: 'FoXus Study OS',
    shortLabel: 'Intro',
    description:
      'A refreshed onboarding experience introducing Focus Forest, App Blocker, and offline/online AI study tutoring built for CBSE, JEE, NEET & CUET aspirants.',
    screenshotUrl: '/assets/aistudio/WhatsApp_Image_2026-12-26_at_1.30.17_PM_40667ffb.jpeg',
  },
  {
    id: 'exam-select',
    title: 'Target Exam Setup',
    shortLabel: 'Exams',
    description:
      'Personalize your entire study workspace around NEET (PCB), JEE (PCM), CBSE (Class 9–12), or CUET (UG Track) from day one.',
    screenshotUrl: '/assets/aistudio/WhatsApp_Image_2026-12-26_at_1.30.18_PM_ba6b5349.jpeg',
  },
  {
    id: 'class-dial',
    title: 'Interactive Class Dial',
    shortLabel: 'Class Dial',
    description:
      'Tap the glowing emerald dial or scrub the ruler to lock in Class 9 through Class 12 with tailored NCERT chapters, formulas, and boosters.',
    screenshotUrl: '/assets/aistudio/WhatsApp_Image_2026-12-26_at_1.30.19_PM_664600fb.jpeg',
  },
  {
    id: 'stream-select',
    title: 'Stream Customization',
    shortLabel: 'Streams',
    description:
      'Choose Commerce, Science, or Arts/Humanities to automatically structure your subjects, tags, and focus goals.',
    screenshotUrl: '/assets/aistudio/WhatsApp_Image_2026-12-26_at_1.30.19_PM__1__3d3c8f68.jpeg',
  },
  {
    id: 'profile-avatar',
    title: 'Edit Profile & Avatars',
    shortLabel: 'Avatars',
    description:
      'Personalize your study identity with Zen Spirit, Leaf, Royal, and cartoon avatars, glowing ring backdrops, Google photos, or unlockable tree emblems.',
    screenshotUrl: '/assets/aistudio/WhatsApp_Image_2026-12-26_at_1.30.29_PM__1__25896fee.jpeg',
  },
  {
    id: 'preferences',
    title: 'Settings & Preferences',
    shortLabel: 'Settings',
    description:
      'Manage your target exam track, schedule alarms, 6/6 Android system permissions, daily focus goals (1h–8h), default duration, and Placement Mode defaults.',
    screenshotUrl: '/assets/aistudio/WhatsApp_Image_2026-12-26_at_1.30.30_PM_489963d5.jpeg',
  },
];

export interface HighlightVariant {
  id: string;
  label: string;
  title: string;
  description: string;
  screenshotUrl: string;
}

export const FOREST_MODE_VARIANTS: HighlightVariant[] = [
  {
    id: 'day-clean',
    label: 'Day Live',
    title: 'Sunlit Emerald Grove',
    description: 'Bright animated river valley with drifting breeze, butterflies, and interactive trees.',
    screenshotUrl: '/assets/aistudio/WhatsApp_Image_2026-12-26_at_1.30.22_PM_38f56a89.jpeg',
  },
  {
    id: 'night-aurora',
    label: 'Aurora Night',
    title: 'Moonlit Northern Lights',
    description: 'Calming evening sanctuary that automatically transitions after sunset with glowing canopies.',
    screenshotUrl: '/assets/aistudio/WhatsApp_Image_2026-12-26_at_1.30.23_PM__1__c8fd5302.jpeg',
  },
  {
    id: 'winter-festive',
    label: 'Seasonal Winter',
    title: 'Winter Aurora Event',
    description: 'Limited seasonal forest skies with falling snow, festive sleigh flight, and gift rewards.',
    screenshotUrl: '/assets/aistudio/WhatsApp_Image_2026-12-26_at_1.30.23_PM_06a68f8f.jpeg',
  },
];

export const EXAM_TRACK_VARIANTS: HighlightVariant[] = [
  {
    id: 'jee-track',
    label: 'JEE',
    title: 'Engineering Entrance Track',
    description: 'Pre-structured around Physics, Chemistry, and Mathematics goals.',
    screenshotUrl: '/assets/aistudio/WhatsApp_Image_2026-12-26_at_1.30.20_PM__1__b4edb6a7.jpeg',
  },
  {
    id: 'neet-track',
    label: 'NEET',
    title: 'Medical Entrance Track',
    description: 'Built for Physics, Chemistry, and Biology revision blocks and deep recall.',
    screenshotUrl: '/assets/aistudio/WhatsApp_Image_2026-12-26_at_1.30.20_PM__2__612145a6.jpeg',
  },
  {
    id: 'commerce-ready',
    label: 'CBSE',
    title: 'Class 12 Commerce Space',
    description: 'Ready-to-focus setup for Accountancy, Business Studies, Economics & Applied Math.',
    screenshotUrl: '/assets/aistudio/WhatsApp_Image_2026-12-26_at_1.30.20_PM_2dbd9c74.jpeg',
  },
  {
    id: 'exam-picker',
    label: 'CUET & More',
    title: 'Switch Exams Anytime',
    description: 'Choose between NEET, JEE, CBSE (9–12), or CUET right during onboarding or settings.',
    screenshotUrl: '/assets/aistudio/WhatsApp_Image_2026-12-26_at_1.30.18_PM_ba6b5349.jpeg',
  },
];

export interface FeatureItem {
  id: string;
  title: string;
  description: string;
  emphasis?: 'wide' | 'standard';
}

export const APP_FEATURES: FeatureItem[] = [
  {
    id: 'app-blocker',
    title: 'Real-Time App Blocker & YouTube Study Mode',
    description:
      'Block Instagram, Snapchat, Facebook, distracting sites, and adult content 24/7—plus filter YouTube to allow only curated study lectures.',
    emphasis: 'wide',
  },
  {
    id: 'ekuu-voice',
    title: 'Ekuu AI Coach & Voice 2.0',
    description:
      'Chat or talk live with Ekuu powered by Gemini Live HD in Hindi, Hinglish, and English—grounded directly in your streaks, tasks, and exams.',
    emphasis: 'wide',
  },
  {
    id: 'placement-focus',
    title: 'Placement Focus (Stillness Lock)',
    description:
      'Rest your phone on your desk—motion sensors and camera stillness pause progress the moment you pick it up.',
  },
  {
    id: 'strict-mode',
    title: 'Strict Mode Protections',
    description:
      'Lock sessions with no early quit, block split-screen & floating windows, guard against uninstalls, and enable Priority DND.',
  },
  {
    id: 'my-forest',
    title: 'Live Day & Night Forest',
    description:
      'Watch 12 tree species grow across 5 stages in an animated sanctuary with Auto Day/Night aurora skies and seasonal themes.',
  },
  {
    id: 'exam-tracks',
    title: 'CBSE, JEE, NEET & CUET Ready',
    description:
      'Guided 4-step Study OS setup locks in your exam, class dial (9–12), and stream subjects automatically.',
  },
  {
    id: 'group-study',
    title: 'Study Groups & Schedules',
    description:
      'Host synchronized 15m–90m squad rooms with a 6-character code and automate Morning Deep Work routines.',
  },
  {
    id: 'statistics-insights',
    title: 'Focus Ring, Insights & History',
    description:
      'Track completion rates, Daily/Weekly/Monthly charts, Placement vs. Standard patterns, and session XP logs.',
  },
];

export interface HowItWorksStep {
  stepNumber: string;
  title: string;
  description: string;
}

export const HOW_IT_WORKS_STEPS: HowItWorksStep[] = [
  {
    stepNumber: '01',
    title: 'Personalize Your Study OS',
    description:
      'Select your target exam (CBSE, JEE, NEET, or CUET), class, and stream, then arm your blocked apps and YouTube Study Mode.',
  },
  {
    stepNumber: '02',
    title: 'Stay Locked In',
    description:
      'Start Placement Focus, a Standard/Pomodoro timer, or a Group Study Room while Strict Mode and Priority DND silence distractions.',
  },
  {
    stepNumber: '03',
    title: 'Grow & Review Progress',
    description:
      'Earn XP, grow trees across Day & Night aurora skies, talk through weak chapters with Ekuu Voice 2.0, and inspect your insights.',
  },
];

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

export const FAQ_ITEMS: FaqItem[] = [
  {
    id: 'what-is-foxus',
    question: 'What is FoXus?',
    answer:
      'FoXus Study OS is an Android focus and productivity app featuring real-time App Blocker & YouTube Study Mode, Placement Focus stillness lock, Strict Mode guards, a live Day/Night virtual forest with 12 species, exam tracks (CBSE, JEE, NEET, CUET), Study Groups, and Ekuu AI Voice 2.0.',
  },
  {
    id: 'how-to-download',
    question: 'How do I download FoXus?',
    answer:
      'Click the Download FoXus APK button in the Download section of this official website to download FoXus-v1.0.29-Release.apk directly from the official release host.',
  },
  {
    id: 'how-to-install',
    question: 'How do I install the APK?',
    answer:
      'Open the downloaded APK file from your Android browser downloads or file manager. Android may ask you to confirm permission to install apps from that browser or file manager before completing installation.',
  },
  {
    id: 'android-availability',
    question: 'Is FoXus available for Android?',
    answer:
      'Yes. FoXus is built for Android 7.0+ (API 24) and above, and is distributed directly as an Android APK.',
  },
  {
    id: 'focus-timer',
    question: 'How does the focus timer and blocker work?',
    answer:
      'Choose Standard, Pomodoro, or Custom durations (15m to 60m+) alongside Placement Focus stillness tracking. During sessions, Real-Time App Blocker, Website Blocker, YouTube Study Mode, and Strict Mode keep distractions locked out.',
  },
  {
    id: 'my-forest',
    question: 'How does My Forest work?',
    answer:
      'Completed sessions award XP and grow your active tree through 5 stages across 12 unlockable species inside an animated Day & Night aurora sanctuary with seasonal themes and 8 Focus Journey milestones.',
  },
  {
    id: 'is-foxus-free',
    question: 'Is FoXus free?',
    answer: 'Yes, FoXus is free to download on Android.',
  },
];

export type LegalModalType = 'contact' | 'privacy' | 'terms' | null;

export interface LegalTemplate {
  title: string;
  configurationNotice: string;
  sections: { heading: string; body: string }[];
}

export const LEGAL_AND_CONTACT_TEMPLATES: Record<Exclude<LegalModalType, null>, LegalTemplate> = {
  contact: {
    title: 'Contact FoXus',
    configurationNotice:
      'Editable template — add your official support email address or community links in src/config/foxusContent.ts before public launch.',
    sections: [
      {
        heading: 'Support & Feedback',
        body: 'Official support contact details are pending final configuration. Once added, students and testers can reach the FoXus team directly for APK feedback, bug reports, and feature inquiries.',
      },
      {
        heading: 'Release Channels',
        body: 'All official Android APK updates are published through the centralized release configuration on this website.',
      },
    ],
  },
  privacy: {
    title: 'Privacy Policy',
    configurationNotice:
      'Editable template — replace this placeholder with your finalized FoXus Privacy Policy text before public distribution.',
    sections: [
      {
        heading: 'Draft Placeholder Notice',
        body: 'Official privacy policy terms for FoXus should be finalized to accurately describe account sign-in, study stats storage, Ekuu AI Study Coach & Voice prompts, motion/camera stillness checks, Accessibility/Usage blocker permissions, and Android Do Not Disturb.',
      },
      {
        heading: 'Website Behavior',
        body: 'This official FoXus landing page does not run third-party ad trackers or collect personal user data.',
      },
    ],
  },
  terms: {
    title: 'Terms of Use',
    configurationNotice:
      'Editable template — replace this placeholder with your finalized FoXus Terms of Use before public launch.',
    sections: [
      {
        heading: 'Draft Placeholder Notice',
        body: 'Official terms of use governing the FoXus Android application and website are awaiting final legal copy configuration.',
      },
      {
        heading: 'APK Distribution',
        body: 'Official FoXus APK releases should only be downloaded from links published directly on this official FoXus website.',
      },
    ],
  },
};
