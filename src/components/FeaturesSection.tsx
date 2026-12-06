import React from 'react';
import {
  BarChart3,
  CalendarCheck2,
  History,
  ShieldCheck,
  Smartphone,
  Sparkles,
  Timer,
  TreePine,
} from 'lucide-react';
import { APP_FEATURES } from '../config/foxusContent';

const FEATURE_ICONS: Record<string, React.ReactNode> = {
  'placement-focus': <Smartphone className="w-5 h-5 text-[#8DEB75]" />,
  'pomodoro-timers': <Timer className="w-5 h-5 text-[#8DEB75]" />,
  'my-forest': <TreePine className="w-5 h-5 text-[#8DEB75]" />,
  'ekuu-coach': <Sparkles className="w-5 h-5 text-[#8DEB75]" />,
  'study-planner': <CalendarCheck2 className="w-5 h-5 text-[#8DEB75]" />,
  'statistics-insights': <BarChart3 className="w-5 h-5 text-[#8DEB75]" />,
  'session-history': <History className="w-5 h-5 text-[#8DEB75]" />,
  'distraction-controls': <ShieldCheck className="w-5 h-5 text-[#8DEB75]" />,
};

export const FeaturesSection: React.FC = () => {
  return (
    <section id="features" className="py-20 sm:py-24 border-t border-white/6">
      <div className="mx-auto max-w-[1200px] px-5 sm:px-8">
        <div className="max-w-2xl space-y-3">
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#8DEB75]">
            Core Capabilities
          </p>
          <h2 className="font-display text-[clamp(1.75rem,3vw,2.5rem)] font-bold tracking-tight text-[#F5F7F4]">
            Built Around Deep, Uninterrupted Study.
          </h2>
          <p className="text-sm sm:text-base text-[#A5AEA8] leading-relaxed">
            Every feature inside FoXus works together to protect your attention, structure
            your coursework, and turn daily study sessions into tangible progress.
          </p>
        </div>

        {/* Asymmetric Bento Grid */}
        <div className="mt-12 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-6 gap-5">
          {APP_FEATURES.map((feature, idx) => {
            const isWide = feature.emphasis === 'wide';
            return (
              <article
                key={feature.id}
                className={`glass-panel glass-panel-hover rounded-2xl p-6 sm:p-7 flex flex-col justify-between gap-6 ${
                  isWide ? 'lg:col-span-3' : 'lg:col-span-2'
                }`}
              >
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <div className="inline-flex items-center justify-center w-10 h-10 rounded-xl bg-[#062D19]/80 border border-[#8DEB75]/20">
                      {FEATURE_ICONS[feature.id]}
                    </div>
                    <span className="text-xs font-medium text-[#A5AEA8]/70 tabular-nums">
                      {String(idx + 1).padStart(2, '0')}
                    </span>
                  </div>

                  <div className="space-y-2">
                    <h3 className="font-display text-lg sm:text-xl font-bold text-[#F5F7F4]">
                      {feature.title}
                    </h3>
                    <p className="text-sm text-[#A5AEA8] leading-relaxed">
                      {feature.description}
                    </p>
                  </div>
                </div>

                {/* Subtle Bespoke Graphic Motif for Wide Cards */}
                {feature.id === 'placement-focus' && (
                  <div className="rounded-xl border border-white/8 bg-[#07100C]/80 px-4 py-3 flex items-center justify-between text-xs">
                    <span className="text-[#A5AEA8]">Motion & Camera Stillness</span>
                    <span className="font-display font-bold text-[#8DEB75] tabular-nums">
                      15m · 25m · 45m · 60m
                    </span>
                  </div>
                )}

                {feature.id === 'my-forest' && (
                  <div className="rounded-xl border border-white/8 bg-[#07100C]/80 px-4 py-3 flex items-center justify-between text-xs">
                    <span className="text-[#A5AEA8]">Species & Journey Progression</span>
                    <span className="font-medium text-[#A6FF62] tabular-nums">
                      12 Species · 5 Stages
                    </span>
                  </div>
                )}
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
};
