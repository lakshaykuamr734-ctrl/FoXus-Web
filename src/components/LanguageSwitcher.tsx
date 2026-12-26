import React, { useEffect, useMemo, useRef, useState } from 'react';
import { Globe, ChevronDown, Check, Search } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { useLanguage } from '../i18n/LanguageContext';
import { SUPPORTED_LANGUAGES } from '../i18n/types';

interface LanguageSwitcherProps {
  compact?: boolean;
}

export const LanguageSwitcher: React.FC<LanguageSwitcherProps> = ({ compact = false }) => {
  const { language, languageMeta, setLanguage, t } = useLanguage();
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState('');
  const rootRef = useRef<HTMLDivElement>(null);
  const searchRef = useRef<HTMLInputElement>(null);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return SUPPORTED_LANGUAGES;
    return SUPPORTED_LANGUAGES.filter(
      (item) =>
        item.name.toLowerCase().includes(q) ||
        item.nativeName.toLowerCase().includes(q) ||
        item.code.toLowerCase().includes(q)
    );
  }, [query]);

  useEffect(() => {
    if (!open) return;

    const handleOutside = (event: MouseEvent | TouchEvent) => {
      if (rootRef.current && !rootRef.current.contains(event.target as Node)) {
        setOpen(false);
      }
    };

    const handleEscape = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setOpen(false);
    };

    document.addEventListener('mousedown', handleOutside);
    document.addEventListener('touchstart', handleOutside);
    document.addEventListener('keydown', handleEscape);

    const timer = window.setTimeout(() => {
      searchRef.current?.focus();
    }, 60);

    return () => {
      window.clearTimeout(timer);
      document.removeEventListener('mousedown', handleOutside);
      document.removeEventListener('touchstart', handleOutside);
      document.removeEventListener('keydown', handleEscape);
    };
  }, [open]);

  return (
    <div ref={rootRef} className="relative">
      <button
        type="button"
        onClick={() => {
          setOpen((prev) => !prev);
          setQuery('');
        }}
        aria-haspopup="listbox"
        aria-expanded={open}
        aria-label={t.nav.language}
        className={`glass-panel inline-flex min-h-[40px] items-center gap-1.5 rounded-full border border-white/15 bg-white/[0.04] px-3 text-xs font-semibold tracking-wide text-zinc-100 transition-colors hover:border-emerald-400/40 hover:bg-emerald-500/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-400 ${
          compact ? 'px-2.5' : 'px-3'
        }`}
      >
        <Globe className="h-3.5 w-3.5 shrink-0 text-emerald-300" aria-hidden="true" />
        <span className="uppercase">{languageMeta.code}</span>
        <ChevronDown
          className={`h-3.5 w-3.5 shrink-0 text-zinc-400 transition-transform duration-200 ${
            open ? 'rotate-180' : ''
          }`}
          aria-hidden="true"
        />
      </button>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: 8, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 6, scale: 0.97 }}
            transition={{ duration: 0.18, ease: [0.22, 1, 0.36, 1] }}
            className="absolute end-0 top-[calc(100%+10px)] z-50 w-64 overflow-hidden rounded-2xl border border-white/15 bg-[#091610]/95 shadow-[0_24px_60px_rgba(0,0,0,0.72),inset_0_1px_0_rgba(255,255,255,0.12)] backdrop-blur-2xl"
          >
            {/* Search input */}
            <div className="border-b border-white/10 p-2.5">
              <div className="relative flex items-center">
                <Search className="pointer-events-none absolute start-2.5 h-3.5 w-3.5 text-zinc-400" aria-hidden="true" />
                <input
                  ref={searchRef}
                  type="text"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder={t.nav.searchLanguage}
                  aria-label={t.nav.searchLanguage}
                  className="w-full rounded-xl border border-white/10 bg-white/[0.04] py-2 pe-3 ps-8 text-xs text-white placeholder-zinc-500 outline-none transition-colors focus:border-emerald-400/50 focus:bg-white/[0.06]"
                />
              </div>
            </div>

            {/* Language list */}
            <ul
              role="listbox"
              aria-label={t.nav.language}
              className="max-h-72 overflow-y-auto p-1.5"
            >
              {filtered.length === 0 ? (
                <li className="px-3 py-4 text-center text-xs text-zinc-400">—</li>
              ) : (
                filtered.map((item) => {
                  const isActive = item.code === language;
                  return (
                    <li key={item.code} role="option" aria-selected={isActive}>
                      <button
                        type="button"
                        onClick={() => {
                          setLanguage(item.code);
                          setOpen(false);
                          setQuery('');
                        }}
                        className={`flex min-h-[42px] w-full items-center justify-between gap-2 rounded-xl px-3 py-2 text-start transition-colors ${
                          isActive
                            ? 'bg-emerald-500/18 text-white'
                            : 'text-zinc-200 hover:bg-white/[0.06] hover:text-white'
                        }`}
                      >
                        <span className="flex flex-col leading-tight">
                          <span className="text-sm font-medium">{item.nativeName}</span>
                          <span className="text-[11px] text-zinc-400">
                            {item.name} · {item.code.toUpperCase()}
                          </span>
                        </span>
                        {isActive && (
                          <Check className="h-4 w-4 shrink-0 text-emerald-300" aria-hidden="true" />
                        )}
                      </button>
                    </li>
                  );
                })
              )}
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};
