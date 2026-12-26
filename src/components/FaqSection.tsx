import React, { useState } from 'react';
import { ChevronDown } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { FAQ_ITEMS } from '../config/foxusContent';
import { useRelease } from '../context/ReleaseContext';
import { useLanguage } from '../i18n/LanguageContext';

export const FaqSection: React.FC = () => {
  const { t } = useLanguage();
  const { metadata } = useRelease();
  const [openId, setOpenId] = useState<string | null>(FAQ_ITEMS[0]?.id ?? null);
  const apkFileName = metadata.apkFileName ?? 'FoXus-v1.0.29-Release.apk';

  const toggleItem = (id: string) => {
    setOpenId((prev) => (prev === id ? null : id));
  };

  return (
    <section id="faq" className="py-20 sm:py-24 border-t border-white/8">
      <div className="mx-auto max-w-[900px] px-5 sm:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
          className="space-y-3 text-start sm:text-center"
        >
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-metallic-green">
            {t.faq.kicker}
          </p>
          <h2 className="font-display text-[clamp(1.75rem,3vw,2.55rem)] font-bold tracking-tight text-metallic-silver pb-0.5">
            {t.faq.title}
          </h2>
          <p className="text-sm sm:text-base text-[#A5AEA8] max-w-xl sm:mx-auto leading-relaxed">
            {t.faq.description}
          </p>
        </motion.div>

        <div className="mt-10 space-y-3">
          {FAQ_ITEMS.map((item, idx) => {
            const isOpen = openId === item.id;
            const panelId = `faq-panel-${item.id}`;
            const buttonId = `faq-button-${item.id}`;
            const localized = t.faq.items[item.id] ?? item;
            const formattedAnswer = localized.answer.replace(/\{apk\}/g, apkFileName);

            return (
              <motion.div
                key={item.id}
                initial={{ opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{
                  duration: 0.42,
                  delay: Math.min(idx * 0.05, 0.25),
                  ease: [0.22, 1, 0.36, 1],
                }}
                className={`glass-panel rounded-2xl overflow-hidden transition-colors ${
                  isOpen ? 'border-[#8DEB75]/28' : ''
                }`}
              >
                <h3>
                  <button
                    id={buttonId}
                    type="button"
                    aria-expanded={isOpen}
                    aria-controls={panelId}
                    onClick={() => toggleItem(item.id)}
                    className="w-full flex items-center justify-between gap-4 px-5 sm:px-6 py-4 sm:py-5 text-start min-h-[56px] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#8DEB75]"
                  >
                    <span className="font-display text-base sm:text-lg font-semibold text-metallic-silver">
                      {localized.question}
                    </span>
                    <ChevronDown
                      aria-hidden="true"
                      className={`w-5 h-5 text-[#8DEB75] shrink-0 transition-transform duration-200 ${
                        isOpen ? 'rotate-180' : ''
                      }`}
                    />
                  </button>
                </h3>

                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      id={panelId}
                      role="region"
                      aria-labelledby={buttonId}
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: 'auto' }}
                      exit={{ opacity: 0, height: 0 }}
                      transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
                      className="overflow-hidden border-t border-white/6"
                    >
                      <div className="px-5 sm:px-6 pb-5 pt-4 text-sm sm:text-base text-[#A5AEA8] leading-relaxed">
                        {formattedAnswer}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
