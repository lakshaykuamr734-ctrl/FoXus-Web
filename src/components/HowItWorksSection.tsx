import React from 'react';
import { Focus, Sprout, Target } from 'lucide-react';
import { HOW_IT_WORKS_STEPS } from '../config/foxusContent';

const STEP_ICONS = [
  <Target key="goal" className="w-5 h-5 text-[#8DEB75]" />,
  <Focus key="focus" className="w-5 h-5 text-[#8DEB75]" />,
  <Sprout key="grow" className="w-5 h-5 text-[#8DEB75]" />,
];

export const HowItWorksSection: React.FC = () => {
  return (
    <section
      id="how-it-works"
      className="py-20 sm:py-24 border-t border-white/6 bg-[#0B1510]/45"
    >
      <div className="mx-auto max-w-[1200px] px-5 sm:px-8">
        <div className="max-w-2xl space-y-3">
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#8DEB75]">
            How It Works
          </p>
          <h2 className="font-display text-[clamp(1.75rem,3vw,2.5rem)] font-bold tracking-tight text-[#F5F7F4]">
            Three Simple Steps to Daily Consistency.
          </h2>
        </div>

        <div className="relative mt-12 grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Desktop Connecting Emerald Hairline */}
          <div
            aria-hidden="true"
            className="hidden lg:block pointer-events-none absolute top-11 left-[16%] right-[16%] h-px bg-gradient-to-r from-[#8DEB75]/25 via-[#A6FF62]/35 to-[#8DEB75]/25"
          />

          {HOW_IT_WORKS_STEPS.map((step, index) => (
            <div
              key={step.stepNumber}
              className="relative glass-panel rounded-2xl p-6 sm:p-7 space-y-5"
            >
              <div className="flex items-center justify-between">
                <div className="relative z-10 inline-flex items-center justify-center w-11 h-11 rounded-xl bg-[#07100C] border border-[#8DEB75]/30">
                  {STEP_ICONS[index]}
                </div>
                <span className="font-display text-sm font-bold tracking-wider text-[#8DEB75] tabular-nums">
                  STEP {step.stepNumber}
                </span>
              </div>

              <div className="space-y-2">
                <h3 className="font-display text-xl font-bold text-[#F5F7F4]">
                  {step.title}
                </h3>
                <p className="text-sm text-[#A5AEA8] leading-relaxed">
                  {step.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
