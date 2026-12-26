import React from 'react';
import {
  BarChart3,
  GraduationCap,
  Lock,
  Mic,
  ShieldAlert,
  Smartphone,
  TreePine,
  Users,
} from 'lucide-react';
import { motion } from 'motion/react';
import { APP_FEATURES } from '../config/foxusContent';
import { useLanguage } from '../i18n/LanguageContext';

const FEATURE_ICONS: Record<string, React.ReactNode> = {
  'app-blocker': <ShieldAlert className="w-5 h-5 text-[#8DEB75]" />,
  'ekuu-voice': <Mic className="w-5 h-5 text-[#8DEB75]" />,
  'placement-focus': <Smartphone className="w-5 h-5 text-[#8DEB75]" />,
  'strict-mode': <Lock className="w-5 h-5 text-[#8DEB75]" />,
  'my-forest': <TreePine className="w-5 h-5 text-[#8DEB75]" />,
  'exam-tracks': <GraduationCap className="w-5 h-5 text-[#8DEB75]" />,
  'group-study': <Users className="w-5 h-5 text-[#8DEB75]" />,
  'statistics-insights': <BarChart3 className="w-5 h-5 text-[#8DEB75]" />,
};

export const FeaturesSection: React.FC = () => {
  const { t } = useLanguage();

  return (
    <section id="features" className="py-20 sm:py-24 border-t border-white/8 bg-[#0B1510]/35">
      <div className="mx-auto max-w-[1200px] px-5 sm:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
          className="max-w-2xl space-y-3"
        >
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-metallic-green">
            {t.features.kicker}
          </p>
          <h2 className="font-display text-[clamp(1.75rem,3vw,2.55rem)] font-bold tracking-tight text-metallic-silver pb-0.5">
            {t.features.title}
          </h2>
          <p className="text-sm sm:text-base text-[#A5AEA8] leading-relaxed">
            {t.features.description}
          </p>
        </motion.div>

        {/* Asymmetric Bento Grid */}
        <div className="mt-12 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-6 gap-5">
          {APP_FEATURES.map((feature, idx) => {
            const isWide = feature.emphasis === 'wide';
            const localized = t.features.items[feature.id] ?? feature;
            return (
              <motion.article
                key={feature.id}
                initial={{ opacity: 0, y: 22 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{
                  duration: 0.48,
                  delay: (idx % 3) * 0.07,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className={`glass-panel glass-panel-hover rounded-2xl p-6 sm:p-7 flex flex-col justify-between gap-6 ${
                  isWide ? 'lg:col-span-3' : 'lg:col-span-2'
                }`}
              >
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <div className="inline-flex items-center justify-center w-10 h-10 rounded-xl bg-gradient-to-br from-[#0B3D22]/90 to-[#062314]/90 border border-[#8DEB75]/28 shadow-[inset_0_1px_0_rgba(255,255,255,0.12)]">
                      {FEATURE_ICONS[feature.id]}
                    </div>
                    <span className="text-xs font-semibold text-metallic-green tabular-nums">
                      {String(idx + 1).padStart(2, '0')}
                    </span>
                  </div>

                  <div className="space-y-2">
                    <h3 className="font-display text-lg sm:text-xl font-bold text-metallic-silver">
                      {localized.title}
                    </h3>
                    <p className="text-sm text-[#A5AEA8] leading-relaxed">
                      {localized.description}
                    </p>
                  </div>
                </div>

                {/* Subtle Bespoke Graphic Motif for Wide Cards */}
                {feature.id === 'app-blocker' && (
                  <div className="rounded-xl border border-white/10 bg-[#07100C]/80 px-4 py-3 flex items-center justify-between gap-3 text-xs">
                    <span className="text-[#A5AEA8]">{t.features.motionPillLeft}</span>
                    <span className="font-display font-bold text-metallic-green tabular-nums whitespace-nowrap">
                      24/7 Shield · 26 Channels
                    </span>
                  </div>
                )}

                {feature.id === 'ekuu-voice' && (
                  <div className="rounded-xl border border-white/10 bg-[#07100C]/80 px-4 py-3 flex items-center justify-between gap-3 text-xs">
                    <span className="text-[#A5AEA8]">{t.features.forestPillLeft}</span>
                    <span className="font-semibold text-metallic-green whitespace-nowrap">
                      {t.features.forestPillRight}
                    </span>
                  </div>
                )}
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
};
