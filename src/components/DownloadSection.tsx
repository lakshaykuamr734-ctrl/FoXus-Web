import React, { useState } from 'react';
import { CheckCircle2, Clock3, Download, ExternalLink, Info } from 'lucide-react';
import { motion } from 'motion/react';
import { BRAND } from '../config/foxusContent';
import {
  APK_DOWNLOAD_URL,
  RELEASE_METADATA,
  resolveApkDownloadUrl,
} from '../config/release';
import { useLanguage } from '../i18n/LanguageContext';

export const DownloadSection: React.FC = () => {
  const { t } = useLanguage();
  const resolvedUrl = resolveApkDownloadUrl(APK_DOWNLOAD_URL);
  const [downloadInitiated, setDownloadInitiated] = useState(false);

  const metadataRows = [
    {
      label: t.download.version,
      value: RELEASE_METADATA.appVersion ? `v${RELEASE_METADATA.appVersion}` : t.download.pending,
    },
    {
      label: t.download.fileSize,
      value: RELEASE_METADATA.fileSize ?? t.download.pending,
    },
    {
      label: t.download.releaseDate,
      value: RELEASE_METADATA.releaseDate ?? t.download.pending,
    },
    {
      label: t.download.minAndroid,
      value: RELEASE_METADATA.minAndroidVersion ?? t.download.pending,
    },
  ];

  const handleDownloadClick = () => {
    if (!resolvedUrl) return;
    setDownloadInitiated(true);
  };

  return (
    <section
      id="download"
      className="py-20 sm:py-24 border-t border-white/8 bg-[#0B1510]/55"
    >
      <div className="mx-auto max-w-[1200px] px-5 sm:px-8">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.18 }}
          transition={{ duration: 0.62, ease: [0.22, 1, 0.36, 1] }}
          className="glass-panel rounded-3xl p-7 sm:p-11 lg:p-12 relative overflow-hidden"
        >
          {/* Subtle Top Ambient Emerald Highlight & Extracted Infinity-Leaf Overlay */}
          <div
            aria-hidden="true"
            className="animate-emerald-breathe pointer-events-none absolute -top-24 right-0 w-96 h-96 rounded-full bg-[radial-gradient(circle,rgba(141,235,117,0.16)_0%,transparent_70%)] blur-2xl"
          />
          <img
            src={BRAND.iconPath}
            alt=""
            aria-hidden="true"
            className="pointer-events-none select-none hidden md:block absolute -bottom-12 -left-10 w-80 h-80 object-contain opacity-[0.09] mix-blend-screen [mask-image:radial-gradient(closest-side,black_45%,transparent_100%)]"
            loading="lazy"
            referrerPolicy="no-referrer"
          />

          <div className="relative grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
            {/* Left Column: Download Action & Guidance */}
            <div className="lg:col-span-7 space-y-6">
              <div className="space-y-3">
                <p className="text-xs font-semibold uppercase tracking-[0.2em] text-metallic-green">
                  {t.download.kicker}
                </p>
                <h2 className="font-display text-[clamp(1.85rem,3.4vw,2.8rem)] font-bold tracking-tight text-metallic-silver-shimmer pb-0.5">
                  {t.download.title}
                </h2>
                <p className="text-sm sm:text-base text-[#A5AEA8] leading-relaxed max-w-[54ch]">
                  {t.download.description}
                </p>
              </div>

              {/* Action Controls */}
              {resolvedUrl ? (
                <div className="space-y-4">
                  <div className="flex flex-wrap items-center gap-3.5">
                    <a
                      href={resolvedUrl}
                      download={RELEASE_METADATA.apkFileName ?? undefined}
                      onClick={handleDownloadClick}
                      className="inline-flex items-center justify-center gap-2.5 rounded-xl btn-metallic-green px-7 py-3.5 text-sm sm:text-base font-semibold text-[#07100C] min-h-[48px] whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#A6FF62] focus-visible:ring-offset-2 focus-visible:ring-offset-[#07100C]"
                    >
                      <Download className="w-4 h-4" />
                      <span>{t.download.cta}</span>
                    </a>

                    {RELEASE_METADATA.apkFileName && (
                      <span className="text-xs text-[#A5AEA8] tabular-nums break-all">
                        {RELEASE_METADATA.apkFileName}
                      </span>
                    )}
                  </div>

                  {downloadInitiated && (
                    <motion.div
                      initial={{ opacity: 0, y: 8 }}
                      animate={{ opacity: 1, y: 0 }}
                      role="status"
                      className="rounded-xl border border-[#8DEB75]/35 bg-[#062D19]/55 p-4 space-y-2"
                    >
                      <div className="flex items-center gap-2 text-sm font-medium text-metallic-green">
                        <CheckCircle2 className="w-4 h-4 shrink-0 text-[#A6FF62]" />
                        <span>{t.download.startedTitle}</span>
                      </div>
                      <p className="text-xs text-[#D7E2DA]">
                        {t.download.fallbackPrefix}{' '}
                        <a
                          href={resolvedUrl}
                          download={RELEASE_METADATA.apkFileName ?? undefined}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="underline text-[#8DEB75] hover:text-[#A6FF62] inline-flex items-center gap-1"
                        >
                          <span>{t.download.fallbackLink}</span>
                          <ExternalLink className="w-3 h-3" />
                        </a>
                        .
                      </p>
                    </motion.div>
                  )}
                </div>
              ) : (
                <div className="space-y-4">
                  <div className="flex flex-wrap items-center gap-3.5">
                    <button
                      type="button"
                      disabled
                      aria-disabled="true"
                      className="inline-flex items-center justify-center gap-2.5 rounded-xl bg-[#0D2116] border border-[#8DEB75]/25 px-7 py-3.5 text-sm sm:text-base font-semibold text-[#8DEB75] cursor-not-allowed min-h-[48px] whitespace-nowrap shrink-0"
                    >
                      <Clock3 className="w-4 h-4" />
                      <span>{t.download.comingSoon}</span>
                    </button>
                  </div>
                </div>
              )}

              {/* Required Android APK Note */}
              <div className="flex items-start gap-2.5 pt-1 text-xs sm:text-sm text-[#A5AEA8]">
                <Info className="w-4 h-4 text-[#8DEB75] shrink-0 mt-0.5" />
                <p className="leading-relaxed">{t.download.apkNote}</p>
              </div>
            </div>

            {/* Right Column: Verified Release Details Table */}
            <div className="lg:col-span-5">
              <div className="rounded-2xl border border-white/12 bg-[#07100C]/82 p-5 sm:p-6 space-y-4 shadow-[inset_0_1px_0_rgba(255,255,255,0.08)]">
                <div className="flex items-center justify-between gap-2 border-b border-white/10 pb-3">
                  <h3 className="font-display text-base font-bold text-metallic-silver">
                    {t.download.infoHeading}
                  </h3>
                  <span className="text-xs text-[#A5AEA8] whitespace-nowrap">
                    {t.download.androidPackage}
                  </span>
                </div>

                <dl className="divide-y divide-white/8 text-sm">
                  {metadataRows.map((row) => (
                    <div
                      key={row.label}
                      className="py-3 flex items-center justify-between gap-4"
                    >
                      <dt className="text-[#A5AEA8]">{row.label}</dt>
                      <dd className="font-medium text-[#F5F7F4] text-end tabular-nums">
                        {row.value}
                      </dd>
                    </div>
                  ))}
                  <div className="pt-3 flex items-center justify-between gap-4">
                    <dt className="text-[#A5AEA8]">{t.download.distribution}</dt>
                    <dd className="font-semibold text-metallic-green text-end">
                      {resolvedUrl ? t.download.ready : t.download.comingSoon}
                    </dd>
                  </div>
                </dl>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};
