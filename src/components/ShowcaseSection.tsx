import React, { useEffect, useRef, useState } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { BRAND, SHOWCASE_SCREENS } from '../config/foxusContent';
import { useLanguage } from '../i18n/LanguageContext';
import { AndroidPhoneFrame } from './AndroidPhoneFrame';

export const ShowcaseSection: React.FC = () => {
  const { t, languageMeta } = useLanguage();
  const [activeIndex, setActiveIndex] = useState<number>(0);
  const tabListRef = useRef<HTMLDivElement>(null);
  const tabButtonRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const touchStartX = useRef<number | null>(null);

  const activeScreen = SHOWCASE_SCREENS[activeIndex];
  const prevScreen =
    SHOWCASE_SCREENS[(activeIndex - 1 + SHOWCASE_SCREENS.length) % SHOWCASE_SCREENS.length];
  const nextScreen = SHOWCASE_SCREENS[(activeIndex + 1) % SHOWCASE_SCREENS.length];

  const activeText = t.showcase.screens[activeScreen.id] ?? activeScreen;
  const prevText = t.showcase.screens[prevScreen.id] ?? prevScreen;
  const nextText = t.showcase.screens[nextScreen.id] ?? nextScreen;

  // Preload all showcase screenshots after mount so mobile tab/swipe transitions paint instantaneously
  useEffect(() => {
    SHOWCASE_SCREENS.forEach((screen) => {
      if (screen.screenshotUrl) {
        const preload = new Image();
        preload.src = screen.screenshotUrl;
      }
    });
  }, []);

  // Keep the active tab smoothly centered inside the horizontal tab bar on mobile
  useEffect(() => {
    const container = tabListRef.current;
    const activeButton = tabButtonRefs.current[activeIndex];
    if (!container || !activeButton || languageMeta.dir === 'rtl') return;

    const targetLeft =
      activeButton.offsetLeft - container.clientWidth / 2 + activeButton.clientWidth / 2;
    container.scrollTo({
      left: Math.max(0, targetLeft),
      behavior: 'smooth',
    });
  }, [activeIndex, languageMeta.dir]);

  const handlePrev = () => {
    setActiveIndex((prev) => (prev - 1 + SHOWCASE_SCREENS.length) % SHOWCASE_SCREENS.length);
  };

  const handleNext = () => {
    setActiveIndex((prev) => (prev + 1) % SHOWCASE_SCREENS.length);
  };

  const handleStageTouchStart = (e: React.TouchEvent) => {
    touchStartX.current = e.touches[0]?.clientX ?? null;
  };

  const handleStageTouchEnd = (e: React.TouchEvent) => {
    if (touchStartX.current === null) return;
    const endX = e.changedTouches[0]?.clientX ?? touchStartX.current;
    const delta = endX - touchStartX.current;
    touchStartX.current = null;
    if (Math.abs(delta) < 40) return;
    if (delta < 0) {
      handleNext();
    } else {
      handlePrev();
    }
  };

  return (
    <section
      id="showcase"
      className="relative py-20 sm:py-24 border-t border-white/8 bg-[#0B1510]/55"
    >
      <div className="mx-auto max-w-[1200px] px-5 sm:px-8">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
          className="flex flex-col md:flex-row md:items-end justify-between gap-6"
        >
          <div className="max-w-2xl space-y-3">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-metallic-green">
              {t.showcase.kicker}
            </p>
            <h2 className="font-display text-[clamp(1.75rem,3vw,2.55rem)] font-bold tracking-tight text-metallic-silver pb-0.5">
              {t.showcase.title}
            </h2>
            <p className="text-sm sm:text-base text-[#A5AEA8] leading-relaxed">
              {t.showcase.description}
            </p>
          </div>

          {/* Prev / Next Carousel Controls */}
          <div className="flex items-center gap-2 shrink-0">
            <span className="text-xs font-medium text-metallic-green me-2 tabular-nums">
              {String(activeIndex + 1).padStart(2, '0')} /{' '}
              {String(SHOWCASE_SCREENS.length).padStart(2, '0')}
            </span>
            <button
              type="button"
              onClick={handlePrev}
              aria-label={t.showcase.prev}
              className="glass-panel inline-flex items-center justify-center w-11 h-11 rounded-xl border border-white/12 text-[#F5F7F4] hover:border-[#8DEB75]/45 hover:text-[#8DEB75] transition-colors touch-manipulation cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#8DEB75]"
            >
              <ChevronLeft className="w-5 h-5 rtl:rotate-180" />
            </button>
            <button
              type="button"
              onClick={handleNext}
              aria-label={t.showcase.next}
              className="glass-panel inline-flex items-center justify-center w-11 h-11 rounded-xl border border-white/12 text-[#F5F7F4] hover:border-[#8DEB75]/45 hover:text-[#8DEB75] transition-colors touch-manipulation cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#8DEB75]"
            >
              <ChevronRight className="w-5 h-5 rtl:rotate-180" />
            </button>
          </div>
        </motion.div>

        {/* Screen Selector Bar */}
        <div
          ref={tabListRef}
          role="tablist"
          aria-label="FoXus app screens"
          className="relative z-20 mt-8 flex items-center gap-2 overflow-x-auto no-scrollbar pb-2 touch-pan-x"
        >
          {SHOWCASE_SCREENS.map((screen, index) => {
            const isActive = index === activeIndex;
            const localizedTab = t.showcase.screens[screen.id] ?? screen;
            return (
              <button
                key={screen.id}
                ref={(el) => {
                  tabButtonRefs.current[index] = el;
                }}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => setActiveIndex(index)}
                className={`px-4 py-2.5 rounded-xl text-xs sm:text-sm font-medium whitespace-nowrap shrink-0 transition-all min-h-[44px] border touch-manipulation cursor-pointer select-none focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#8DEB75] ${
                  isActive
                    ? 'btn-metallic-green text-[#07100C] border-transparent font-semibold'
                    : 'bg-[#07100C]/80 text-[#A5AEA8] border-white/10 hover:text-[#F5F7F4] hover:border-[#8DEB75]/30'
                }`}
              >
                {localizedTab.title}
              </button>
            );
          })}
        </div>

        {/* Interactive Showcase Stage */}
        <div className="mt-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          {/* Active Screen Editorial Description */}
          <div className="lg:col-span-4 order-2 lg:order-1 space-y-5">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeScreen.id}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
                className="glass-panel rounded-2xl p-6 sm:p-7 space-y-4"
              >
                <p className="text-xs font-semibold text-metallic-green tabular-nums">
                  {t.showcase.screenLabel} {String(activeIndex + 1).padStart(2, '0')} ·{' '}
                  {activeScreen.screenshotUrl ? t.showcase.appScreenshot : t.showcase.uiPreview}
                </p>
                <h3 className="font-display text-2xl font-bold text-metallic-silver">
                  {activeText.title}
                </h3>
                <p className="text-sm sm:text-base text-[#A5AEA8] leading-relaxed">
                  {activeText.description}
                </p>
              </motion.div>
            </AnimatePresence>
          </div>

          {/* 3-Frame Horizontal Stage on Desktop, Swipeable Single Frame + Mobile Controls */}
          <div className="lg:col-span-8 order-1 lg:order-2 flex flex-col items-center">
            <div
              className="relative w-full flex items-center justify-center gap-6 overflow-hidden py-2 touch-pan-y"
              onTouchStart={handleStageTouchStart}
              onTouchEnd={handleStageTouchEnd}
            >
              {/* Previous Peek Frame (Desktop) */}
              <button
                type="button"
                onClick={handlePrev}
                aria-label={`${t.showcase.prev}: ${prevText.title}`}
                className="hidden xl:block opacity-35 hover:opacity-60 scale-[0.82] transition-all duration-200 cursor-pointer shrink-0 focus-visible:outline-none"
              >
                <AndroidPhoneFrame
                  key={`prev-${prevScreen.id}`}
                  screen={prevScreen}
                  className="pointer-events-none"
                />
              </button>

              {/* Primary Active Phone Frame */}
              <div className="relative shrink-0 flex items-center justify-center">
                <div
                  aria-hidden="true"
                  className="animate-emerald-breathe pointer-events-none absolute -inset-6 rounded-full bg-[radial-gradient(circle,rgba(141,235,117,0.18)_0%,transparent_70%)] blur-xl"
                />
                <img
                  src={BRAND.iconPath}
                  alt=""
                  aria-hidden="true"
                  className="pointer-events-none select-none absolute w-[360px] sm:w-[430px] h-[360px] sm:h-[430px] max-w-none object-contain opacity-[0.14] mix-blend-screen [mask-image:radial-gradient(closest-side,black_50%,transparent_100%)]"
                  loading="lazy"
                  referrerPolicy="no-referrer"
                />
                <div className="relative z-10">
                  <AnimatePresence mode="wait">
                    <motion.div
                      key={activeScreen.id}
                      initial={{ opacity: 0, scale: 0.96, y: 8 }}
                      animate={{ opacity: 1, scale: 1, y: 0 }}
                      exit={{ opacity: 0, scale: 0.96, y: -8 }}
                      transition={{ duration: 0.26, ease: [0.22, 1, 0.36, 1] }}
                    >
                      <AndroidPhoneFrame screen={activeScreen} priorityImage />
                    </motion.div>
                  </AnimatePresence>
                </div>
              </div>

              {/* Next Peek Frame (Desktop) */}
              <button
                type="button"
                onClick={handleNext}
                aria-label={`${t.showcase.next}: ${nextText.title}`}
                className="hidden xl:block opacity-35 hover:opacity-60 scale-[0.82] transition-all duration-200 cursor-pointer shrink-0 focus-visible:outline-none"
              >
                <AndroidPhoneFrame
                  key={`next-${nextScreen.id}`}
                  screen={nextScreen}
                  className="pointer-events-none"
                />
              </button>
            </div>

            {/* Mobile Thumb Controls Directly Below Screenshot */}
            <div className="relative z-20 mt-5 flex lg:hidden items-center justify-center gap-3">
              <button
                type="button"
                onClick={handlePrev}
                aria-label={t.showcase.prev}
                className="glass-panel inline-flex items-center justify-center gap-1.5 px-4 min-h-[44px] rounded-xl border border-white/15 text-xs font-medium text-[#F5F7F4] active:bg-[#0D2116] touch-manipulation cursor-pointer"
              >
                <ChevronLeft className="w-4 h-4 text-[#8DEB75] rtl:rotate-180" />
                <span>{t.showcase.prev}</span>
              </button>

              <span className="text-xs font-semibold text-metallic-green px-2 tabular-nums">
                {String(activeIndex + 1).padStart(2, '0')} /{' '}
                {String(SHOWCASE_SCREENS.length).padStart(2, '0')}
              </span>

              <button
                type="button"
                onClick={handleNext}
                aria-label={t.showcase.next}
                className="glass-panel inline-flex items-center justify-center gap-1.5 px-4 min-h-[44px] rounded-xl border border-white/15 text-xs font-medium text-[#F5F7F4] active:bg-[#0D2116] touch-manipulation cursor-pointer"
              >
                <span>{t.showcase.next}</span>
                <ChevronRight className="w-4 h-4 text-[#8DEB75] rtl:rotate-180" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
