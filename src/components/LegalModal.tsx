import React, { useEffect } from 'react';
import { X } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { LegalModalType } from '../config/foxusContent';
import { useLanguage } from '../i18n/LanguageContext';

interface LegalModalProps {
  activeModal: LegalModalType;
  onClose: () => void;
}

export const LegalModal: React.FC<LegalModalProps> = ({ activeModal, onClose }) => {
  const { t } = useLanguage();

  useEffect(() => {
    if (!activeModal) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [activeModal, onClose]);

  const template = activeModal ? t.legal[activeModal] : null;

  return (
    <AnimatePresence>
      {activeModal && template && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-labelledby="legal-modal-title"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/75 backdrop-blur-sm"
          onClick={onClose}
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.94, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 8 }}
            transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
            className="glass-panel w-full max-w-lg rounded-2xl p-6 sm:p-7 space-y-5 max-h-[85vh] overflow-y-auto"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4 border-b border-white/10 pb-4">
              <div>
                <h2
                  id="legal-modal-title"
                  className="font-display text-xl font-bold text-metallic-silver"
                >
                  {template.title}
                </h2>
                <p className="text-xs text-metallic-green mt-1">
                  {t.legal.placeholderLabel}
                </p>
              </div>
              <button
                type="button"
                onClick={onClose}
                aria-label={t.legal.close}
                className="inline-flex items-center justify-center w-10 h-10 rounded-xl border border-white/10 text-[#A5AEA8] hover:text-[#F5F7F4] hover:border-white/25 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#8DEB75]"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="rounded-xl border border-[#8DEB75]/20 bg-[#062D19]/40 p-3.5 text-xs text-[#D7E2DA] leading-relaxed">
              {template.notice}
            </div>

            <div className="space-y-4">
              <div className="space-y-1.5">
                <h3 className="font-display text-sm font-semibold text-metallic-silver">
                  {template.s1h}
                </h3>
                <p className="text-sm text-[#A5AEA8] leading-relaxed">{template.s1b}</p>
              </div>
              <div className="space-y-1.5">
                <h3 className="font-display text-sm font-semibold text-metallic-silver">
                  {template.s2h}
                </h3>
                <p className="text-sm text-[#A5AEA8] leading-relaxed">{template.s2b}</p>
              </div>
            </div>

            <div className="pt-2 flex justify-end">
              <button
                type="button"
                onClick={onClose}
                className="rounded-xl btn-metallic-green px-5 py-2.5 text-xs font-semibold text-[#07100C] min-h-[40px]"
              >
                {t.legal.close}
              </button>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
