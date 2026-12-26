import React from 'react';
import { motion } from 'motion/react';
import { BRAND } from '../config/foxusContent';
import { useLanguage } from '../i18n/LanguageContext';

export const BrandStorySection: React.FC = () => {
  const { t } = useLanguage();

  return (
    <section className="py-20 sm:py-24 border-t border-white/8">
      <div className="mx-auto max-w-[1200px] px-5 sm:px-8">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.22 }}
          transition={{ duration: 0.62, ease: [0.22, 1, 0.36, 1] }}
          className="glass-panel rounded-3xl p-8 sm:p-12 lg:p-14 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center relative overflow-hidden"
        >
          {/* Ambient radial glow inside card */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -top-24 -left-24 h-80 w-80 rounded-full bg-[radial-gradient(circle,rgba(141,235,117,0.1)_0%,transparent_70%)] blur-2xl"
          />

          {/* Left Visual Motif */}
          <div className="lg:col-span-5 flex items-center justify-center">
            <div className="animate-gentle-float relative flex items-center justify-center w-56 h-56 sm:w-64 sm:h-64 rounded-full border border-[#8DEB75]/20 bg-[radial-gradient(circle,rgba(6,45,25,0.72)_0%,rgba(7,16,12,0.94)_72%)] shadow-[0_0_60px_-15px_rgba(141,235,117,0.28)]">
              <div
                aria-hidden="true"
                className="absolute inset-4 rounded-full border border-[#8DEB75]/14"
              />
              <div
                aria-hidden="true"
                className="absolute inset-9 rounded-full border border-[#A6FF62]/14"
              />
              <img
                src={BRAND.iconPath}
                alt="FoXus infinity-leaf emblem"
                className="pointer-events-none select-none relative w-52 h-52 sm:w-56 sm:h-56 object-contain opacity-80 mix-blend-screen [mask-image:radial-gradient(closest-side,black_65%,transparent_100%)]"
                loading="lazy"
                referrerPolicy="no-referrer"
              />
            </div>
          </div>

          {/* Right Brand Story Copy */}
          <div className="lg:col-span-7 space-y-5 relative">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-metallic-green">
              {t.brandStory.kicker}
            </p>
            <h2 className="font-display text-[clamp(1.75rem,3.2vw,2.65rem)] font-bold tracking-tight text-metallic-silver pb-0.5">
              {t.brandStory.title}
            </h2>
            <p className="text-base sm:text-lg text-[#A5AEA8] leading-relaxed max-w-[54ch]">
              {t.brandStory.description}
            </p>
            <div className="pt-2 flex flex-wrap items-center gap-3 text-xs sm:text-sm font-semibold text-metallic-green">
              <span>{t.brandStory.words[0]}</span>
              <span aria-hidden="true" className="text-white/40">·</span>
              <span>{t.brandStory.words[1]}</span>
              <span aria-hidden="true" className="text-white/40">·</span>
              <span>{t.brandStory.words[2]}</span>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};
