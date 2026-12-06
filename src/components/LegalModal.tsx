import React, { useEffect } from 'react';
import { X } from 'lucide-react';
import { LEGAL_AND_CONTACT_TEMPLATES, LegalModalType } from '../config/foxusContent';

interface LegalModalProps {
  activeModal: LegalModalType;
  onClose: () => void;
}

export const LegalModal: React.FC<LegalModalProps> = ({ activeModal, onClose }) => {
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

  if (!activeModal) return null;

  const template = LEGAL_AND_CONTACT_TEMPLATES[activeModal];

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="legal-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/75 backdrop-blur-sm"
      onClick={onClose}
    >
      <div
        className="glass-panel w-full max-w-lg rounded-2xl p-6 sm:p-7 space-y-5 max-h-[85vh] overflow-y-auto"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-4 border-b border-white/10 pb-4">
          <div>
            <h2
              id="legal-modal-title"
              className="font-display text-xl font-bold text-[#F5F7F4]"
            >
              {template.title}
            </h2>
            <p className="text-xs text-[#8DEB75] mt-1">Configuration Placeholder</p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close dialog"
            className="inline-flex items-center justify-center w-10 h-10 rounded-xl border border-white/10 text-[#A5AEA8] hover:text-[#F5F7F4] hover:border-white/25 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#8DEB75]"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="rounded-xl border border-[#8DEB75]/20 bg-[#062D19]/40 p-3.5 text-xs text-[#D7E2DA] leading-relaxed">
          {template.configurationNotice}
        </div>

        <div className="space-y-4">
          {template.sections.map((section) => (
            <div key={section.heading} className="space-y-1.5">
              <h3 className="font-display text-sm font-semibold text-[#F5F7F4]">
                {section.heading}
              </h3>
              <p className="text-sm text-[#A5AEA8] leading-relaxed">{section.body}</p>
            </div>
          ))}
        </div>

        <div className="pt-2 flex justify-end">
          <button
            type="button"
            onClick={onClose}
            className="rounded-xl bg-[#8DEB75] px-5 py-2.5 text-xs font-semibold text-[#07100C] hover:bg-[#A6FF62] transition-colors min-h-[40px]"
          >
            Close
          </button>
        </div>
      </div>
    </div>
  );
};
