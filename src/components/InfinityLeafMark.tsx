import React from 'react';

interface InfinityLeafMarkProps {
  className?: string;
}

export const InfinityLeafMark: React.FC<InfinityLeafMarkProps> = ({ className = 'w-10 h-6' }) => {
  return (
    <svg
      viewBox="0 0 120 68"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <defs>
        <linearGradient id="foxusBrandStroke" x1="12" y1="16" x2="108" y2="52" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#8DEB75" />
          <stop offset="52%" stopColor="#A6FF62" />
          <stop offset="100%" stopColor="#3DA84E" />
        </linearGradient>
      </defs>
      <path
        d="M34 52C20.7452 52 10 43.9411 10 34C10 24.0589 20.7452 16 34 16C44.5 16 52.5 23.2 60 34C67.5 44.8 75.5 52 86 52C99.2548 52 110 43.9411 110 34C110 24.0589 99.2548 16 86 16C75.5 16 67.5 23.2 60 34C52.5 44.8 44.5 52 34 52Z"
        stroke="url(#foxusBrandStroke)"
        strokeWidth="7.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M72 22C78.5 11.5 91.5 6.8 103.5 9.2C100.5 20.5 91.5 28.5 78.5 29.5"
        stroke="#A6FF62"
        strokeWidth="5.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
};
