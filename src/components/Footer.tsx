import React from 'react';
import { BRAND, LegalModalType } from '../config/foxusContent';

interface FooterProps {
  onOpenLegalModal: (type: Exclude<LegalModalType, null>) => void;
}

export const Footer: React.FC<FooterProps> = ({ onOpenLegalModal }) => {
  return (
    <footer className="border-t border-white/8 bg-[#07100C] py-12 sm:py-14">
      <div className="mx-auto max-w-[1200px] px-5 sm:px-8">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-8 pb-8 border-b border-white/8">
          {/* Brand Lockup */}
          <div className="flex items-center gap-3.5">
            <img
              src={BRAND.iconPath}
              alt="FoXus infinity-leaf icon"
              className="w-10 h-10 rounded-xl object-cover border border-[#8DEB75]/25"
              loading="lazy"
              referrerPolicy="no-referrer"
            />
            <div>
              <p className="font-display text-lg font-bold tracking-tight text-[#F5F7F4]">
                {BRAND.name}
              </p>
              <p className="text-xs text-[#A5AEA8]">{BRAND.tagline}</p>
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
              Home
            </a>
            <a
              href="#features"
              className="hover:text-[#F5F7F4] transition-colors whitespace-nowrap py-1"
            >
              Features
            </a>
            <a
              href="#download"
              className="hover:text-[#F5F7F4] transition-colors whitespace-nowrap py-1"
            >
              Download
            </a>
            <button
              type="button"
              onClick={() => onOpenLegalModal('contact')}
              className="hover:text-[#F5F7F4] transition-colors whitespace-nowrap py-1 text-left"
            >
              Contact
            </button>
            <button
              type="button"
              onClick={() => onOpenLegalModal('privacy')}
              className="hover:text-[#F5F7F4] transition-colors whitespace-nowrap py-1 text-left"
            >
              Privacy Policy
            </button>
            <button
              type="button"
              onClick={() => onOpenLegalModal('terms')}
              className="hover:text-[#F5F7F4] transition-colors whitespace-nowrap py-1 text-left"
            >
              Terms of Use
            </button>
          </nav>
        </div>

        <div className="pt-6 flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs text-[#A5AEA8]">
          <p>{BRAND.copyright}</p>
          <p>Official Android Application Website</p>
        </div>
      </div>
    </footer>
  );
};
