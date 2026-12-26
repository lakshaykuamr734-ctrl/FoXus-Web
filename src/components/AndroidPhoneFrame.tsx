import React, { useEffect, useState } from 'react';
import { ScreenId, ShowcaseScreen } from '../config/foxusContent';

interface AndroidPhoneFrameProps {
  screen: ShowcaseScreen | { id: ScreenId | string; title: string; screenshotUrl?: string };
  className?: string;
  priorityImage?: boolean;
}

export const AndroidPhoneFrame: React.FC<AndroidPhoneFrameProps> = ({
  screen,
  className = '',
  priorityImage = false,
}) => {
  const [imgError, setImgError] = useState(false);

  useEffect(() => {
    setImgError(false);
  }, [screen.screenshotUrl]);

  const showScreenshot = Boolean(screen.screenshotUrl) && !imgError;

  return (
    <div
      className={`relative mx-auto w-[268px] sm:w-[284px] rounded-[38px] p-[9px] bg-gradient-to-b from-[#213B2B] via-[#0F1B14] to-[#0A130E] shadow-[0_32px_70px_-20px_rgba(0,0,0,0.88),inset_0_1px_0_rgba(255,255,255,0.16)] border border-white/15 ${className}`}
    >
      {/* Inner Android Display Viewport matched to 720x1560 (6:13) native screen ratio */}
      <div className="relative aspect-[720/1560] w-full rounded-[29px] bg-[#07100C] overflow-hidden border border-white/8 flex flex-col">
        {showScreenshot ? (
          <img
            key={screen.screenshotUrl ?? screen.id}
            src={screen.screenshotUrl}
            alt={`FoXus ${screen.title} Android app screenshot`}
            className="w-full h-full object-contain object-center bg-[#07100C] block select-none"
            loading={priorityImage ? 'eager' : 'lazy'}
            decoding="async"
            draggable={false}
            referrerPolicy="no-referrer"
            onError={() => setImgError(true)}
          />
        ) : (
          <div className="flex flex-1 flex-col items-center justify-center p-6 text-center text-[#A5AEA8]">
            <p className="font-display text-sm font-semibold text-[#F5F7F4]">{screen.title}</p>
            <p className="mt-1 text-xs">FoXus Study OS Preview</p>
          </div>
        )}
      </div>
    </div>
  );
};
