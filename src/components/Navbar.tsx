import React, { useEffect, useState } from 'react';
import { Menu, X } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { BRAND } from '../config/foxusContent';
import { useLanguage } from '../i18n/LanguageContext';
import { LanguageSwitcher } from './LanguageSwitcher';

export const Navbar: React.FC = () => {
  const { t } = useLanguage();
  const [mobileOpen, setMobileOpen] = useState(false);

  const navLinks = [
    { label: t.nav.home, href: '#home' },
    { label: t.nav.features, href: '#features' },
    { label: t.nav.howItWorks, href: '#how-it-works' },
    { label: t.nav.faq, href: '#faq' },
  ];

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setMobileOpen(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  return (
    <header className="sticky top-0 z-50 border-b border-white/10 bg-[#07100C]/82 backdrop-blur-xl shadow-[0_8px_30px_rgba(0,0,0,0.35)]">
      <div className="mx-auto flex h-16 max-w-[1200px] items-center justify-between gap-3 sm:gap-6 px-4 sm:px-8">
        {/* Zone 1: Brand Mark & Wordmark */}
        <a
          href="#home"
          className="flex items-center gap-2.5 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#8DEB75] rounded-lg"
        >
          <img
            src={BRAND.logoPath}
            alt="FoXus logo"
            className="h-8 w-8 rounded-lg object-cover border border-[#8DEB75]/30 shadow-[0_0_16px_rgba(141,235,117,0.2)]"
            referrerPolicy="no-referrer"
          />
          <span className="font-display text-lg font-bold tracking-tight text-metallic-silver">
            {BRAND.name}
          </span>
        </a>

        {/* Zone 2: Desktop Navigation Links */}
        <nav aria-label="Primary" className="hidden md:flex items-center gap-7">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-sm font-medium text-[#A5AEA8] hover:text-[#F5F7F4] transition-colors whitespace-nowrap shrink-0 relative py-1 after:absolute after:inset-x-0 after:bottom-0 after:h-px after:bg-gradient-to-r after:from-[#8DEB75] after:to-white after:scale-x-0 hover:after:scale-x-100 after:transition-transform after:duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#8DEB75] rounded"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Zone 3: Language Switcher + Primary Action + Mobile Trigger */}
        <div className="flex items-center gap-2 shrink-0">
          <LanguageSwitcher compact />

          <a
            href="#download"
            className="hidden sm:inline-flex items-center justify-center rounded-xl btn-metallic-green px-4 py-2 text-xs sm:text-sm font-semibold text-[#07100C] whitespace-nowrap shrink-0 min-h-[40px] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#A6FF62] focus-visible:ring-offset-2 focus-visible:ring-offset-[#07100C]"
          >
            {t.nav.downloadApp}
          </a>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
            aria-controls="mobile-nav-drawer"
            className="md:hidden inline-flex items-center justify-center w-10 h-10 rounded-xl border border-white/12 bg-white/[0.03] text-[#F5F7F4] hover:border-[#8DEB75]/45 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#8DEB75]"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Compact Animated Mobile Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.nav
            id="mobile-nav-drawer"
            aria-label="Mobile Navigation"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
            className="md:hidden overflow-hidden border-t border-white/8 bg-[#09140E]/96 backdrop-blur-xl"
          >
            <div className="flex flex-col gap-1 px-5 py-4">
              {navLinks.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={() => setMobileOpen(false)}
                  className="flex items-center min-h-[44px] px-3 rounded-xl text-sm font-medium text-[#F5F7F4] hover:bg-white/[0.06] transition-colors"
                >
                  {link.label}
                </a>
              ))}
              <a
                href="#download"
                onClick={() => setMobileOpen(false)}
                className="mt-2 sm:hidden flex items-center justify-center min-h-[44px] px-4 rounded-xl btn-metallic-green text-sm font-semibold text-[#07100C]"
              >
                {t.nav.downloadApp}
              </a>
            </div>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
};
