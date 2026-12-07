import React, { useEffect, useRef, useState } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { BRAND, SHOWCASE_SCREENS } from '../config/foxusContent';
import { AndroidPhoneFrame } from './AndroidPhoneFrame';

export const ShowcaseSection: React.FC = () => {
  const [activeIndex, setActiveIndex] = useState<number>(0);
  const tabListRef = useRef<HTMLDivElement>(null);
  const tabButtonRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const touchStartX = useRef<number | null>(null);

  const activeScreen = SHOWCASE_SCREENS[activeIndex];
  const prevScreen =
    SHOWCASE_SCREENS[(activeIndex - 1 + SHOWCASE_SCREENS.length) % SHOWCASE_SCREENS.length];
  const nextScreen = SHOWCASE_SCREENS[(activeIndex + 1) % SHOWCASE_SCREENS.length];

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
    if (!container || !activeButton) return;

    const targetLeft =
      activeButton.offsetLeft - container.clientWidth / 2 + activeButton.clientWidth / 2;
    container.scrollTo({
      left: Math.max(0, targetLeft),
      behavior: 'smooth',
    });
  }, [activeIndex]);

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
      className="relative py-20 sm:py-24 border-t border-white/6 bg-[#0B1510]/55"
    >
      <div className="mx-auto max-w-[1200px] px-5 sm:px-8">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div className="max-w-2xl space-y-3">
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#8DEB75]">
              Application Interface
            </p>
            <h2 className="font-display text-[clamp(1.75rem,3vw,2.5rem)] font-bold tracking-tight text-[#F5F7F4]">
              Meet Your New Focus Companion.
            </h2>
            <p className="text-sm sm:text-base text-[#A5AEA8] leading-relaxed">
              Explore every screen inside FoXus. Dark emerald clarity, calm focus controls,
              and a growing forest built around your daily study routine.
            </p>
          </div>

          {/* Prev / Next Carousel Controls */}
          <div className="flex items-center gap-2 shrink-0">
            <span className="text-xs text-[#A5AEA8] mr-2 tabular-nums">
              {String(activeIndex + 1).padStart(2, '0')} /{' '}
              {String(SHOWCASE_SCREENS.length).padStart(2, '0')}
            </span>
            <button
              type="button"
              onClick={handlePrev}
              aria-label="Previous screen"
              className="inline-flex items-center justify-center w-11 h-11 rounded-xl border border-white/12 bg-[#07100C] text-[#F5F7F4] hover:border-[#8DEB75]/45 hover:text-[#8DEB75] transition-colors touch-manipulation cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#8DEB75]"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>
            <button
              type="button"
              onClick={handleNext}
              aria-label="Next screen"
              className="inline-flex items-center justify-center w-11 h-11 rounded-xl border border-white/12 bg-[#07100C] text-[#F5F7F4] hover:border-[#8DEB75]/45 hover:text-[#8DEB75] transition-colors touch-manipulation cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#8DEB75]"
            >
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Screen Selector Bar */}
        <div
          ref={tabListRef}
          role="tablist"
          aria-label="FoXus app screens"
          className="relative z-20 mt-8 flex items-center gap-2 overflow-x-auto no-scrollbar pb-2 touch-pan-x"
        >
          {SHOWCASE_SCREENS.map((screen, index) => {
            const isActive = index === activeIndex;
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
                className={`px-4 py-2.5 rounded-xl text-xs sm:text-sm font-medium whitespace-nowrap shrink-0 transition-colors min-h-[44px] border touch-manipulation cursor-pointer select-none focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#8DEB75] ${
                  isActive
                    ? 'bg-[#8DEB75] text-[#07100C] border-[#8DEB75] font-semibold'
                    : 'bg-[#07100C]/80 text-[#A5AEA8] border-white/10 hover:text-[#F5F7F4] hover:border-white/20'
                }`}
              >
                {screen.title}
              </button>
            );
          })}
        </div>

        {/* Interactive Showcase Stage */}
        <div className="mt-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          {/* Active Screen Editorial Description */}
          <div className="lg:col-span-4 order-2 lg:order-1 space-y-5">
            <div className="glass-panel rounded-2xl p-6 sm:p-7 space-y-4">
              <p className="text-xs font-medium text-[#8DEB75] tabular-nums">
                Screen {String(activeIndex + 1).padStart(2, '0')} ·{' '}
                {activeScreen.screenshotUrl ? 'App Screenshot' : 'Interactive UI Preview'}
              </p>
              <h3 className="font-display text-2xl font-bold text-[#F5F7F4]">
                {activeScreen.title}
              </h3>
              <p className="text-sm sm:text-base text-[#A5AEA8] leading-relaxed">
                {activeScreen.description}
              </p>
            </div>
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
                aria-label={`View ${prevScreen.title}`}
                className="hidden xl:block opacity-35 hover:opacity-55 scale-[0.82] transition-opacity duration-200 cursor-pointer shrink-0 focus-visible:outline-none"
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
                  className="pointer-events-none absolute -inset-6 rounded-full bg-[radial-gradient(circle,rgba(141,235,117,0.16)_0%,transparent_70%)] blur-xl"
                />
                <img
                  src={BRAND.iconPath}
                  alt=""
                  aria-hidden="true"
                  className="pointer-events-none select-none absolute w-[360px] sm:w-[430px] h-[360px] sm:h-[430px] max-w-none object-contain opacity-[0.14] mix-blend-screen [mask-image:radial-gradient(closest-side,black_50%,transparent_100%)]"
                  loading="lazy"
                  referrerPolicy="no-referrer"
                />
                <AndroidPhoneFrame
                  key={activeScreen.id}
                  screen={activeScreen}
                  priorityImage
                  className="relative z-10"
                />
              </div>

              {/* Next Peek Frame (Desktop) */}
              <button
                type="button"
                onClick={handleNext}
                aria-label={`View ${nextScreen.title}`}
                className="hidden xl:block opacity-35 hover:opacity-55 scale-[0.82] transition-opacity duration-200 cursor-pointer shrink-0 focus-visible:outline-none"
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
                aria-label="Previous screen"
                className="inline-flex items-center justify-center gap-1.5 px-4 min-h-[44px] rounded-xl border border-white/15 bg-[#07100C] text-xs font-medium text-[#F5F7F4] active:bg-[#0D2116] touch-manipulation cursor-pointer"
              >
                <ChevronLeft className="w-4 h-4 text-[#8DEB75]" />
                <span>Prev</span>
              </button>

              <span className="text-xs font-medium text-[#D7E2DA] px-2 tabular-nums">
                {String(activeIndex + 1).padStart(2, '0')} /{' '}
                {String(SHOWCASE_SCREENS.length).padStart(2, '0')}
              </span>

              <button
                type="button"
                onClick={handleNext}
                aria-label="Next screen"
                className="inline-flex items-center justify-center gap-1.5 px-4 min-h-[44px] rounded-xl border border-white/15 bg-[#07100C] text-xs font-medium text-[#F5F7F4] active:bg-[#0D2116] touch-manipulation cursor-pointer"
              >
                <span>Next</span>
                <ChevronRight className="w-4 h-4 text-[#8DEB75]" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
