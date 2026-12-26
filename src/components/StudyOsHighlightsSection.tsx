import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import {
  BRAND,
  EXAM_TRACK_VARIANTS,
  FOREST_MODE_VARIANTS,
} from '../config/foxusContent';
import { useLanguage } from '../i18n/LanguageContext';
import { AndroidPhoneFrame } from './AndroidPhoneFrame';

export const StudyOsHighlightsSection: React.FC = () => {
  const { t } = useLanguage();
  const [forestIdx, setForestIdx] = useState(0);
  const [examIdx, setExamIdx] = useState(0);

  const activeForest = FOREST_MODE_VARIANTS[forestIdx] ?? FOREST_MODE_VARIANTS[0];
  const activeExam = EXAM_TRACK_VARIANTS[examIdx] ?? EXAM_TRACK_VARIANTS[0];

  const localizedForest = t.highlights?.forestVariants[activeForest.id] ?? activeForest;
  const localizedExam = t.highlights?.examVariants[activeExam.id] ?? activeExam;

  useEffect(() => {
    [...FOREST_MODE_VARIANTS, ...EXAM_TRACK_VARIANTS].forEach((variant) => {
      const img = new Image();
      img.src = variant.screenshotUrl;
    });
  }, []);

  return (
    <section
      id="study-os"
      className="relative py-20 sm:py-24 border-t border-white/8"
    >
      <div className="mx-auto max-w-[1200px] px-5 sm:px-8 space-y-12">
        {/* Section Heading */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
          className="max-w-2xl space-y-3"
        >
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-metallic-green">
            {t.highlights.kicker}
          </p>
          <h2 className="font-display text-[clamp(1.75rem,3vw,2.55rem)] font-bold tracking-tight text-metallic-silver pb-0.5">
            {t.highlights.title}
          </h2>
          <p className="text-sm sm:text-base text-[#A5AEA8] leading-relaxed">
            {t.highlights.description}
          </p>
        </motion.div>

        {/* Two Side-by-Side Interactive Showcases */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 lg:gap-8">
          {/* Card 1: Live Day, Night & Winter Forest Sanctuary */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.16 }}
            transition={{ duration: 0.58, ease: [0.22, 1, 0.36, 1] }}
            className="glass-panel rounded-3xl p-6 sm:p-8 flex flex-col justify-between gap-7 relative overflow-hidden"
          >
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -top-20 -right-20 h-72 w-72 rounded-full bg-[radial-gradient(circle,rgba(141,235,117,0.16)_0%,transparent_70%)] blur-2xl"
            />

            <div className="relative space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <p className="text-xs font-semibold uppercase tracking-[0.18em] text-metallic-green">
                  {t.highlights.forestKicker}
                </p>
                <div
                  role="tablist"
                  aria-label="Forest atmosphere modes"
                  className="inline-flex items-center gap-1 rounded-xl border border-white/12 bg-[#07100C]/90 p-1"
                >
                  {FOREST_MODE_VARIANTS.map((variant, idx) => {
                    const selected = idx === forestIdx;
                    const label =
                      t.highlights.forestVariants[variant.id]?.label ?? variant.label;
                    return (
                      <button
                        key={variant.id}
                        type="button"
                        role="tab"
                        aria-selected={selected}
                        onClick={() => setForestIdx(idx)}
                        className={`px-3 py-1.5 text-[11px] sm:text-xs font-medium rounded-lg transition-all whitespace-nowrap cursor-pointer min-h-[34px] touch-manipulation ${
                          selected
                            ? 'btn-metallic-green text-[#07100C] font-semibold'
                            : 'text-[#A5AEA8] hover:text-[#F5F7F4]'
                        }`}
                      >
                        {label}
                      </button>
                    );
                  })}
                </div>
              </div>

              <AnimatePresence mode="wait">
                <motion.div
                  key={activeForest.id}
                  initial={{ opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -6 }}
                  transition={{ duration: 0.22 }}
                  className="space-y-1.5"
                >
                  <h3 className="font-display text-xl sm:text-2xl font-bold text-metallic-silver">
                    {localizedForest.title}
                  </h3>
                  <p className="text-sm text-[#A5AEA8] leading-relaxed">
                    {localizedForest.description}
                  </p>
                </motion.div>
              </AnimatePresence>
            </div>

            <div className="relative flex justify-center pt-1">
              <img
                src={BRAND.iconPath}
                alt=""
                aria-hidden="true"
                className="pointer-events-none select-none absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[320px] h-[320px] object-contain opacity-[0.12] mix-blend-screen [mask-image:radial-gradient(closest-side,black_48%,transparent_100%)]"
                loading="lazy"
                referrerPolicy="no-referrer"
              />
              <AnimatePresence mode="wait">
                <motion.div
                  key={activeForest.id}
                  initial={{ opacity: 0, scale: 0.96, y: 8 }}
                  animate={{ opacity: 1, scale: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.96, y: -8 }}
                  transition={{ duration: 0.26, ease: [0.22, 1, 0.36, 1] }}
                  className="relative z-10"
                >
                  <AndroidPhoneFrame
                    screen={{
                      id: activeForest.id,
                      title: localizedForest.title,
                      screenshotUrl: activeForest.screenshotUrl,
                    }}
                    className="!w-[238px] sm:!w-[258px]"
                  />
                </motion.div>
              </AnimatePresence>
            </div>
          </motion.div>

          {/* Card 2: Personalized Exam Tracks (CBSE, JEE, NEET, CUET) */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.16 }}
            transition={{ duration: 0.58, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
            className="glass-panel rounded-3xl p-6 sm:p-8 flex flex-col justify-between gap-7 relative overflow-hidden"
          >
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -bottom-20 -left-20 h-72 w-72 rounded-full bg-[radial-gradient(circle,rgba(141,235,117,0.14)_0%,transparent_70%)] blur-2xl"
            />

            <div className="relative space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <p className="text-xs font-semibold uppercase tracking-[0.18em] text-metallic-green">
                  {t.highlights.examKicker}
                </p>
                <div
                  role="tablist"
                  aria-label="Exam preparation tracks"
                  className="inline-flex flex-wrap items-center gap-1 rounded-xl border border-white/12 bg-[#07100C]/90 p-1"
                >
                  {EXAM_TRACK_VARIANTS.map((variant, idx) => {
                    const selected = idx === examIdx;
                    const label =
                      t.highlights.examVariants[variant.id]?.label ?? variant.label;
                    return (
                      <button
                        key={variant.id}
                        type="button"
                        role="tab"
                        aria-selected={selected}
                        onClick={() => setExamIdx(idx)}
                        className={`px-3 py-1.5 text-[11px] sm:text-xs font-medium rounded-lg transition-all whitespace-nowrap cursor-pointer min-h-[34px] touch-manipulation ${
                          selected
                            ? 'btn-metallic-green text-[#07100C] font-semibold'
                            : 'text-[#A5AEA8] hover:text-[#F5F7F4]'
                        }`}
                      >
                        {label}
                      </button>
                    );
                  })}
                </div>
              </div>

              <AnimatePresence mode="wait">
                <motion.div
                  key={activeExam.id}
                  initial={{ opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -6 }}
                  transition={{ duration: 0.22 }}
                  className="space-y-1.5"
                >
                  <h3 className="font-display text-xl sm:text-2xl font-bold text-metallic-silver">
                    {localizedExam.title}
                  </h3>
                  <p className="text-sm text-[#A5AEA8] leading-relaxed">
                    {localizedExam.description}
                  </p>
                </motion.div>
              </AnimatePresence>
            </div>

            <div className="relative flex justify-center pt-1">
              <img
                src={BRAND.iconPath}
                alt=""
                aria-hidden="true"
                className="pointer-events-none select-none absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[320px] h-[320px] object-contain opacity-[0.12] mix-blend-screen [mask-image:radial-gradient(closest-side,black_48%,transparent_100%)]"
                loading="lazy"
                referrerPolicy="no-referrer"
              />
              <AnimatePresence mode="wait">
                <motion.div
                  key={activeExam.id}
                  initial={{ opacity: 0, scale: 0.96, y: 8 }}
                  animate={{ opacity: 1, scale: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.96, y: -8 }}
                  transition={{ duration: 0.26, ease: [0.22, 1, 0.36, 1] }}
                  className="relative z-10"
                >
                  <AndroidPhoneFrame
                    screen={{
                      id: activeExam.id,
                      title: localizedExam.title,
                      screenshotUrl: activeExam.screenshotUrl,
                    }}
                    className="!w-[238px] sm:!w-[258px]"
                  />
                </motion.div>
              </AnimatePresence>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};
