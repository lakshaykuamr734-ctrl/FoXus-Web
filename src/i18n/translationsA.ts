import { BaseTranslationBundle } from './types';

export const TRANSLATIONS_A: Record<'en' | 'hi' | 'es' | 'fr' | 'de' | 'pt', BaseTranslationBundle> = {
  en: {
    preloader: { subtitle: 'Focus. Study. Grow.', loading: 'Loading experience' },
    nav: {
      home: 'Home',
      features: 'Features',
      howItWorks: 'How It Works',
      faq: 'FAQ',
      downloadApp: 'Download App',
      language: 'Language',
      searchLanguage: 'Search language...',
    },
    hero: {
      kicker: 'YOUR FOCUS. YOUR FUTURE.',
      headline: 'Take Control of Your Focus.',
      subheadline: 'Build better study habits. Stay consistent. Grow every day.',
      description:
        'FoXus helps you focus on what matters, reduce digital distractions and turn productive study sessions into lasting progress.',
      primaryCta: 'Download FoXus',
      secondaryCta: 'Explore Features',
      androidApk: 'Android APK',
      freeToDownload: 'Free to Download',
    },
    showcase: {
      kicker: 'Application Interface',
      title: 'Meet Your New Focus Companion.',
      description:
        'Explore every screen inside FoXus. Dark emerald clarity, calm focus controls, and a growing forest built around your daily study routine.',
      screenLabel: 'Screen',
      appScreenshot: 'App Screenshot',
      uiPreview: 'Interactive UI Preview',
      prev: 'Prev',
      next: 'Next',
      screens: {
        home: {
          title: 'Home Dashboard',
          shortLabel: 'Home',
          description:
            'Your daily focus hub showing active daily goal progress, your growing Emerald Oak stage (01/12 species), total focus time, and your living forest.',
        },
        'focus-session': {
          title: 'Focus Session',
          shortLabel: 'Focus',
          description:
            'Choose Placement Focus (physical phone stillness via motion sensors and camera) or Standard, Pomodoro, and Custom timers from 15m to 60m+.',
        },
        'group-study': {
          title: 'Group Study Room',
          shortLabel: 'Group Room',
          description:
            'Host or join a study squad with a 6-character invite code—one live synchronized timer (15m to 90m) runs across multiple phones.',
        },
        'my-forest': {
          title: 'My Forest & Journey',
          shortLabel: 'Forest',
          description:
            'Watch your moonlit emerald sanctuary fill with trees as you complete focus sessions and unlock 8 Focus Journey milestones.',
        },
        'ekuu-coach': {
          title: 'Ekuu AI Study Coach',
          shortLabel: 'Ekuu',
          description:
            'Built-in study coach grounded directly in your live focus stats, streaks, and pending planner tasks to help prioritize revision.',
        },
        statistics: {
          title: 'Statistics & Activity',
          shortLabel: 'Stats',
          description:
            'Track total focus duration, completion rate, 30-day consistency, synced planner tasks, and 7-day focus activity charts.',
        },
        insights: {
          title: 'Distribution & Insights',
          shortLabel: 'Insights',
          description:
            'Compare Placement vs. Standard focus sessions, inspect average and longest sessions, peak focus windows, and coach recommendations.',
        },
        history: {
          title: 'Session History',
          shortLabel: 'History',
          description:
            'Review every standard and physical placement session filtered by All, Completed, Interrupted, or Placement status.',
        },
        'profile-avatar': {
          title: 'Edit Profile & Avatars',
          shortLabel: 'Avatars',
          description:
            'Customize your display name, study tagline, cartoon avatars, ring backdrops, Google photo, or unlockable tree emblems.',
        },
        preferences: {
          title: 'Focus & DND Controls',
          shortLabel: 'Controls',
          description:
            'Configure Android Priority Do Not Disturb, live timer notifications, daily focus goals, movement sensitivity, and auto-resume.',
        },
      },
    },
    features: {
      kicker: 'Core Capabilities',
      title: 'Built Around Deep, Uninterrupted Study.',
      description:
        'Every feature inside FoXus works together to protect your attention, structure your coursework, and turn daily study sessions into tangible progress.',
      motionPillLeft: 'Motion & Camera Stillness',
      forestPillLeft: 'Species & Journey Progression',
      forestPillRight: '12 Species · 5 Stages',
      items: {
        'placement-focus': {
          title: 'Placement Focus (Phone Stillness)',
          description:
            'Rest your phone on your desk—FoXus uses motion sensors and camera stillness detection so picking up your phone pauses progress.',
        },
        'my-forest': {
          title: 'My Forest & 12 Tree Species',
          description:
            'Grow trees across 5 botanical stages from Seed to maturity across 12 unlockable species and 8 Focus Journey milestones.',
        },
        'pomodoro-timers': {
          title: 'Standard, Pomodoro & Custom',
          description:
            'Switch between Standard, Pomodoro, and Custom modes with 15m, 25m, 45m, 60m, or custom study durations.',
        },
        'group-study': {
          title: 'Group Study Rooms',
          description:
            'Host or join a shared room with a 6-character invite code—one live synchronized timer (15m–90m) runs across multiple phones.',
        },
        'ekuu-coach': {
          title: 'Ekuu — AI Study Coach',
          description:
            'Get personalized study schedules and task prioritization grounded directly in your live stats, streaks, and planner items.',
        },
        'statistics-insights': {
          title: 'Statistics, Insights & History',
          description:
            'Monitor 7-day activity, Placement vs. Standard patterns, peak focus windows, and completed or interrupted session logs.',
        },
        'distraction-controls': {
          title: 'Cloud Sync, Avatars & DND',
          description:
            'Google account cloud sync, custom avatars & tree emblems, 22 achievements, and Android Priority Do Not Disturb controls.',
        },
      },
    },
    howItWorks: {
      kicker: 'How It Works',
      title: 'Three Simple Steps to Daily Consistency.',
      stepPrefix: 'STEP',
      steps: [
        {
          title: 'Set Your Goal',
          description:
            'Add tasks in your Study Planner, pick Standard, Pomodoro, or Custom duration, and choose Placement, Solo, or Group Study Room mode.',
        },
        {
          title: 'Stay Focused',
          description:
            'Leave your phone resting on your desk with Priority Do Not Disturb active while FoXus tracks stillness and progress.',
        },
        {
          title: 'Grow With Progress',
          description:
            'Earn XP, advance your tree through 5 growth stages in My Forest, unlock new species, and sync your progress to the cloud.',
        },
      ],
    },
    brandStory: {
      kicker: 'Brand Philosophy',
      title: 'Small Sessions. Meaningful Progress.',
      description:
        'Every focused session is a step towards becoming more consistent. FoXus turns your everyday effort into visible progress.',
      words: ['Focus', 'Study', 'Grow'],
    },
    download: {
      kicker: 'Android Release',
      title: 'Download FoXus for Android.',
      description:
        'Get the official FoXus Android application package directly. Free to download on Android with zero third-party store sign-in required.',
      cta: 'Download FoXus APK',
      comingSoon: 'Download coming soon',
      startedTitle: 'Download started — check your browser or device downloads.',
      fallbackPrefix: 'If the APK download did not begin automatically,',
      fallbackLink: 'use the direct fallback link',
      apkNote:
        'FoXus is distributed as an Android APK. Android may ask you to confirm installation from your browser or file manager.',
      infoHeading: 'Release Information',
      androidPackage: 'Android Package',
      version: 'Version',
      fileSize: 'File Size',
      releaseDate: 'Release Date',
      minAndroid: 'Minimum Android',
      distribution: 'Distribution',
      ready: 'Ready',
      pending: 'Pending verification',
    },
    faq: {
      kicker: 'Questions & Answers',
      title: 'Frequently Asked Questions',
      description:
        'Everything you need to know about downloading, installing, and studying with FoXus on Android.',
      items: {
        'what-is-foxus': {
          question: 'What is FoXus?',
          answer:
            'FoXus is an Android study-focus and productivity application featuring Placement Focus phone stillness tracking, Pomodoro and Group Study Rooms, a growing virtual forest with 12 tree species, a full Study Planner, Statistics, cloud-synced profiles, and Ekuu—an AI Study Coach grounded in your stats.',
        },
        'how-to-download': {
          question: 'How do I download FoXus?',
          answer:
            'Click the Download FoXus APK button in the Download section of this official website to download {apk} directly from the official release host.',
        },
        'how-to-install': {
          question: 'How do I install the APK?',
          answer:
            'Open the downloaded APK file from your Android browser downloads or file manager. Android may ask you to confirm permission to install apps from that browser or file manager before completing installation.',
        },
        'android-availability': {
          question: 'Is FoXus available for Android?',
          answer:
            'Yes. FoXus is built for Android 7.0+ (API 24) and above, and is distributed directly as an Android APK.',
        },
        'focus-timer': {
          question: 'How does the focus timer work?',
          answer:
            'Choose between Standard, Pomodoro, or Custom modes and durations from 15m to 60m+. With Placement Focus enabled, resting your phone on your desk locks your session using motion sensors and camera stillness detection—picking up your phone pauses progress.',
        },
        'my-forest': {
          question: 'How does My Forest work?',
          answer:
            'Completed focus sessions award XP and grow your active tree through 5 botanical stages from Seed to maturity. As you stay consistent, you unlock 12 tree species, 8 Focus Journey milestones, and 22 achievements.',
        },
        'is-foxus-free': {
          question: 'Is FoXus free?',
          answer: 'Yes, FoXus is free to download on Android.',
        },
      },
    },
    footer: {
      tagline: 'Focus. Study. Grow.',
      home: 'Home',
      features: 'Features',
      download: 'Download',
      contact: 'Contact',
      privacy: 'Privacy Policy',
      terms: 'Terms of Use',
      officialLabel: 'Official Android Application Website',
      copyright: '© 2026 FoXus. All rights reserved.',
    },
    legal: {
      placeholderLabel: 'Configuration Placeholder',
      close: 'Close',
      contact: {
        title: 'Contact FoXus',
        notice: 'Editable template — add your official support email address or community links before public launch.',
        s1h: 'Support & Feedback',
        s1b: 'Official support contact details are pending final configuration. Once added, students can reach the FoXus team directly for APK feedback and bug reports.',
        s2h: 'Release Channels',
        s2b: 'All official Android APK updates are published through the centralized release configuration on this website.',
      },
      privacy: {
        title: 'Privacy Policy',
        notice: 'Editable template — replace this placeholder with your finalized FoXus Privacy Policy text before public distribution.',
        s1h: 'Draft Placeholder Notice',
        s1b: 'Official privacy policy terms for FoXus should accurately describe account sign-in, study stats storage, Ekuu AI Study Coach prompts, motion/camera stillness checks, and Android Do Not Disturb permissions.',
        s2h: 'Website Behavior',
        s2b: 'This official FoXus landing page does not run third-party ad trackers or collect personal user data.',
      },
      terms: {
        title: 'Terms of Use',
        notice: 'Editable template — replace this placeholder with your finalized FoXus Terms of Use before public launch.',
        s1h: 'Draft Placeholder Notice',
        s1b: 'Official terms of use governing the FoXus Android application and website are awaiting final legal copy configuration.',
        s2h: 'APK Distribution',
        s2b: 'Official FoXus APK releases should only be downloaded from links published directly on this official FoXus website.',
      },
    },
  },

  hi: {
    preloader: { subtitle: 'फ़ोकस. पढ़ाई. ग्रो.', loading: 'लोड हो रहा है' },
    nav: {
      home: 'होम',
      features: 'फ़ीचर्स',
      howItWorks: 'कैसे काम करता है',
      faq: 'सवाल-जवाब',
      downloadApp: 'ऐप डाउनलोड करें',
      language: 'भाषा',
      searchLanguage: 'भाषा खोजें...',
    },
    hero: {
      kicker: 'आपका फ़ोकस. आपका भविष्य.',
      headline: 'अपने फ़ोकस पर पूरा नियंत्रण पाएँ।',
      subheadline: 'बेहतर पढ़ाई की आदतें बनाएँ। लगातार आगे बढ़ें। हर दिन ग्रो करें।',
      description:
        'FoXus आपको ज़रूरी काम पर ध्यान लगाने, डिजिटल डिस्ट्रैक्शन कम करने और हर स्टडी सेशन को वास्तविक प्रगति में बदलने में मदद करता है।',
      primaryCta: 'FoXus डाउनलोड करें',
      secondaryCta: 'फ़ीचर्स देखें',
      androidApk: 'Android APK',
      freeToDownload: 'बिल्कुल मुफ़्त डाउनलोड',
    },
    showcase: {
      kicker: 'ऐप इंटरफ़ेस',
      title: 'अपने नए फ़ोकस साथी से मिलें।',
      description:
        'FoXus की हर स्क्रीन देखें — डार्क एमराल्ड लुक, शांत फ़ोकस कंट्रोल और आपकी रोज़ाना की पढ़ाई से बढ़ता हुआ जंगल।',
      screenLabel: 'स्क्रीन',
      appScreenshot: 'ऐप स्क्रीनशॉट',
      uiPreview: 'इंटरैक्टिव प्रीव्यू',
      prev: 'पिछला',
      next: 'अगला',
      screens: {
        home: { title: 'होम डैशबोर्ड', shortLabel: 'होम', description: 'आपका दैनिक फ़ोकस हब जहाँ आज का लक्ष्य, एमराल्ड ओक का विकास चरण, कुल समय और आपका जंगल दिखता है।' },
        'focus-session': { title: 'फ़ोकस सेशन', shortLabel: 'फ़ोकस', description: 'Placement Focus (मोशन सेंसर और कैमरा स्थिरता) या 15m से 60m+ तक Standard, Pomodoro और Custom टाइमर चुनें।' },
        'group-study': { title: 'ग्रुप स्टडी रूम', shortLabel: 'ग्रुप रूम', description: '6-अक्षरों के इनवाइट कोड के साथ दोस्तों के साथ जुड़ें और एक सिंक्रनाइज़्ड टाइमर (15m–90m) पर साथ पढ़ें।' },
        'my-forest': { title: 'मेरा जंगल और सफ़र', shortLabel: 'जंगल', description: 'हर पूरे हुए फ़ोकस सेशन के साथ अपने जंगल को बढ़ता देखें और 8 Focus Journey पड़ाव अनलॉक करें।' },
        'ekuu-coach': { title: 'Ekuu AI स्टडी कोच', shortLabel: 'Ekuu', description: 'आपके लाइव आँकड़ों, स्ट्रीक और बाकी कार्यों पर आधारित स्मार्ट AI स्टडी कोच।' },
        statistics: { title: 'स्टैटिस्टिक्स और गतिविधि', shortLabel: 'आँकड़े', description: 'कुल फ़ोकस समय, पूर्णता दर, 30-दिन की निरंतरता और 7-दिन के गतिविधि चार्ट ट्रैक करें।' },
        insights: { title: 'वितरण और इनसाइट्स', shortLabel: 'इनसाइट्स', description: 'Placement बनाम Standard सेशन की तुलना, सबसे लंबे सेशन और पीक फ़ोकस समय देखें।' },
        history: { title: 'सेशन इतिहास', shortLabel: 'इतिहास', description: 'सभी, पूरे हुए, रुके हुए और Placement सेशन को फ़िल्टर करके विस्तार से देखें।' },
        'profile-avatar': { title: 'प्रोफ़ाइल और अवतार एडिट', shortLabel: 'अवतार', description: 'अपना नाम, स्टडी टैगलाइन, कार्टून अवतार, रिंग बैकड्रॉप, Google फ़ोटो या पेड़ एम्ब्लम बदलें।' },
        preferences: { title: 'फ़ोकस और DND कंट्रोल', shortLabel: 'कंट्रोल', description: 'Android Priority Do Not Disturb, लाइव टाइमर नोटिफ़िकेशन, दैनिक लक्ष्य और मूवमेंट सेंसिटिविटी सेट करें।' },
      },
    },
    features: {
      kicker: 'मुख्य विशेषताएँ',
      title: 'गहरी और बिना रुकावट पढ़ाई के लिए बना।',
      description: 'FoXus का हर फ़ीचर आपका ध्यान बचाने, पढ़ाई की योजना बनाने और रोज़ाना की मेहनत को प्रगति में बदलने के लिए मिलकर काम करता है।',
      motionPillLeft: 'मोशन और कैमरा स्थिरता',
      forestPillLeft: 'प्रजाति और सफ़र प्रगति',
      forestPillRight: '12 प्रजातियाँ · 5 चरण',
      items: {
        'placement-focus': { title: 'Placement Focus (फ़ोन स्थिरता)', description: 'फ़ोन डेस्क पर रखें—FoXus मोशन सेंसर और कैमरा से स्थिरता जाँचता है; फ़ोन उठाते ही प्रगति रुक जाती है।' },
        'my-forest': { title: 'मेरा जंगल और 12 पेड़ प्रजातियाँ', description: 'बीज से पूर्ण वृक्ष तक 5 चरणों में पेड़ उगाएँ और 12 प्रजातियाँ व 8 Focus Journey पड़ाव अनलॉक करें।' },
        'pomodoro-timers': { title: 'Standard, Pomodoro और Custom', description: '15m, 25m, 45m, 60m या अपनी पसंद की अवधि के साथ मोड आसानी से बदलें।' },
        'group-study': { title: 'ग्रुप स्टडी रूम्स', description: '6-अक्षर के इनवाइट कोड से शेयर्ड रूम बनाएँ या जुड़ें—कई फ़ोन पर एक लाइव सिंक्रनाइज़्ड टाइमर।' },
        'ekuu-coach': { title: 'Ekuu — AI स्टडी कोच', description: 'अपने लाइव आँकड़ों, स्ट्रीक और प्लानर के आधार पर व्यक्तिगत स्टडी शेड्यूल और प्राथमिकताएँ पाएँ।' },
        'statistics-insights': { title: 'स्टैटिस्टिक्स, इनसाइट्स और इतिहास', description: '7-दिन की गतिविधि, Placement बनाम Standard पैटर्न और पूरे या अधूरे सेशन लॉग देखें।' },
        'distraction-controls': { title: 'क्लाउड सिंक, अवतार और DND', description: 'Google क्लाउड सिंक, कस्टम अवतार, 22 उपलब्धियाँ और Android Priority Do Not Disturb कंट्रोल।' },
      },
    },
    howItWorks: {
      kicker: 'कैसे काम करता है',
      title: 'रोज़ाना निरंतरता के लिए तीन आसान कदम।',
      stepPrefix: 'कदम',
      steps: [
        { title: 'अपना लक्ष्य सेट करें', description: 'स्टडी प्लानर में टास्क जोड़ें, समय चुनें और Placement, Solo या Group Study Room मोड सेलेक्ट करें।' },
        { title: 'फ़ोकस बनाए रखें', description: 'Priority Do Not Disturb चालू कर फ़ोन डेस्क पर रखें; FoXus आपकी स्थिरता और प्रगति ट्रैक करेगा।' },
        { title: 'प्रगति के साथ बढ़ें', description: 'XP कमाएँ, अपने जंगल में पेड़ उगाएँ, नई प्रजातियाँ अनलॉक करें और क्लाउड पर प्रगति सिंक करें।' },
      ],
    },
    brandStory: {
      kicker: 'ब्रांड विचार',
      title: 'छोटे सेशन। बड़ी और सार्थक प्रगति।',
      description: 'हर केंद्रित सेशन आपको अधिक नियमित बनाने की ओर एक कदम है। FoXus आपकी रोज़ाना की मेहनत को दिखने वाली प्रगति में बदल देता है।',
      words: ['फ़ोकस', 'पढ़ाई', 'ग्रो'],
    },
    download: {
      kicker: 'Android रिलीज़',
      title: 'Android के लिए FoXus डाउनलोड करें।',
      description: 'आधिकारिक FoXus Android APK सीधे डाउनलोड करें। किसी थर्ड-पार्टी स्टोर लॉगिन की ज़रूरत नहीं है।',
      cta: 'FoXus APK डाउनलोड करें',
      comingSoon: 'डाउनलोड जल्द उपलब्ध होगा',
      startedTitle: 'डाउनलोड शुरू हो गया है — अपना ब्राउज़र या डिवाइस डाउनलोड चेक करें।',
      fallbackPrefix: 'यदि APK डाउनलोड अपने आप शुरू नहीं हुआ,',
      fallbackLink: 'डायरेक्ट फ़ॉलबैक लिंक का उपयोग करें',
      apkNote: 'FoXus एक Android APK के रूप में उपलब्ध है। Android आपके ब्राउज़र या फ़ाइल मैनेजर से इंस्टॉल की पुष्टि माँग सकता है।',
      infoHeading: 'रिलीज़ जानकारी',
      androidPackage: 'Android पैकेज',
      version: 'वर्ज़न',
      fileSize: 'फ़ाइल साइज़',
      releaseDate: 'रिलीज़ दिनांक',
      minAndroid: 'न्यूनतम Android',
      distribution: 'वितरण',
      ready: 'उपलब्ध',
      pending: 'सत्यापन बाकी',
    },
    faq: {
      kicker: 'सवाल और जवाब',
      title: 'अक्सर पूछे जाने वाले सवाल',
      description: 'Android पर FoXus डाउनलोड, इंस्टॉल और उपयोग करने से जुड़ी सारी जानकारी।',
      items: {
        'what-is-foxus': { question: 'FoXus क्या है?', answer: 'FoXus एक Android स्टडी-फ़ोकस और प्रोडक्टिविटी ऐप है जिसमें Placement Focus, Pomodoro व Group Study Rooms, 12 पेड़ प्रजातियों वाला जंगल, Study Planner, Statistics, क्लाउड सिंक और Ekuu AI स्टडी कोच शामिल हैं।' },
        'how-to-download': { question: 'मैं FoXus कैसे डाउनलोड करूँ?', answer: 'इस आधिकारिक वेबसाइट के डाउनलोड सेक्शन में "FoXus APK डाउनलोड करें" बटन पर क्लिक करके {apk} सीधे डाउनलोड करें।' },
        'how-to-install': { question: 'APK कैसे इंस्टॉल करें?', answer: 'डाउनलोड की गई APK फ़ाइल को ब्राउज़र डाउनलोड या फ़ाइल मैनेजर से खोलें और Android की अनुमति देकर इंस्टॉल पूरा करें।' },
        'android-availability': { question: 'क्या FoXus Android पर उपलब्ध है?', answer: 'हाँ। FoXus Android 7.0+ (API 24) और उससे ऊपर के सभी फ़ोन पर सीधा APK के रूप में उपलब्ध है।' },
        'focus-timer': { question: 'फ़ोकस टाइमर कैसे काम करता है?', answer: 'Standard, Pomodoro या Custom मोड (15m–60m+) चुनें। Placement Focus चालू होने पर फ़ोन डेस्क पर रखकर पढ़ें—फ़ोन उठाने पर प्रगति पॉज़ हो जाती है।' },
        'my-forest': { question: 'My Forest कैसे काम करता है?', answer: 'पूरे हुए फ़ोकस सेशन से XP मिलता है और आपका पेड़ 5 चरणों में बढ़ता है। लगातार पढ़ाई से 12 प्रजातियाँ, 8 पड़ाव और 22 उपलब्धियाँ अनलॉक होती हैं।' },
        'is-foxus-free': { question: 'क्या FoXus मुफ़्त है?', answer: 'हाँ, FoXus Android पर डाउनलोड करने के लिए बिल्कुल मुफ़्त है।' },
      },
    },
    footer: {
      tagline: 'फ़ोकस. पढ़ाई. ग्रो.',
      home: 'होम',
      features: 'फ़ीचर्स',
      download: 'डाउनलोड',
      contact: 'संपर्क',
      privacy: 'गोपनीयता नीति',
      terms: 'उपयोग की शर्तें',
      officialLabel: 'आधिकारिक Android एप्लिकेशन वेबसाइट',
      copyright: '© 2026 FoXus. सर्वाधिकार सुरक्षित।',
    },
    legal: {
      placeholderLabel: 'कॉन्फ़िगरेशन प्लेसहोल्डर',
      close: 'बंद करें',
      contact: { title: 'FoXus से संपर्क करें', notice: 'संपादनीय टेम्पलेट — लॉन्च से पहले अपना आधिकारिक सपोर्ट ईमेल जोड़ें।', s1h: 'सपोर्ट और फ़ीडबैक', s1b: 'आधिकारिक संपर्क विवरण जल्द जोड़े जाएँगे।', s2h: 'रिलीज़ चैनल', s2b: 'सभी आधिकारिक APK अपडेट इसी वेबसाइट पर प्रकाशित होते हैं।' },
      privacy: { title: 'गोपनीयता नीति', notice: 'संपादनीय टेम्पलेट — अंतिम गोपनीयता नीति से बदलें।', s1h: 'ड्राफ़्ट सूचना', s1b: 'डेटा संग्रह, क्लाउड सिंक और Android अनुमतियों का विवरण अंतिम रिलीज़ से पहले अपडेट किया जाएगा।', s2h: 'वेबसाइट व्यवहार', s2b: 'यह वेबसाइट कोई थर्ड-पार्टी विज्ञापन ट्रैकर नहीं चलाती।' },
      terms: { title: 'उपयोग की शर्तें', notice: 'संपादनीय टेम्पलेट — अंतिम शर्तों से बदलें।', s1h: 'ड्राफ़्ट सूचना', s1b: 'उपयोग की अंतिम शर्तें कॉन्फ़िगरेशन के अधीन हैं।', s2h: 'APK वितरण', s2b: 'केवल इस आधिकारिक वेबसाइट के लिंक से ही FoXus APK डाउनलोड करें।' },
    },
  },

  es: {
    preloader: { subtitle: 'Enfócate. Estudia. Crece.', loading: 'Cargando experiencia' },
    nav: { home: 'Inicio', features: 'Funciones', howItWorks: 'Cómo Funciona', faq: 'FAQ', downloadApp: 'Descargar App', language: 'Idioma', searchLanguage: 'Buscar idioma...' },
    hero: {
      kicker: 'TU ENFOQUE. TU FUTURO.',
      headline: 'Toma el Control de Tu Enfoque.',
      subheadline: 'Construye mejores hábitos de estudio. Sé constante. Crece cada día.',
      description: 'FoXus te ayuda a concentrarte en lo que importa, reducir distracciones digitales y convertir cada sesión de estudio en progreso real.',
      primaryCta: 'Descargar FoXus',
      secondaryCta: 'Explorar Funciones',
      androidApk: 'APK de Android',
      freeToDownload: 'Descarga Gratuita',
    },
    showcase: {
      kicker: 'Interfaz de la Aplicación',
      title: 'Conoce a Tu Nuevo Compañero de Enfoque.',
      description: 'Explora cada pantalla de FoXus: claridad esmeralda oscura, controles serenos y un bosque vivo que crece con tu rutina.',
      screenLabel: 'Pantalla',
      appScreenshot: 'Captura de la App',
      uiPreview: 'Vista Previa',
      prev: 'Ant',
      next: 'Sig',
      screens: {
        home: { title: 'Panel Principal', shortLabel: 'Inicio', description: 'Tu centro diario de enfoque con metas activas, tu roble esmeralda (01/12 especies), tiempo total y tu bosque vivo.' },
        'focus-session': { title: 'Sesión de Enfoque', shortLabel: 'Enfoque', description: 'Elige Placement Focus (quietud física del móvil) o temporizadores Estándar, Pomodoro y Personalizado de 15m a 60m+.' },
        'group-study': { title: 'Sala de Estudio Grupal', shortLabel: 'Sala Grupal', description: 'Crea o únete con un código de 6 caracteres: un temporizador sincronizado en vivo (15m–90m) en varios teléfonos.' },
        'my-forest': { title: 'Mi Bosque y Progreso', shortLabel: 'Bosque', description: 'Observa crecer tu santuario esmeralda al completar sesiones y desbloquea 8 hitos de Focus Journey.' },
        'ekuu-coach': { title: 'Ekuu Coach de Estudio IA', shortLabel: 'Ekuu', description: 'Asistente integrado basado en tus estadísticas reales, rachas y tareas pendientes para priorizar tu repaso.' },
        statistics: { title: 'Estadísticas y Actividad', shortLabel: 'Estadísticas', description: 'Controla tu tiempo total, tasa de finalización, constancia de 30 días y actividad semanal.' },
        insights: { title: 'Distribución e Insights', shortLabel: 'Insights', description: 'Compara sesiones Placement vs. Estándar, promedios, picos de concentración y recomendaciones.' },
        history: { title: 'Historial de Sesiones', shortLabel: 'Historial', description: 'Revisa cada sesión filtrada por Todas, Completadas, Interrumpidas o Placement.' },
        'profile-avatar': { title: 'Editar Perfil y Avatares', shortLabel: 'Avatares', description: 'Personaliza tu nombre, lema, avatares ilustrados, marcos, foto de Google o emblemas de árboles.' },
        preferences: { title: 'Controles y No Molestar', shortLabel: 'Controles', description: 'Configura el modo No Molestar prioritario de Android, notificaciones en vivo, metas diarias y sensibilidad.' },
      },
    },
    features: {
      kicker: 'Capacidades Principales',
      title: 'Diseñado para un Estudio Profundo y Sin Interrupciones.',
      description: 'Cada función de FoXus protege tu atención, estructura tus estudios y transforma tu esfuerzo diario en resultados visibles.',
      motionPillLeft: 'Sensores de Movimiento y Cámara',
      forestPillLeft: 'Especies y Progresión',
      forestPillRight: '12 Especies · 5 Etapas',
      items: {
        'placement-focus': { title: 'Placement Focus (Inmovilidad)', description: 'Deja el teléfono en el escritorio: FoXus detecta movimiento y pausa el progreso si lo levantas.' },
        'my-forest': { title: 'Mi Bosque y 12 Especies', description: 'Haz crecer árboles en 5 etapas desde semilla hasta madurez con 12 especies y 8 hitos.' },
        'pomodoro-timers': { title: 'Estándar, Pomodoro y Personalizado', description: 'Alterna entre 15m, 25m, 45m, 60m o duraciones personalizadas.' },
        'group-study': { title: 'Salas de Estudio Grupal', description: 'Estudia con un código de 6 caracteres con un temporizador sincronizado en tiempo real.' },
        'ekuu-coach': { title: 'Ekuu — Coach IA de Estudio', description: 'Horarios y prioridades personalizados basados en tus datos reales y planificador.' },
        'statistics-insights': { title: 'Estadísticas, Insights e Historial', description: 'Analiza tu actividad semanal, picos de enfoque y registros de sesiones.' },
        'distraction-controls': { title: 'Nube, Avatares y No Molestar', description: 'Sincronización Google, avatares personalizados, 22 logros y modo No Molestar.' },
      },
    },
    howItWorks: {
      kicker: 'Cómo Funciona',
      title: 'Tres Pasos Simples Hacia la Constancia Diaria.',
      stepPrefix: 'PASO',
      steps: [
        { title: 'Define Tu Meta', description: 'Añade tareas, elige duración y selecciona modo Placement, Solo o Sala Grupal.' },
        { title: 'Mantén el Enfoque', description: 'Deja el móvil sobre tu escritorio con No Molestar activo mientras FoXus sigue tu progreso.' },
        { title: 'Crece Con Tu Progreso', description: 'Gana XP, cultiva árboles en Mi Bosque y sincroniza tus avances en la nube.' },
      ],
    },
    brandStory: {
      kicker: 'Filosofía de Marca',
      title: 'Sesiones Pequeñas. Progreso Significativo.',
      description: 'Cada sesión enfocada te acerca a una constancia duradera. FoXus convierte tu esfuerzo diario en progreso visible.',
      words: ['Enfócate', 'Estudia', 'Crece'],
    },
    download: {
      kicker: 'Versión Android',
      title: 'Descarga FoXus para Android.',
      description: 'Obtén el paquete oficial APK de FoXus directamente y gratis, sin registros en tiendas de terceros.',
      cta: 'Descargar APK de FoXus',
      comingSoon: 'Próximamente',
      startedTitle: 'Descarga iniciada — revisa las descargas de tu navegador o dispositivo.',
      fallbackPrefix: 'Si la descarga no comenzó automáticamente,',
      fallbackLink: 'usa el enlace directo alternativo',
      apkNote: 'FoXus se distribuye como APK de Android. Android puede pedirte confirmar la instalación.',
      infoHeading: 'Información de la Versión',
      androidPackage: 'Paquete Android',
      version: 'Versión',
      fileSize: 'Tamaño',
      releaseDate: 'Fecha',
      minAndroid: 'Android Mínimo',
      distribution: 'Distribución',
      ready: 'Disponible',
      pending: 'Pendiente',
    },
    faq: {
      kicker: 'Preguntas y Respuestas',
      title: 'Preguntas Frecuentes',
      description: 'Todo lo que necesitas saber para descargar, instalar y estudiar con FoXus en Android.',
      items: {
        'what-is-foxus': { question: '¿Qué es FoXus?', answer: 'FoXus es una app de productividad y enfoque para Android con Placement Focus, Pomodoro, Salas Grupales, bosque virtual de 12 especies, Planificador, Estadísticas y el coach IA Ekuu.' },
        'how-to-download': { question: '¿Cómo descargo FoXus?', answer: 'Haz clic en "Descargar APK de FoXus" en esta web oficial para bajar {apk} directamente.' },
        'how-to-install': { question: '¿Cómo instalo el APK?', answer: 'Abre el archivo APK descargado desde tu navegador o gestor de archivos y concede el permiso de instalación en Android.' },
        'android-availability': { question: '¿FoXus está disponible para Android?', answer: 'Sí, para Android 7.0+ (API 24) en adelante como APK directo.' },
        'focus-timer': { question: '¿Cómo funciona el temporizador?', answer: 'Elige modo Estándar, Pomodoro o Personalizado (15m–60m+). Con Placement Focus, levantar el teléfono pausa la sesión.' },
        'my-forest': { question: '¿Cómo funciona Mi Bosque?', answer: 'Cada sesión completada otorga XP y hace crecer tu árbol en 5 etapas, desbloqueando 12 especies y 22 logros.' },
        'is-foxus-free': { question: '¿FoXus es gratis?', answer: 'Sí, FoXus es gratis para descargar en Android.' },
      },
    },
    footer: { tagline: 'Enfócate. Estudia. Crece.', home: 'Inicio', features: 'Funciones', download: 'Descargar', contact: 'Contacto', privacy: 'Privacidad', terms: 'Términos', officialLabel: 'Sitio Oficial de la App Android', copyright: '© 2026 FoXus. Todos los derechos reservados.' },
    legal: {
      placeholderLabel: 'Plantilla Configurable', close: 'Cerrar',
      contact: { title: 'Contacto FoXus', notice: 'Plantilla editable — añade tu correo oficial de soporte.', s1h: 'Soporte', s1b: 'Datos de contacto pendientes de configuración final.', s2h: 'Actualizaciones', s2b: 'Todas las versiones APK oficiales se publican aquí.' },
      privacy: { title: 'Política de Privacidad', notice: 'Plantilla editable — sustituye por el texto legal definitivo.', s1h: 'Aviso de Borrador', s1b: 'Debe detallar sincronización, permisos y el asistente Ekuu.', s2h: 'Sitio Web', s2b: 'Esta página no usa rastreadores publicitarios de terceros.' },
      terms: { title: 'Términos de Uso', notice: 'Plantilla editable — sustituye por los términos finales.', s1h: 'Aviso de Borrador', s1b: 'Los términos finales están pendientes de publicación.', s2h: 'Distribución APK', s2b: 'Descarga el APK únicamente desde enlaces publicados en este sitio oficial.' },
    },
  },

  fr: {
    preloader: { subtitle: 'Concentrez-vous. Étudiez. Grandissez.', loading: 'Chargement' },
    nav: { home: 'Accueil', features: 'Fonctions', howItWorks: 'Fonctionnement', faq: 'FAQ', downloadApp: 'Télécharger', language: 'Langue', searchLanguage: 'Rechercher une langue...' },
    hero: {
      kicker: 'VOTRE FOCUS. VOTRE AVENIR.',
      headline: 'Prenez le Contrôle de Votre Focus.',
      subheadline: 'Créez de meilleures habitudes d’étude. Restez régulier. Progressez chaque jour.',
      description: 'FoXus vous aide à rester concentré, réduire les distractions numériques et transformer chaque session d’étude en progrès durable.',
      primaryCta: 'Télécharger FoXus',
      secondaryCta: 'Découvrir les Fonctions',
      androidApk: 'APK Android',
      freeToDownload: 'Téléchargement Gratuit',
    },
    showcase: {
      kicker: 'Interface de l’Application',
      title: 'Découvrez Votre Nouveau Compagnon de Focus.',
      description: 'Explorez chaque écran de FoXus : design émeraude sombre, commandes apaisantes et forêt vivante qui grandit avec vous.',
      screenLabel: 'Écran', appScreenshot: 'Capture d’Écran', uiPreview: 'Aperçu UI', prev: 'Préc', next: 'Suiv',
      screens: {
        home: { title: 'Tableau de Bord', shortLabel: 'Accueil', description: 'Votre hub quotidien avec objectifs, stade de votre chêne émeraude (01/12 espèces), temps total et forêt vivante.' },
        'focus-session': { title: 'Session de Focus', shortLabel: 'Focus', description: 'Placement Focus (détection d’immobilité du téléphone) ou minuteurs Standard, Pomodoro et Personnalisé (15m–60m+).' },
        'group-study': { title: 'Salle d’Étude de Groupe', shortLabel: 'Groupe', description: 'Rejoignez un groupe avec un code à 6 caractères et un minuteur synchronisé en direct (15m–90m).' },
        'my-forest': { title: 'Ma Forêt & Parcours', shortLabel: 'Forêt', description: 'Regardez votre sanctuaire se remplir d’arbres et débloquez 8 jalons Focus Journey.' },
        'ekuu-coach': { title: 'Ekuu Coach IA', shortLabel: 'Ekuu', description: 'Coach d’étude basé sur vos statistiques, séries et tâches pour prioriser vos révisions.' },
        statistics: { title: 'Statistiques & Activité', shortLabel: 'Stats', description: 'Suivez le temps total, le taux de réussite, la régularité sur 30 jours et l’activité sur 7 jours.' },
        insights: { title: 'Analyses & Répartition', shortLabel: 'Insights', description: 'Comparez Placement et Standard, durées moyennes et créneaux de concentration maximale.' },
        history: { title: 'Historique', shortLabel: 'Historique', description: 'Consultez toutes vos sessions filtrées par Toutes, Terminées, Interrompues ou Placement.' },
        'profile-avatar': { title: 'Modifier Profil & Avatars', shortLabel: 'Avatars', description: 'Personnalisez votre nom, slogan, avatars illustrés, cadres, photo Google ou emblèmes d’arbres.' },
        preferences: { title: 'Contrôles & Ne Pas Déranger', shortLabel: 'Contrôles', description: 'Configurez le mode Ne Pas Déranger Android, notifications en direct, objectifs et sensibilité.' },
      },
    },
    features: {
      kicker: 'Fonctionnalités Clés',
      title: 'Conçu pour des Études Profondes et Sans Distraction.',
      description: 'Chaque outil FoXus protège votre attention, organise vos cours et transforme vos efforts quotidiens en progrès concrets.',
      motionPillLeft: 'Détection Mouvement & Caméra', forestPillLeft: 'Espèces & Progression', forestPillRight: '12 Espèces · 5 Étapes',
      items: {
        'placement-focus': { title: 'Placement Focus (Immobilité)', description: 'Posez le téléphone sur le bureau : le soulever met automatiquement votre session en pause.' },
        'my-forest': { title: 'Ma Forêt & 12 Espèces', description: 'Faites pousser vos arbres en 5 étapes avec 12 espèces débloquables et 8 jalons.' },
        'pomodoro-timers': { title: 'Standard, Pomodoro & Personnalisé', description: 'Sessions de 15m, 25m, 45m, 60m ou durée personnalisée.' },
        'group-study': { title: 'Salles d’Étude en Groupe', description: 'Code d’invitation à 6 caractères pour un minuteur synchronisé sur plusieurs téléphones.' },
        'ekuu-coach': { title: 'Ekuu — Coach IA d’Étude', description: 'Plannings et priorités personnalisés à partir de vos statistiques en direct.' },
        'statistics-insights': { title: 'Statistiques, Insights & Historique', description: 'Visualisez votre activité hebdomadaire, vos pics de focus et vos journaux complets.' },
        'distraction-controls': { title: 'Cloud Sync, Avatars & DND', description: 'Synchronisation Google, avatars personnalisés, 22 succès et mode Ne Pas Déranger.' },
      },
    },
    howItWorks: {
      kicker: 'Comment Ça Marche', title: 'Trois Étapes Simples Vers la Régularité.', stepPrefix: 'ÉTAPE',
      steps: [
        { title: 'Fixez Votre Objectif', description: 'Ajoutez vos tâches, choisissez la durée et le mode Solo, Placement ou Groupe.' },
        { title: 'Restez Concentré', description: 'Posez votre téléphone avec le mode Ne Pas Déranger actif pendant que FoXus suit votre focus.' },
        { title: 'Progressez Chaque Jour', description: 'Gagnez de l’XP, faites grandir votre forêt et synchronisez vos progrès dans le cloud.' },
      ],
    },
    brandStory: {
      kicker: 'Philosophie', title: 'Petites Sessions. Grands Progrès.',
      description: 'Chaque session concentrée renforce votre constance. FoXus transforme vos efforts quotidiens en résultats visibles.',
      words: ['Focus', 'Études', 'Croissance'],
    },
    download: {
      kicker: 'Version Android', title: 'Télécharger FoXus pour Android.',
      description: 'Téléchargez directement et gratuitement l’APK officiel de FoXus, sans magasin tiers.',
      cta: 'Télécharger l’APK FoXus', comingSoon: 'Bientôt disponible',
      startedTitle: 'Téléchargement lancé — vérifiez vos téléchargements.',
      fallbackPrefix: 'Si le téléchargement ne démarre pas,', fallbackLink: 'utilisez le lien direct',
      apkNote: 'FoXus est distribué en APK Android. Votre appareil peut demander une confirmation d’installation.',
      infoHeading: 'Informations de Version', androidPackage: 'Paquet Android', version: 'Version', fileSize: 'Taille', releaseDate: 'Date', minAndroid: 'Android Min.', distribution: 'Distribution', ready: 'Prêt', pending: 'En attente',
    },
    faq: {
      kicker: 'Questions & Réponses', title: 'Questions Fréquentes', description: 'Tout savoir pour télécharger, installer et utiliser FoXus sur Android.',
      items: {
        'what-is-foxus': { question: 'Qu’est-ce que FoXus ?', answer: 'FoXus est une application Android de productivité avec Placement Focus, Pomodoro, salles de groupe, forêt virtuelle (12 espèces), planificateur, statistiques et coach IA Ekuu.' },
        'how-to-download': { question: 'Comment télécharger FoXus ?', answer: 'Cliquez sur « Télécharger l’APK FoXus » pour obtenir directement {apk}.' },
        'how-to-install': { question: 'Comment installer l’APK ?', answer: 'Ouvrez le fichier APK téléchargé et autorisez l’installation depuis votre navigateur ou gestionnaire de fichiers.' },
        'android-availability': { question: 'FoXus est-il disponible sur Android ?', answer: 'Oui, dès Android 7.0+ (API 24) en téléchargement APK direct.' },
        'focus-timer': { question: 'Comment fonctionne le minuteur ?', answer: 'Choisissez Standard, Pomodoro ou Personnalisé (15m–60m+). En mode Placement Focus, prendre le téléphone met la session en pause.' },
        'my-forest': { question: 'Comment fonctionne Ma Forêt ?', answer: 'Chaque session terminée donne de l’XP et fait pousser votre arbre sur 5 étapes, débloquant 12 espèces et 22 succès.' },
        'is-foxus-free': { question: 'FoXus est-il gratuit ?', answer: 'Oui, FoXus est gratuit au téléchargement sur Android.' },
      },
    },
    footer: { tagline: 'Concentrez-vous. Étudiez. Grandissez.', home: 'Accueil', features: 'Fonctions', download: 'Télécharger', contact: 'Contact', privacy: 'Confidentialité', terms: 'Conditions', officialLabel: 'Site Officiel Android', copyright: '© 2026 FoXus. Tous droits réservés.' },
    legal: {
      placeholderLabel: 'Modèle à Configurer', close: 'Fermer',
      contact: { title: 'Contacter FoXus', notice: 'Modèle modifiable — ajoutez votre e-mail de support officiel.', s1h: 'Support', s1b: 'Coordonnées en attente de configuration finale.', s2h: 'Mises à jour', s2b: 'Les APK officiels sont publiés directement ici.' },
      privacy: { title: 'Politique de Confidentialité', notice: 'Modèle modifiable — remplacez par le texte officiel.', s1h: 'Brouillon', s1b: 'À compléter avec les détails de synchronisation, capteurs et Ekuu.', s2h: 'Site Web', s2b: 'Aucun traceur publicitaire tiers sur cette page.' },
      terms: { title: 'Conditions d’Utilisation', notice: 'Modèle modifiable — remplacez par vos conditions finales.', s1h: 'Brouillon', s1b: 'Conditions officielles en attente de finalisation.', s2h: 'Distribution APK', s2b: 'Téléchargez uniquement depuis ce site officiel.' },
    },
  },

  de: {
    preloader: { subtitle: 'Fokus. Lernen. Wachsen.', loading: 'Wird geladen' },
    nav: { home: 'Start', features: 'Funktionen', howItWorks: 'So funktioniert’s', faq: 'FAQ', downloadApp: 'App laden', language: 'Sprache', searchLanguage: 'Sprache suchen...' },
    hero: {
      kicker: 'DEIN FOKUS. DEINE ZUKUNFT.',
      headline: 'Übernimm die Kontrolle über deinen Fokus.',
      subheadline: 'Bessere Lerngewohnheiten. Beständigkeit. Jeden Tag wachsen.',
      description: 'FoXus hilft dir, dich auf das Wesentliche zu konzentrieren, Ablenkungen zu reduzieren und jede Lernsitzung in echten Fortschritt zu verwandeln.',
      primaryCta: 'FoXus herunterladen', secondaryCta: 'Funktionen ansehen', androidApk: 'Android APK', freeToDownload: 'Kostenloser Download',
    },
    showcase: {
      kicker: 'App-Oberfläche', title: 'Lerne deinen neuen Fokus-Begleiter kennen.',
      description: 'Entdecke jeden Bildschirm von FoXus: ruhiges Smaragd-Glasdesign und ein wachsender Wald rund um deinen Lernalltag.',
      screenLabel: 'Screen', appScreenshot: 'App-Screenshot', uiPreview: 'UI-Vorschau', prev: 'Zurück', next: 'Weiter',
      screens: {
        home: { title: 'Startseite', shortLabel: 'Start', description: 'Dein täglicher Fokus-Hub mit Tagesziel, Eichen-Wachstumsphase (01/12 Arten), Gesamtzeit und Wald.' },
        'focus-session': { title: 'Fokus-Sitzung', shortLabel: 'Fokus', description: 'Placement Focus (Bewegungs- & Kamerasensoren) oder Standard-, Pomodoro- und Custom-Timer (15–60+ Min.).' },
        'group-study': { title: 'Gruppen-Lernraum', shortLabel: 'Gruppe', description: 'Mit 6-stelligem Code beitreten – ein synchronisierter Live-Timer (15–90 Min.) auf mehreren Geräten.' },
        'my-forest': { title: 'Mein Wald & Reise', shortLabel: 'Wald', description: 'Lass deinen Wald mit jeder Sitzung wachsen und schalte 8 Focus-Journey-Meilensteine frei.' },
        'ekuu-coach': { title: 'Ekuu KI-Lerncoach', shortLabel: 'Ekuu', description: 'Integrierter Lerncoach auf Basis deiner Live-Statistiken, Streaks und offenen Aufgaben.' },
        statistics: { title: 'Statistiken & Aktivität', shortLabel: 'Statistik', description: 'Gesamtfokuszeit, Abschlussquote, 30-Tage-Konsistenz und 7-Tage-Diagramme.' },
        insights: { title: 'Verteilung & Insights', shortLabel: 'Insights', description: 'Vergleiche Placement- und Standard-Sessions, Spitzenzeiten und Empfehlungen.' },
        history: { title: 'Verlauf', shortLabel: 'Verlauf', description: 'Alle Sitzungen filterbar nach Alle, Abgeschlossen, Unterbrochen oder Placement.' },
        'profile-avatar': { title: 'Profil & Avatare', shortLabel: 'Avatare', description: 'Passe Name, Slogan, Avatare, Rahmen, Google-Foto oder Baum-Embleme an.' },
        preferences: { title: 'Fokus & DND-Optionen', shortLabel: 'Optionen', description: 'Android „Nicht stören“, Live-Benachrichtigungen, Tagesziele und Bewegungsempfindlichkeit.' },
      },
    },
    features: {
      kicker: 'Kernfunktionen', title: 'Entwickelt für tiefes, ungestörtes Lernen.',
      description: 'Jede Funktion in FoXus schützt deine Aufmerksamkeit und macht tägliche Disziplin sichtbar.',
      motionPillLeft: 'Bewegungs- & Kamera-Erkennung', forestPillLeft: 'Arten & Fortschritt', forestPillRight: '12 Arten · 5 Stufen',
      items: {
        'placement-focus': { title: 'Placement Focus (Stillstand)', description: 'Lege das Handy ab – beim Anheben pausiert der Fortschritt automatisch.' },
        'my-forest': { title: 'Mein Wald & 12 Baumarten', description: 'Züchte Bäume in 5 Stufen mit 12 Arten und 8 Meilensteinen.' },
        'pomodoro-timers': { title: 'Standard, Pomodoro & Custom', description: 'Wähle 15, 25, 45, 60 Minuten oder eigene Intervalle.' },
        'group-study': { title: 'Gruppen-Lernräume', description: '6-stelliger Einladungscode für synchronisierte Gruppen-Timer.' },
        'ekuu-coach': { title: 'Ekuu — KI-Lerncoach', description: 'Personalisierte Lernpläne und Prioritäten anhand deiner Live-Daten.' },
        'statistics-insights': { title: 'Statistiken, Insights & Verlauf', description: 'Behalte 7-Tage-Aktivität, Fokuszeiten und alle Sitzungslogs im Blick.' },
        'distraction-controls': { title: 'Cloud-Sync, Avatare & DND', description: 'Google-Sync, Avatare, 22 Erfolge und Android Nicht-stören-Modus.' },
      },
    },
    howItWorks: {
      kicker: 'So funktioniert’s', title: 'Drei einfache Schritte zur täglichen Routine.', stepPrefix: 'SCHRITT',
      steps: [
        { title: 'Ziel festlegen', description: 'Aufgaben im Planer anlegen, Dauer wählen und Solo, Placement oder Gruppe starten.' },
        { title: 'Fokussiert bleiben', description: 'Handy ablegen, Nicht stören aktivieren und ungestört lernen.' },
        { title: 'Mit Fortschritt wachsen', description: 'XP sammeln, Bäume wachsen lassen und Fortschritt in der Cloud sichern.' },
      ],
    },
    brandStory: {
      kicker: 'Markenphilosophie', title: 'Kleine Sitzungen. Echter Fortschritt.',
      description: 'Jede konzentrierte Einheit stärkt deine Beständigkeit. FoXus macht deinen Einsatz sichtbar.',
      words: ['Fokus', 'Lernen', 'Wachsen'],
    },
    download: {
      kicker: 'Android-Release', title: 'FoXus für Android herunterladen.',
      description: 'Lade die offizielle FoXus Android-APK direkt und kostenlos herunter – ohne Drittanbieter-Store.',
      cta: 'FoXus APK herunterladen', comingSoon: 'Bald verfügbar',
      startedTitle: 'Download gestartet – prüfe deine Browser-Downloads.',
      fallbackPrefix: 'Falls der Download nicht startet,', fallbackLink: 'nutze den direkten Link',
      apkNote: 'FoXus wird als Android-APK bereitgestellt. Android bittet eventuell um Installationsbestätigung.',
      infoHeading: 'Versionsinformationen', androidPackage: 'Android-Paket', version: 'Version', fileSize: 'Dateigröße', releaseDate: 'Datum', minAndroid: 'Min. Android', distribution: 'Status', ready: 'Bereit', pending: 'Ausstehend',
    },
    faq: {
      kicker: 'Fragen & Antworten', title: 'Häufig gestellte Fragen', description: 'Alles zu Download, Installation und Funktionen von FoXus.',
      items: {
        'what-is-foxus': { question: 'Was ist FoXus?', answer: 'Eine Android-Lern-App mit Placement Focus, Pomodoro, Gruppenräumen, virtuellem Wald (12 Arten), Planer, Statistiken, Cloud-Sync und Ekuu KI-Coach.' },
        'how-to-download': { question: 'Wie lade ich FoXus herunter?', answer: 'Klicke auf „FoXus APK herunterladen“, um {apk} direkt herunterzuladen.' },
        'how-to-install': { question: 'Wie installiere ich die APK?', answer: 'Öffne die heruntergeladene APK im Browser oder Dateimanager und bestätige die Installation.' },
        'android-availability': { question: 'Gibt es FoXus für Android?', answer: 'Ja, ab Android 7.0+ (API 24) als direkte APK.' },
        'focus-timer': { question: 'Wie funktioniert der Timer?', answer: 'Wähle Standard, Pomodoro oder Custom (15–60+ Min.). Placement Focus pausiert beim Anheben des Geräts.' },
        'my-forest': { question: 'Wie funktioniert Mein Wald?', answer: 'Abgeschlossene Sitzungen bringen XP und lassen Bäume über 5 Stufen wachsen (12 Arten, 22 Erfolge).' },
        'is-foxus-free': { question: 'Ist FoXus kostenlos?', answer: 'Ja, FoXus ist kostenlos für Android verfügbar.' },
      },
    },
    footer: { tagline: 'Fokus. Lernen. Wachsen.', home: 'Start', features: 'Funktionen', download: 'Download', contact: 'Kontakt', privacy: 'Datenschutz', terms: 'Bedingungen', officialLabel: 'Offizielle Android-Website', copyright: '© 2026 FoXus. Alle Rechte vorbehalten.' },
    legal: {
      placeholderLabel: 'Konfigurations-Platzhalter', close: 'Schließen',
      contact: { title: 'Kontakt FoXus', notice: 'Bearbeitbare Vorlage — füge deine Support-E-Mail ein.', s1h: 'Support', s1b: 'Kontaktdaten werden noch ergänzt.', s2h: 'Releases', s2b: 'Offizielle APK-Updates erscheinen hier.' },
      privacy: { title: 'Datenschutz', notice: 'Bearbeitbare Vorlage — durch endgültigen Text ersetzen.', s1h: 'Entwurf', s1b: 'Hinweise zu Konto-Sync, Sensoren und Ekuu ergänzen.', s2h: 'Website', s2b: 'Keine Werbe-Tracker von Drittanbietern.' },
      terms: { title: 'Nutzungsbedingungen', notice: 'Bearbeitbare Vorlage — durch finale Bedingungen ersetzen.', s1h: 'Entwurf', s1b: 'Finale Bedingungen folgen.', s2h: 'APK-Download', s2b: 'Lade die APK nur von dieser offiziellen Seite.' },
    },
  },

  pt: {
    preloader: { subtitle: 'Foque. Estude. Cresça.', loading: 'Carregando' },
    nav: { home: 'Início', features: 'Recursos', howItWorks: 'Como Funciona', faq: 'FAQ', downloadApp: 'Baixar App', language: 'Idioma', searchLanguage: 'Buscar idioma...' },
    hero: {
      kicker: 'SEU FOCO. SEU FUTURO.',
      headline: 'Assuma o Controle do Seu Foco.',
      subheadline: 'Crie hábitos melhores de estudo. Seja consistente. Evolua todos os dias.',
      description: 'O FoXus ajuda você a focar no que importa, reduzir distrações digitais e transformar sessões de estudo em progresso real.',
      primaryCta: 'Baixar FoXus', secondaryCta: 'Explorar Recursos', androidApk: 'APK Android', freeToDownload: 'Download Gratuito',
    },
    showcase: {
      kicker: 'Interface do App', title: 'Conheça Seu Novo Companheiro de Foco.',
      description: 'Explore cada tela do FoXus: visual esmeralda escuro, controles tranquilos e uma floresta viva que cresce com você.',
      screenLabel: 'Tela', appScreenshot: 'Captura do App', uiPreview: 'Prévia UI', prev: 'Ant', next: 'Próx',
      screens: {
        home: { title: 'Painel Inicial', shortLabel: 'Início', description: 'Seu centro diário com metas ativas, estágio do carvalho esmeralda (01/12 espécies), tempo total e floresta.' },
        'focus-session': { title: 'Sessão de Foco', shortLabel: 'Foco', description: 'Placement Focus (sensores de movimento e câmera) ou modos Padrão, Pomodoro e Personalizado (15m–60m+).' },
        'group-study': { title: 'Sala de Estudo em Grupo', shortLabel: 'Grupo', description: 'Entre com um código de 6 caracteres e estude com um cronômetro sincronizado (15m–90m).' },
        'my-forest': { title: 'Minha Floresta', shortLabel: 'Floresta', description: 'Veja seu santuário ganhar vida e desbloqueie 8 marcos da jornada de foco.' },
        'ekuu-coach': { title: 'Ekuu Coach IA', shortLabel: 'Ekuu', description: 'Assistente integrado baseado nas suas estatísticas, sequências e tarefas pendentes.' },
        statistics: { title: 'Estatísticas & Atividade', shortLabel: 'Stats', description: 'Acompanhe tempo total, taxa de conclusão, consistência de 30 dias e gráficos semanais.' },
        insights: { title: 'Distribuição & Insights', shortLabel: 'Insights', description: 'Compare sessões Placement vs. Padrão, horários de pico e recomendações.' },
        history: { title: 'Histórico', shortLabel: 'Histórico', description: 'Filtre sessões por Todas, Concluídas, Interrompidas ou Placement.' },
        'profile-avatar': { title: 'Editar Perfil & Avatares', shortLabel: 'Avatares', description: 'Personalize nome, frase, avatares ilustrados, molduras, foto do Google ou emblemas.' },
        preferences: { title: 'Controles & Não Perturbe', shortLabel: 'Controles', description: 'Configure o modo Não Perturbe do Android, notificações, metas diárias e sensibilidade.' },
      },
    },
    features: {
      kicker: 'Principais Recursos', title: 'Feito para Estudo Profundo e Sem Distrações.',
      description: 'Cada recurso do FoXus protege sua atenção e transforma esforço diário em progresso visível.',
      motionPillLeft: 'Sensores de Movimento & Câmera', forestPillLeft: 'Espécies & Progresso', forestPillRight: '12 Espécies · 5 Estágios',
      items: {
        'placement-focus': { title: 'Placement Focus (Imobilidade)', description: 'Apoie o celular na mesa: pegar o aparelho pausa seu progresso automaticamente.' },
        'my-forest': { title: 'Minha Floresta & 12 Espécies', description: 'Cultive árvores em 5 estágios com 12 espécies e 8 marcos.' },
        'pomodoro-timers': { title: 'Padrão, Pomodoro & Personalizado', description: 'Alterne entre 15m, 25m, 45m, 60m ou tempos personalizados.' },
        'group-study': { title: 'Salas de Estudo em Grupo', description: 'Código de 6 caracteres com cronômetro sincronizado entre vários celulares.' },
        'ekuu-coach': { title: 'Ekuu — Coach IA de Estudo', description: 'Planos e prioridades baseados nas suas estatísticas ao vivo.' },
        'statistics-insights': { title: 'Estatísticas, Insights & Histórico', description: 'Acompanhe atividade semanal, picos de foco e histórico completo.' },
        'distraction-controls': { title: 'Nuvem, Avatares & DND', description: 'Sincronização Google, avatares, 22 conquistas e modo Não Perturbe.' },
      },
    },
    howItWorks: {
      kicker: 'Como Funciona', title: 'Três Passos Simples para a Consistência.', stepPrefix: 'PASSO',
      steps: [
        { title: 'Defina Sua Meta', description: 'Adicione tarefas, escolha duração e modo Solo, Placement ou Grupo.' },
        { title: 'Mantenha o Foco', description: 'Deixe o celular na mesa com Não Perturbe ativo enquanto o FoXus acompanha.' },
        { title: 'Cresça Com o Progresso', description: 'Ganhe XP, faça sua floresta crescer e sincronize tudo na nuvem.' },
      ],
    },
    brandStory: {
      kicker: 'Filosofia da Marca', title: 'Pequenas Sessões. Grande Progresso.',
      description: 'Cada sessão focada constrói consistência. O FoXus transforma esforço diário em evolução visível.',
      words: ['Foque', 'Estude', 'Cresça'],
    },
    download: {
      kicker: 'Versão Android', title: 'Baixe o FoXus para Android.',
      description: 'Baixe o APK oficial diretamente e grátis, sem login em lojas de terceiros.',
      cta: 'Baixar APK do FoXus', comingSoon: 'Em breve',
      startedTitle: 'Download iniciado — confira os downloads do navegador.',
      fallbackPrefix: 'Se não iniciar automaticamente,', fallbackLink: 'use o link direto',
      apkNote: 'O FoXus é distribuído como APK Android. O sistema pode pedir confirmação de instalação.',
      infoHeading: 'Informações da Versão', androidPackage: 'Pacote Android', version: 'Versão', fileSize: 'Tamanho', releaseDate: 'Data', minAndroid: 'Android Mín.', distribution: 'Distribuição', ready: 'Pronto', pending: 'Pendente',
    },
    faq: {
      kicker: 'Perguntas & Respostas', title: 'Perguntas Frequentes', description: 'Tudo o que você precisa saber sobre download e uso do FoXus.',
      items: {
        'what-is-foxus': { question: 'O que é o FoXus?', answer: 'Um app Android de foco e produtividade com Placement Focus, Pomodoro, Salas em Grupo, floresta de 12 espécies, Planner, Estatísticas e Ekuu IA.' },
        'how-to-download': { question: 'Como baixo o FoXus?', answer: 'Clique em "Baixar APK do FoXus" nesta página oficial para obter {apk}.' },
        'how-to-install': { question: 'Como instalo o APK?', answer: 'Abra o arquivo baixado e permita a instalação pelo navegador ou gerenciador de arquivos.' },
        'android-availability': { question: 'Está disponível para Android?', answer: 'Sim, para Android 7.0+ (API 24) via APK direto.' },
        'focus-timer': { question: 'Como funciona o cronômetro?', answer: 'Escolha Padrão, Pomodoro ou Personalizado (15m–60m+). No Placement Focus, mover o celular pausa a sessão.' },
        'my-forest': { question: 'Como funciona Minha Floresta?', answer: 'Sessões concluídas geram XP e fazem sua árvore evoluir em 5 estágios (12 espécies, 22 conquistas).' },
        'is-foxus-free': { question: 'O FoXus é gratuito?', answer: 'Sim, gratuito para baixar no Android.' },
      },
    },
    footer: { tagline: 'Foque. Estude. Cresça.', home: 'Início', features: 'Recursos', download: 'Baixar', contact: 'Contato', privacy: 'Privacidade', terms: 'Termos', officialLabel: 'Site Oficial Android', copyright: '© 2026 FoXus. Todos os direitos reservados.' },
    legal: {
      placeholderLabel: 'Modelo Configurável', close: 'Fechar',
      contact: { title: 'Contato FoXus', notice: 'Modelo editável — adicione seu e-mail oficial.', s1h: 'Suporte', s1b: 'Detalhes de contato pendentes.', s2h: 'Versões', s2b: 'As atualizações oficiais do APK são publicadas aqui.' },
      privacy: { title: 'Política de Privacidade', notice: 'Modelo editável — substitua pelo texto final.', s1h: 'Rascunho', s1b: 'Descrever sincronização, sensores e Ekuu.', s2h: 'Site', s2b: 'Sem rastreadores de anúncios de terceiros.' },
      terms: { title: 'Termos de Uso', notice: 'Modelo editável — substitua pelos termos finais.', s1h: 'Rascunho', s1b: 'Termos finais em configuração.', s2h: 'Distribuição APK', s2b: 'Baixe apenas por este site oficial.' },
    },
  },
};
