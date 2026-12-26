import React from 'react';
import { Focus, Sprout, Target } from 'lucide-react';
import { motion } from 'motion/react';
import { useLanguage } from '../i18n/LanguageContext';

const STEP_ICONS = [
  <Target key="goal" className="w-5 h-5 text-[#8DEB75]" />,
  <Focus key="focus" className="w-5 h-5 text-[#8DEB75]" />,
  <Sprout key="grow" className="w-5 h-5 text-[#8DEB75]" />,
];

export const HowItWorksSection: React.FC = () => {
  const { t } = useLanguage();

  return (
    <section
      id="how-it-works"
      className="py-20 sm:py-24 border-t border-white/8 bg-[#0B1510]/45"
    >
      <div className="mx-auto max-w-[1200px] px-5 sm:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
          className="max-w-2xl space-y-3"
        >
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-metallic-green">
            {t.howItWorks.kicker}
          </p>
          <h2 className="font-display text-[clamp(1.75rem,3vw,2.55rem)] font-bold tracking-tight text-metallic-silver pb-0.5">
            {t.howItWorks.title}
          </h2>
        </motion.div>

        <div className="relative mt-12 grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Desktop Animated Connecting Emerald Hairline */}
          <motion.div
            aria-hidden="true"
            initial={{ scaleX: 0, opacity: 0 }}
            whileInView={{ scaleX: 1, opacity: 1 }}
            viewport={{ once: true, amount: 0.4 }}
            transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
            className="hidden lg:block pointer-events-none absolute top-11 left-[16%] right-[16%] h-px origin-center bg-gradient-to-r from-[#8DEB75]/20 via-[#E2FFE0]/60 to-[#8DEB75]/20"
          />

          {t.howItWorks.steps.map((step, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 22 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{
                duration: 0.5,
                delay: index * 0.12,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="relative glass-panel glass-panel-hover rounded-2xl p-6 sm:p-7 space-y-5"
            >
              <div className="flex items-center justify-between">
                <div className="relative z-10 inline-flex items-center justify-center w-11 h-11 rounded-xl bg-gradient-to-br from-[#0D321E] to-[#07100C] border border-[#8DEB75]/35 shadow-[inset_0_1px_0_rgba(255,255,255,0.14)]">
                  {STEP_ICONS[index]}
                </div>
                <span className="font-display text-sm font-bold tracking-wider text-metallic-green tabular-nums">
                  {t.howItWorks.stepPrefix} {String(index + 1).padStart(2, '0')}
                </span>
              </div>

              <div className="space-y-2">
                <h3 className="font-display text-xl font-bold text-metallic-silver">
                  {step.title}
                </h3>
                <p className="text-sm text-[#A5AEA8] leading-relaxed">
                  {step.description}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
