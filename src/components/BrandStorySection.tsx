import React from 'react';
import { BRAND } from '../config/foxusContent';
import { InfinityLeafMark } from './InfinityLeafMark';

export const BrandStorySection: React.FC = () => {
  return (
    <section className="py-20 sm:py-24 border-t border-white/6">
      <div className="mx-auto max-w-[1200px] px-5 sm:px-8">
        <div className="glass-panel rounded-3xl p-8 sm:p-12 lg:p-14 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          {/* Left Visual Motif */}
          <div className="lg:col-span-5 flex items-center justify-center">
            <div className="relative flex items-center justify-center w-56 h-56 sm:w-64 sm:h-64 rounded-full border border-[#8DEB75]/15 bg-[radial-gradient(circle,rgba(6,45,25,0.65)_0%,rgba(7,16,12,0.9)_72%)]">
              <div
                aria-hidden="true"
                className="absolute inset-4 rounded-full border border-[#8DEB75]/12"
              />
              <div
                aria-hidden="true"
                className="absolute inset-9 rounded-full border border-[#A6FF62]/12"
              />
              <div className="relative flex flex-col items-center gap-3 text-center">
                <img
                  src={BRAND.logoPath}
                  alt="FoXus infinity-leaf emblem"
                  className="w-20 h-20 rounded-2xl object-cover border border-[#8DEB75]/30 shadow-lg"
                  loading="lazy"
                  referrerPolicy="no-referrer"
                />
                <InfinityLeafMark className="w-14 h-8" />
              </div>
            </div>
          </div>

          {/* Right Brand Story Copy */}
          <div className="lg:col-span-7 space-y-5">
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#8DEB75]">
              Brand Philosophy
            </p>
            <h2 className="font-display text-[clamp(1.75rem,3.2vw,2.6rem)] font-bold tracking-tight text-[#F5F7F4]">
              Small Sessions. Meaningful Progress.
            </h2>
            <p className="text-base sm:text-lg text-[#A5AEA8] leading-relaxed max-w-[54ch]">
              Every focused session is a step towards becoming more consistent. FoXus turns
              your everyday effort into visible progress.
            </p>
            <div className="pt-2 flex flex-wrap items-center gap-3 text-xs sm:text-sm font-medium text-[#D7E2DA]">
              <span>Focus</span>
              <span aria-hidden="true" className="text-[#8DEB75]">·</span>
              <span>Study</span>
              <span aria-hidden="true" className="text-[#8DEB75]">·</span>
              <span>Grow</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
