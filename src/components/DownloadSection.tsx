import React, { useState } from 'react';
import { CheckCircle2, Clock3, Download, ExternalLink, Info } from 'lucide-react';
import { BRAND } from '../config/foxusContent';
import {
  APK_DOWNLOAD_URL,
  RELEASE_METADATA,
  resolveApkDownloadUrl,
} from '../config/release';

export const DownloadSection: React.FC = () => {
  const resolvedUrl = resolveApkDownloadUrl(APK_DOWNLOAD_URL);
  const [downloadInitiated, setDownloadInitiated] = useState(false);

  const metadataRows = [
    {
      label: 'Version',
      value: RELEASE_METADATA.appVersion ?? 'Pending verification',
    },
    {
      label: 'File Size',
      value: RELEASE_METADATA.fileSize ?? 'Pending verification',
    },
    {
      label: 'Release Date',
      value: RELEASE_METADATA.releaseDate ?? 'Pending verification',
    },
    {
      label: 'Minimum Android',
      value: RELEASE_METADATA.minAndroidVersion ?? 'Pending verification',
    },
  ];

  const handleDownloadClick = () => {
    if (!resolvedUrl) return;
    setDownloadInitiated(true);
  };

  return (
    <section
      id="download"
      className="py-20 sm:py-24 border-t border-white/6 bg-[#0B1510]/55"
    >
      <div className="mx-auto max-w-[1200px] px-5 sm:px-8">
        <div className="glass-panel rounded-3xl p-7 sm:p-11 lg:p-12 relative overflow-hidden">
          {/* Subtle Top Ambient Emerald Highlight & Extracted Infinity-Leaf Overlay */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -top-24 right-0 w-96 h-96 rounded-full bg-[radial-gradient(circle,rgba(141,235,117,0.12)_0%,transparent_70%)] blur-2xl"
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
                <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#8DEB75]">
                  Android Release
                </p>
                <h2 className="font-display text-[clamp(1.85rem,3.4vw,2.75rem)] font-bold tracking-tight text-[#F5F7F4]">
                  Download FoXus for Android.
                </h2>
                <p className="text-sm sm:text-base text-[#A5AEA8] leading-relaxed max-w-[54ch]">
                  Get the official FoXus Android application package directly. Free to
                  download on Android with zero third-party store sign-in required.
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
                      className="inline-flex items-center justify-center gap-2.5 rounded-xl bg-[#8DEB75] px-7 py-3.5 text-sm sm:text-base font-semibold text-[#07100C] hover:bg-[#A6FF62] transition-colors min-h-[48px] whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#A6FF62] focus-visible:ring-offset-2 focus-visible:ring-offset-[#07100C]"
                    >
                      <Download className="w-4 h-4" />
                      <span>Download FoXus APK</span>
                    </a>

                    {RELEASE_METADATA.apkFileName && (
                      <span className="text-xs text-[#A5AEA8] tabular-nums">
                        {RELEASE_METADATA.apkFileName}
                      </span>
                    )}
                  </div>

                  {downloadInitiated && (
                    <div
                      role="status"
                      className="rounded-xl border border-[#8DEB75]/30 bg-[#062D19]/50 p-4 space-y-2"
                    >
                      <div className="flex items-center gap-2 text-sm font-medium text-[#A6FF62]">
                        <CheckCircle2 className="w-4 h-4 shrink-0" />
                        <span>Download started — check your browser or device downloads.</span>
                      </div>
                      <p className="text-xs text-[#D7E2DA]">
                        If the APK download did not begin automatically,{' '}
                        <a
                          href={resolvedUrl}
                          download={RELEASE_METADATA.apkFileName ?? undefined}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="underline text-[#8DEB75] hover:text-[#A6FF62] inline-flex items-center gap-1"
                        >
                          <span>use the direct fallback link</span>
                          <ExternalLink className="w-3 h-3" />
                        </a>
                        .
                      </p>
                    </div>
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
                      <span>Download coming soon</span>
                    </button>
                  </div>

                  <div className="rounded-xl border border-white/10 bg-[#07100C]/75 p-4 text-xs sm:text-sm text-[#A5AEA8] leading-relaxed">
                    The official APK download link is currently awaiting release hosting
                    configuration. Once the verified Google Drive, GitHub Releases, or
                    Firebase Storage link is added to <code className="text-[#8DEB75]">APK_DOWNLOAD_URL</code>,
                    direct APK downloads will activate here automatically.
                  </div>
                </div>
              )}

              {/* Required Android APK Note */}
              <div className="flex items-start gap-2.5 pt-1 text-xs sm:text-sm text-[#A5AEA8]">
                <Info className="w-4 h-4 text-[#8DEB75] shrink-0 mt-0.5" />
                <p className="leading-relaxed">
                  FoXus is distributed as an Android APK. Android may ask you to confirm
                  installation from your browser or file manager.
                </p>
              </div>
            </div>

            {/* Right Column: Verified Release Details Table */}
            <div className="lg:col-span-5">
              <div className="rounded-2xl border border-white/10 bg-[#07100C]/80 p-5 sm:p-6 space-y-4">
                <div className="flex items-center justify-between border-b border-white/8 pb-3">
                  <h3 className="font-display text-base font-bold text-[#F5F7F4]">
                    Release Information
                  </h3>
                  <span className="text-xs text-[#A5AEA8]">Android Package</span>
                </div>

                <dl className="divide-y divide-white/8 text-sm">
                  {metadataRows.map((row) => (
                    <div
                      key={row.label}
                      className="py-3 flex items-center justify-between gap-4"
                    >
                      <dt className="text-[#A5AEA8]">{row.label}</dt>
                      <dd className="font-medium text-[#F5F7F4] text-right tabular-nums">
                        {row.value}
                      </dd>
                    </div>
                  ))}
                  <div className="pt-3 flex items-center justify-between gap-4">
                    <dt className="text-[#A5AEA8]">Distribution</dt>
                    <dd className="font-medium text-[#8DEB75] text-right">
                      {resolvedUrl ? 'Ready' : 'Coming Soon'}
                    </dd>
                  </div>
                </dl>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
