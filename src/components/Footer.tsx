import React from 'react';
import { BRAND, LegalModalType } from '../config/foxusContent';
import { useLanguage } from '../i18n/LanguageContext';

interface FooterProps {
  onOpenLegalModal: (type: Exclude<LegalModalType, null>) => void;
}

export const Footer: React.FC<FooterProps> = ({ onOpenLegalModal }) => {
  const { t } = useLanguage();

  return (
    <footer className="border-t border-white/10 bg-[#07100C] py-12 sm:py-14">
      <div className="mx-auto max-w-[1200px] px-5 sm:px-8">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-8 pb-8 border-b border-white/8">
          {/* Brand Lockup — Original FoXus Logo */}
          <div className="flex items-center gap-3.5">
            <img
              src={BRAND.logoPath}
              alt="FoXus logo"
              className="w-10 h-10 rounded-xl object-cover border border-[#8DEB75]/30 shadow-[0_0_16px_rgba(141,235,117,0.18)]"
              loading="lazy"
              referrerPolicy="no-referrer"
            />
            <div>
              <p className="font-display text-lg font-bold tracking-tight text-metallic-silver">
                {BRAND.name}
              </p>
              <p className="text-xs text-metallic-green">{t.footer.tagline}</p>
            </div>
          </div>

          {/* Working Navigation & Configurable Legal/Contact Triggers */}
          <nav
            aria-label="Footer"
            className="flex flex-wrap items-center gap-x-6 gap-y-3 text-sm text-[#A5AEA8]"
          >
            <a
              href="#home"
              className="hover:text-[#F5F7F4] transition-colors whitespace-nowrap py-1"
            >
              {t.footer.home}
            </a>
            <a
              href="#features"
              className="hover:text-[#F5F7F4] transition-colors whitespace-nowrap py-1"
            >
              {t.footer.features}
            </a>
            <a
              href="#download"
              className="hover:text-[#F5F7F4] transition-colors whitespace-nowrap py-1"
            >
              {t.footer.download}
            </a>
            <button
              type="button"
              onClick={() => onOpenLegalModal('contact')}
              className="hover:text-[#F5F7F4] transition-colors whitespace-nowrap py-1 text-start"
            >
              {t.footer.contact}
            </button>
            <button
              type="button"
              onClick={() => onOpenLegalModal('privacy')}
              className="hover:text-[#F5F7F4] transition-colors whitespace-nowrap py-1 text-start"
            >
              {t.footer.privacy}
            </button>
            <button
              type="button"
              onClick={() => onOpenLegalModal('terms')}
              className="hover:text-[#F5F7F4] transition-colors whitespace-nowrap py-1 text-start"
            >
              {t.footer.terms}
            </button>
          </nav>
        </div>

        <div className="pt-6 flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs text-[#A5AEA8]">
          <p>{t.footer.copyright}</p>
          <p>{t.footer.officialLabel}</p>
        </div>
      </div>
    </footer>
  );
};
