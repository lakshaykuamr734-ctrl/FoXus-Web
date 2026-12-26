import React, { useRef, useState } from 'react';
import { ArrowDownRight, ArrowRight } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { BRAND, HERO_SCREEN_IDS, SHOWCASE_SCREENS } from '../config/foxusContent';
import { useRelease } from '../context/ReleaseContext';
import { useLanguage } from '../i18n/LanguageContext';
import { AndroidPhoneFrame } from './AndroidPhoneFrame';

export const HeroSection: React.FC = () => {
  const { t } = useLanguage();
  const { metadata } = useRelease();
  const [heroScreenIndex, setHeroScreenIndex] = useState<number>(0);
  const touchStartX = useRef<number | null>(null);
  const heroTabs = HERO_SCREEN_IDS.map(
    (id) => SHOWCASE_SCREENS.find((screen) => screen.id === id)
  ).filter((item): item is (typeof SHOWCASE_SCREENS)[number] => Boolean(item));
  const activeHeroScreen = heroTabs[heroScreenIndex] ?? SHOWCASE_SCREENS[0];

  const handleTouchStart = (e: React.TouchEvent) => {
    touchStartX.current = e.touches[0]?.clientX ?? null;
  };

  const handleTouchEnd = (e: React.TouchEvent) => {
    if (touchStartX.current === null) return;
    const endX = e.changedTouches[0]?.clientX ?? touchStartX.current;
    const delta = endX - touchStartX.current;
    touchStartX.current = null;
    if (Math.abs(delta) < 40) return;
    if (delta < 0) {
      setHeroScreenIndex((prev) => (prev + 1) % heroTabs.length);
    } else {
      setHeroScreenIndex((prev) => (prev - 1 + heroTabs.length) % heroTabs.length);
    }
  };

  return (
    <section
      id="home"
      className="relative overflow-hidden pt-12 pb-20 sm:pt-16 sm:pb-24 lg:pt-20 lg:pb-28"
    >
      {/* Subtle Top Atmospheric Gradient */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-[600px] bg-[radial-gradient(ellipse_75%_55%_at_68%_18%,rgba(141,235,117,0.14),rgba(6,45,25,0.24)_45%,transparent_75%)]"
      />

      <div className="relative mx-auto max-w-[1200px] px-5 sm:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-10 items-center">
          {/* Left Column — Editorial Value Proposition */}
          <div className="lg:col-span-7 space-y-6">
            <motion.p
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
              className="text-xs font-semibold uppercase tracking-[0.22em] text-metallic-green-shimmer"
            >
              {t.hero.kicker}
            </motion.p>

            <motion.h1
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.62, delay: 0.06, ease: [0.22, 1, 0.36, 1] }}
              className="relative font-display text-[clamp(2.35rem,4.6vw,4.05rem)] font-extrabold leading-[1.06] tracking-tight text-metallic-silver-shimmer pb-1"
            >
              {t.hero.headline}
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.14, ease: [0.22, 1, 0.36, 1] }}
              className="relative font-display text-lg sm:text-xl font-semibold text-metallic-green leading-snug max-w-xl"
            >
              {t.hero.subheadline}
            </motion.p>

            <motion.p
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
              className="relative text-base text-[#A5AEA8] leading-relaxed max-w-[56ch]"
            >
              {t.hero.description}
            </motion.p>

            {/* Primary & Secondary CTAs */}
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.26, ease: [0.22, 1, 0.36, 1] }}
              className="flex flex-wrap items-center gap-3.5 pt-2"
            >
              <a
                href="#download"
                className="inline-flex items-center justify-center gap-2 rounded-xl btn-metallic-green px-6 py-3.5 text-sm font-semibold text-[#07100C] min-h-[46px] whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#A6FF62] focus-visible:ring-offset-2 focus-visible:ring-offset-[#07100C]"
              >
                <span>{t.hero.primaryCta}</span>
                <ArrowDownRight className="w-4 h-4" />
              </a>

              <a
                href="#features"
                className="glass-panel inline-flex items-center justify-center gap-2 rounded-xl border border-white/15 px-6 py-3.5 text-sm font-medium text-[#F5F7F4] hover:border-[#8DEB75]/45 hover:bg-[#0D1E15]/90 transition-all duration-200 min-h-[46px] whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#8DEB75]"
              >
                <span>{t.hero.secondaryCta}</span>
                <ArrowRight className="w-4 h-4 text-[#8DEB75] rtl:rotate-180" />
              </a>
            </motion.div>

            {/* Clean Unboxed Metadata */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.55, delay: 0.34 }}
              className="pt-3 flex flex-wrap items-center gap-x-3 gap-y-1 text-xs sm:text-sm text-[#A5AEA8]"
            >
              <span>{t.hero.androidApk}</span>
              {metadata.appVersion && (
                <>
                  <span aria-hidden="true" className="text-[#8DEB75]/60">·</span>
                  <span className="tabular-nums text-metallic-green font-medium">
                    v{metadata.appVersion}
                  </span>
                </>
              )}
              {metadata.fileSize && (
                <>
                  <span aria-hidden="true" className="text-[#8DEB75]/60">·</span>
                  <span className="tabular-nums">{metadata.fileSize}</span>
                </>
              )}
              <span aria-hidden="true" className="text-[#8DEB75]/60">·</span>
              <span>{t.hero.freeToDownload}</span>
            </motion.div>
          </div>

          {/* Right Column — Flagship Android Phone Frame with Subtle Animated Emerald Glow */}
          <motion.div
            initial={{ opacity: 0, y: 24, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ duration: 0.72, delay: 0.14, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-5 flex flex-col items-center"
          >
            <div
              className="relative flex flex-col items-center touch-pan-y"
              onTouchStart={handleTouchStart}
              onTouchEnd={handleTouchEnd}
            >
              {/* Subtle Animated Ambient Emerald Lighting Behind Phone */}
              <div
                aria-hidden="true"
                className="animate-emerald-breathe pointer-events-none absolute -inset-8 rounded-full bg-[radial-gradient(circle,rgba(141,235,117,0.24)_0%,rgba(6,45,25,0.3)_48%,transparent_72%)] blur-2xl"
              />
              {/* Low-Opacity Extracted Infinity-Leaf Overlay Behind Hero Screenshot */}
              <img
                src={BRAND.iconPath}
                alt=""
                aria-hidden="true"
                className="pointer-events-none select-none absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[380px] sm:w-[450px] h-[380px] sm:h-[450px] max-w-none object-contain opacity-[0.16] mix-blend-screen [mask-image:radial-gradient(closest-side,black_50%,transparent_100%)]"
                referrerPolicy="no-referrer"
              />

              <div className="relative z-10">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={activeHeroScreen.id}
                    initial={{ opacity: 0, scale: 0.97, y: 8 }}
                    animate={{ opacity: 1, scale: 1, y: 0 }}
                    exit={{ opacity: 0, scale: 0.97, y: -8 }}
                    transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
                  >
                    <AndroidPhoneFrame screen={activeHeroScreen} priorityImage />
                  </motion.div>
                </AnimatePresence>
              </div>

              {/* Subtle Segmented Screen Switcher below Hero Frame */}
              <div
                role="tablist"
                aria-label="Hero preview screens"
                className="relative z-20 mt-5 inline-flex items-center gap-1 rounded-xl border border-white/12 bg-[#0B1510]/95 p-1 backdrop-blur-md shadow-[0_12px_28px_rgba(0,0,0,0.45)]"
              >
                {heroTabs.map((tab, idx) => {
                  const selected = idx === heroScreenIndex;
                  const localizedTab = t.showcase.screens[tab.id];
                  return (
                    <button
                      key={tab.id}
                      type="button"
                      role="tab"
                      aria-selected={selected}
                      onClick={() => setHeroScreenIndex(idx)}
                      className={`px-4 py-2 text-xs font-medium rounded-lg transition-all whitespace-nowrap shrink-0 min-h-[44px] sm:min-h-[36px] touch-manipulation cursor-pointer select-none ${
                        selected
                          ? 'btn-metallic-green text-[#07100C] font-semibold'
                          : 'text-[#A5AEA8] hover:text-[#F5F7F4]'
                      }`}
                    >
                      {localizedTab?.shortLabel ?? tab.shortLabel}
                    </button>
                  );
                })}
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};
