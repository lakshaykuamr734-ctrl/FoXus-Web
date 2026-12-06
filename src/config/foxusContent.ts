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
  | 'focus-session'
  | 'my-forest'
  | 'study-planner'
  | 'ekuu-coach'
  | 'statistics'
  | 'insights'
  | 'history'
  | 'profile'
  | 'preferences';

export interface ShowcaseScreen {
  id: ScreenId;
  title: string;
  shortLabel: string;
  description: string;
  screenshotUrl?: string;
}

export const SHOWCASE_SCREENS: ShowcaseScreen[] = [
  {
    id: 'home',
    title: 'Home Dashboard',
    shortLabel: 'Home',
    description:
      'Your daily focus hub showing active daily goal progress, your growing Emerald Oak stage (01/12 species), total focus time, and your living forest.',
    screenshotUrl: '/assets/aistudio/Screenshot_20261206-114558_FoXus_e756fef9.jpg',
  },
  {
    id: 'focus-session',
    title: 'Focus Session',
    shortLabel: 'Focus',
    description:
      'Choose Placement Focus (physical phone stillness via motion sensors and camera) or Standard, Pomodoro, and Custom timers from 15m to 60m+.',
    screenshotUrl: '/assets/aistudio/Screenshot_20261206-114620_FoXus_deed93ee.jpg',
  },
  {
    id: 'my-forest',
    title: 'My Forest & Journey',
    shortLabel: 'Forest',
    description:
      'Watch your moonlit emerald sanctuary fill with trees as you complete focus sessions and unlock 8 Focus Journey milestones.',
    screenshotUrl: '/assets/aistudio/Screenshot_20261206-114614_FoXus_86fa2fb8.jpg',
  },
  {
    id: 'study-planner',
    title: 'Study Planner',
    shortLabel: 'Planner',
    description:
      'Organize subjects, chapters, tasks, exams, and daily, weekly, or monthly study schedules in one structured workspace.',
    screenshotUrl: '/assets/aistudio/Screenshot_20261206-114633_FoXus_d8aa6160.jpg',
  },
  {
    id: 'ekuu-coach',
    title: 'Ekuu AI Study Coach',
    shortLabel: 'Ekuu',
    description:
      'Built-in study coach grounded directly in your live focus stats, streaks, and pending planner tasks to help prioritize revision.',
    screenshotUrl: '/assets/aistudio/Screenshot_20261206-114702_FoXus_3b51837a.jpg',
  },
  {
    id: 'statistics',
    title: 'Statistics & Activity',
    shortLabel: 'Stats',
    description:
      'Track total focus duration, completion rate, 30-day consistency, synced planner tasks, and 7-day focus activity charts.',
    screenshotUrl: '/assets/aistudio/Screenshot_20261206-114709_FoXus_9d316c92.jpg',
  },
  {
    id: 'insights',
    title: 'Distribution & Insights',
    shortLabel: 'Insights',
    description:
      'Compare Placement vs. Standard focus sessions, inspect average and longest sessions, peak focus windows, and coach recommendations.',
    screenshotUrl: '/assets/aistudio/Screenshot_20261206-114715_FoXus_6c74228f.jpg',
  },
  {
    id: 'history',
    title: 'Session History',
    shortLabel: 'History',
    description:
      'Review every standard and physical placement session filtered by All, Completed, Interrupted, or Placement status.',
    screenshotUrl: '/assets/aistudio/Screenshot_20261206-114728_FoXus_aa18a390.jpg',
  },
  {
    id: 'profile',
    title: 'Profile & Achievements',
    shortLabel: 'Profile',
    description:
      'Track your Seedling Keeper level, XP progress, 12 unlockable tree species, 22 achievements, and 5 sanctuary badges.',
    screenshotUrl: '/assets/aistudio/Screenshot_20261206-114856_FoXus_c54b4dd8.jpg',
  },
  {
    id: 'preferences',
    title: 'Focus & DND Controls',
    shortLabel: 'Controls',
    description:
      'Configure Android Priority Do Not Disturb, live timer notifications, daily focus goals, movement sensitivity, and auto-resume.',
    screenshotUrl: '/assets/aistudio/Screenshot_20261206-114905_FoXus_ddf548a0.jpg',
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
    id: 'placement-focus',
    title: 'Placement Focus (Phone Stillness)',
    description:
      'Rest your phone on your desk—FoXus uses motion sensors and camera stillness detection so picking up your phone pauses progress.',
    emphasis: 'wide',
  },
  {
    id: 'pomodoro-timers',
    title: 'Standard, Pomodoro & Custom',
    description:
      'Switch between Standard, Pomodoro, and Custom modes with 15m, 25m, 45m, 60m, or custom study durations.',
  },
  {
    id: 'my-forest',
    title: 'My Forest & 12 Tree Species',
    description:
      'Grow trees across 5 botanical stages from Seed to maturity across 12 unlockable species and 8 Focus Journey milestones.',
    emphasis: 'wide',
  },
  {
    id: 'ekuu-coach',
    title: 'Ekuu — AI Study Coach',
    description:
      'Get personalized study schedules and task prioritization grounded directly in your live stats, streaks, and planner items.',
  },
  {
    id: 'study-planner',
    title: 'Study Planner',
    description:
      'Manage subjects, chapters, assignments, exams, and Daily, Weekly, or Monthly study schedules in one place.',
  },
  {
    id: 'statistics-insights',
    title: 'Statistics & Insights',
    description:
      'Monitor 7-day focus activity, completion rates, peak focus windows, and Placement vs. Standard distribution.',
  },
  {
    id: 'session-history',
    title: 'History & 22 Achievements',
    description:
      'Inspect completed and interrupted session logs alongside XP leveling, 22 achievements, and 5 sanctuary badges.',
  },
  {
    id: 'distraction-controls',
    title: 'Priority DND & Controls',
    description:
      'Android Priority Do Not Disturb silence, live timer notifications, adjustable movement sensitivity, and auto-resume.',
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
    title: 'Set Your Goal',
    description:
      'Add tasks in your Study Planner, pick Standard, Pomodoro, or Custom duration, and choose Placement or Standard mode.',
  },
  {
    stepNumber: '02',
    title: 'Stay Focused',
    description:
      'Leave your phone resting on your desk with Priority Do Not Disturb active while FoXus tracks stillness and progress.',
  },
  {
    stepNumber: '03',
    title: 'Grow With Progress',
    description:
      'Earn XP, advance your tree through 5 growth stages in My Forest, unlock new species, and review your study statistics.',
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
      'FoXus is an Android study-focus and productivity application featuring Placement Focus phone stillness tracking, Pomodoro and custom timers, a growing virtual forest with 12 tree species, a full Study Planner, Statistics, and Ekuu—an AI Study Coach grounded in your stats.',
  },
  {
    id: 'how-to-download',
    question: 'How do I download FoXus?',
    answer:
      'Click the Download FoXus APK button in the Download section of this official website to download FoXus-Latest-Release.apk directly from the official release host.',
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
    question: 'How does the focus timer work?',
    answer:
      'Choose between Standard, Pomodoro, or Custom modes and durations from 15m to 60m+. With Placement Focus enabled, resting your phone on your desk locks your session using motion sensors and camera stillness detection—picking up your phone pauses progress.',
  },
  {
    id: 'my-forest',
    question: 'How does My Forest work?',
    answer:
      'Completed focus sessions award XP and grow your active tree through 5 botanical stages from Seed to maturity. As you stay consistent, you unlock 12 tree species, 8 Focus Journey milestones, and 22 achievements.',
  },
  {
    id: 'is-foxus-free',
    question: 'Is FoXus free?',
    answer:
      'Yes, FoXus is free to download on Android.',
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
        body: 'Official privacy policy terms for FoXus should be finalized to accurately describe account sign-in, study stats storage, Ekuu AI Study Coach prompts, motion/camera stillness checks, and Android Do Not Disturb permissions.',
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
