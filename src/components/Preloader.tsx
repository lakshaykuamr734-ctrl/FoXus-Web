import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { BRAND, SHOWCASE_SCREENS } from '../config/foxusContent';
import { useLanguage } from '../i18n/LanguageContext';

interface PreloaderProps {
  onComplete?: () => void;
}

const PRELOAD_ASSETS = [
  BRAND.transparentIconPath,
  SHOWCASE_SCREENS[0]?.screenshotUrl,
  SHOWCASE_SCREENS[1]?.screenshotUrl,
].filter((url): url is string => Boolean(url));

function preloadImage(src: string): Promise<void> {
  return new Promise((resolve) => {
    const img = new Image();
    img.onload = () => resolve();
    img.onerror = () => resolve();
    img.src = src;
  });
}

export const Preloader: React.FC<PreloaderProps> = ({ onComplete }) => {
  const { t } = useLanguage();
  const [visible, setVisible] = useState(true);
  const [progress, setProgress] = useState(12);

  useEffect(() => {
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    let cancelled = false;
    let finished = false;
    const minDelayMs = 750;
    const maxTimeoutMs = 1600;
    const startedAt = performance.now();

    const finish = () => {
      if (cancelled || finished) return;
      finished = true;
      setProgress(100);
      window.setTimeout(() => {
        if (cancelled) return;
        setVisible(false);
        document.body.style.overflow = previousOverflow;
        onComplete?.();
      }, 220);
    };

    const totalTasks = PRELOAD_ASSETS.length + 1;
    let completed = 0;
    const tick = () => {
      completed += 1;
      if (!cancelled && !finished) {
        setProgress(Math.min(94, Math.round(14 + (completed / totalTasks) * 80)));
      }
    };

    const fontsReady =
      document.fonts && typeof document.fonts.ready?.then === 'function'
        ? document.fonts.ready.then(tick).catch(tick)
        : Promise.resolve().then(tick);

    const imageTasks = PRELOAD_ASSETS.map((src) => preloadImage(src).then(tick));

    Promise.all([fontsReady, ...imageTasks]).then(() => {
      const elapsed = performance.now() - startedAt;
      const remaining = Math.max(0, minDelayMs - elapsed);
      window.setTimeout(finish, remaining);
    });

    const fallbackTimer = window.setTimeout(finish, maxTimeoutMs);

    return () => {
      cancelled = true;
      window.clearTimeout(fallbackTimer);
      document.body.style.overflow = previousOverflow;
    };
  }, [onComplete]);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          key="foxus-preloader"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, scale: 1.03 }}
          transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
          className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-[#060E0A] px-6 select-none"
          role="status"
          aria-live="polite"
          aria-label={t.preloader.loading}
        >
          {/* Ambient emerald radial glow */}
          <div
            aria-hidden="true"
            className="animate-emerald-breathe pointer-events-none absolute h-[420px] w-[420px] rounded-full bg-radial from-emerald-500/24 via-emerald-800/10 to-transparent blur-3xl"
          />

          {/* Orbital metallic halo framing the extracted cutout infinity-leaf PNG */}
          <div className="relative flex h-36 w-52 items-center justify-center">
            {/* Soft horizontal metallic border capsule */}
            <div
              aria-hidden="true"
              className="animate-spin-slow absolute h-36 w-36 rounded-full p-[1.5px] opacity-65"
              style={{
                background:
                  'conic-gradient(from 0deg, rgba(255,255,255,0.02) 0deg, rgba(141,235,117,0.9) 70deg, rgba(255,255,255,0.95) 115deg, rgba(16,185,129,0.18) 190deg, rgba(255,255,255,0.02) 360deg)',
              }}
            >
              <div className="h-full w-full rounded-full bg-[#060E0A]" />
            </div>

            {/* Inner ambient backplate */}
            <div
              aria-hidden="true"
              className="absolute h-28 w-44 rounded-full bg-[radial-gradient(ellipse_at_center,rgba(20,66,38,0.55)_0%,rgba(6,14,10,0)_74%)] blur-md"
            />

            {/* Extracted Cutout Infinity-Leaf PNG */}
            <motion.img
              src={BRAND.transparentIconPath}
              alt="FoXus infinity-leaf mark"
              initial={{ opacity: 0, scale: 0.84 }}
              animate={{ opacity: 1, scale: [0.98, 1.03, 0.98] }}
              transition={{
                opacity: { duration: 0.45, ease: [0.22, 1, 0.36, 1] },
                scale: { duration: 2.6, repeat: Infinity, ease: 'easeInOut' },
              }}
              className="relative z-10 w-40 sm:w-44 h-auto object-contain drop-shadow-[0_0_26px_rgba(141,235,117,0.52)]"
            />
          </div>

          {/* Wordmark */}
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.12, duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
            className="relative z-10 mt-5 text-center"
          >
            <div className="font-display text-3xl font-bold tracking-tight text-metallic-silver-shimmer sm:text-4xl">
              {BRAND.name}
            </div>
            <p className="mt-1.5 text-xs font-medium tracking-[0.22em] uppercase text-metallic-green">
              {t.preloader.subtitle}
            </p>
          </motion.div>

          {/* Hairline metallic progress bar */}
          <div className="relative z-10 mt-7 h-[2px] w-48 overflow-hidden rounded-full bg-white/10">
            <motion.div
              className="h-full rounded-full bg-gradient-to-r from-emerald-500 via-emerald-200 to-white shadow-[0_0_12px_rgba(141,235,117,0.75)]"
              initial={{ width: '10%' }}
              animate={{ width: `${progress}%` }}
              transition={{ duration: 0.28, ease: 'easeOut' }}
            />
          </div>

          <span className="relative z-10 mt-3 text-[11px] font-medium tracking-wider text-zinc-400">
            {t.preloader.loading}
          </span>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
