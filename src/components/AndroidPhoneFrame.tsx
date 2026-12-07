import React, { useEffect, useState } from 'react';
import {
  Check,
  Clock,
  Pause,
  Play,
  ShieldCheck,
  TreePine,
  Users,
} from 'lucide-react';
import { BRAND, ScreenId, ShowcaseScreen } from '../config/foxusContent';

interface AndroidPhoneFrameProps {
  screen: ShowcaseScreen;
  className?: string;
  priorityImage?: boolean;
}

const PRESET_MINUTES = [25, 50] as const;

const PreviewScreenContent: React.FC<{ screenId: ScreenId }> = ({ screenId }) => {
  const [selectedPreset, setSelectedPreset] = useState<number>(25);
  const [timerRunning, setTimerRunning] = useState<boolean>(false);
  const [secondsLeft, setSecondsLeft] = useState<number>(25 * 60);
  const [checkedTasks, setCheckedTasks] = useState<Record<string, boolean>>({
    t1: true,
    t2: false,
    t3: false,
  });

  useEffect(() => {
    setSecondsLeft(selectedPreset * 60);
    setTimerRunning(false);
  }, [selectedPreset]);

  useEffect(() => {
    if (!timerRunning || screenId !== 'focus-session') return;
    const id = window.setInterval(() => {
      setSecondsLeft((prev) => (prev > 0 ? prev - 1 : 0));
    }, 1000);
    return () => window.clearInterval(id);
  }, [timerRunning, screenId]);

  const mins = String(Math.floor(secondsLeft / 60)).padStart(2, '0');
  const secs = String(secondsLeft % 60).padStart(2, '0');

  if (screenId === 'home') {
    return (
      <div className="flex flex-col h-full justify-between text-[#F5F7F4]">
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-[11px] text-[#A5AEA8]">Good evening</p>
              <p className="font-display text-base font-bold tracking-tight">Daily Focus Hub</p>
            </div>
            <img
              src={BRAND.logoPath}
              alt="FoXus"
              className="w-8 h-8 rounded-lg object-cover border border-[#8DEB75]/20"
              referrerPolicy="no-referrer"
            />
          </div>

          <div className="rounded-2xl bg-[#0D2116]/90 border border-[#8DEB75]/20 p-3.5 space-y-2.5">
            <div className="flex items-center justify-between text-[11px] text-[#A5AEA8]">
              <span>Active Study Goal</span>
              <span className="text-[#8DEB75] font-medium tabular-nums">1h 40m / 2h</span>
            </div>
            <p className="font-display text-sm font-semibold">Organic Chemistry · Ch. 6</p>
            <div className="h-1.5 w-full rounded-full bg-[#07100C] overflow-hidden">
              <div className="h-full w-4/5 rounded-full bg-gradient-to-r from-[#8DEB75] to-[#A6FF62]" />
            </div>
          </div>

          <div className="grid grid-cols-2 gap-2.5">
            <div className="rounded-xl bg-[#0B1912] border border-white/10 p-3">
              <p className="text-[10px] text-[#A5AEA8]">Sessions Today</p>
              <p className="font-display text-lg font-bold mt-0.5 tabular-nums">4</p>
            </div>
            <div className="rounded-xl bg-[#0B1912] border border-white/10 p-3">
              <p className="text-[10px] text-[#A5AEA8]">Trees Planted</p>
              <p className="font-display text-lg font-bold text-[#8DEB75] mt-0.5 tabular-nums">4</p>
            </div>
          </div>

          <div className="rounded-xl bg-[#0B1912] border border-white/10 p-3 space-y-2">
            <div className="flex items-center justify-between">
              <span className="text-xs font-medium">Distraction Controls</span>
              <ShieldCheck className="w-3.5 h-3.5 text-[#8DEB75]" />
            </div>
            <p className="text-[11px] text-[#A5AEA8] leading-snug">
              Social & video apps paused during focus sessions.
            </p>
          </div>
        </div>

        <div className="rounded-xl bg-[#8DEB75] text-[#07100C] py-2.5 px-3 flex items-center justify-center gap-2 font-semibold text-xs">
          <Play className="w-3.5 h-3.5 fill-current" />
          <span>Start Focus Session</span>
        </div>
      </div>
    );
  }

  if (screenId === 'focus-session') {
    const progress = 1 - secondsLeft / (selectedPreset * 60);
    const radius = 56;
    const circumference = 2 * Math.PI * radius;
    const strokeDashoffset = circumference * (1 - Math.max(0.08, progress));

    return (
      <div className="flex flex-col h-full justify-between text-[#F5F7F4]">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-[11px] text-[#A5AEA8]">Pomodoro Mode</p>
            <p className="font-display text-sm font-bold">Linear Algebra</p>
          </div>
          <div className="flex items-center gap-1 bg-[#0B1912] border border-white/10 rounded-lg p-0.5">
            {PRESET_MINUTES.map((preset) => (
              <button
                key={preset}
                type="button"
                onClick={() => setSelectedPreset(preset)}
                className={`px-2 py-1 text-[10px] font-medium rounded-md transition-colors ${
                  selectedPreset === preset
                    ? 'bg-[#8DEB75] text-[#07100C]'
                    : 'text-[#A5AEA8] hover:text-[#F5F7F4]'
                }`}
              >
                {preset}m
              </button>
            ))}
          </div>
        </div>

        <div className="flex flex-col items-center justify-center my-2">
          <div className="relative w-36 h-36 flex items-center justify-center">
            <svg className="w-full h-full -rotate-90" viewBox="0 0 132 132">
              <circle
                cx="66"
                cy="66"
                r={radius}
                stroke="rgba(245, 247, 244, 0.1)"
                strokeWidth="7"
                fill="none"
              />
              <circle
                cx="66"
                cy="66"
                r={radius}
                stroke="#8DEB75"
                strokeWidth="7"
                strokeLinecap="round"
                fill="none"
                strokeDasharray={circumference}
                strokeDashoffset={strokeDashoffset}
                className="transition-[stroke-dashoffset] duration-300"
              />
            </svg>
            <div className="absolute inset-0 flex flex-col items-center justify-center">
              <span className="font-display text-3xl font-bold tracking-tight tabular-nums">
                {mins}:{secs}
              </span>
              <span className="text-[10px] text-[#8DEB75] mt-0.5">
                {timerRunning ? 'Growing Cedar' : 'Ready to Focus'}
              </span>
            </div>
          </div>
        </div>

        <div className="space-y-2.5">
          <div className="flex items-center justify-between rounded-xl bg-[#0B1912] border border-white/10 px-3 py-2 text-[11px]">
            <span className="text-[#A5AEA8]">App Blocking</span>
            <span className="text-[#8DEB75] font-medium">Protected</span>
          </div>
          <button
            type="button"
            onClick={() => setTimerRunning((v) => !v)}
            className="w-full rounded-xl bg-[#8DEB75] hover:bg-[#A6FF62] text-[#07100C] py-2.5 px-3 flex items-center justify-center gap-2 font-semibold text-xs transition-colors"
          >
            {timerRunning ? (
              <>
                <Pause className="w-3.5 h-3.5 fill-current" />
                <span>Pause Preview</span>
              </>
            ) : (
              <>
                <Play className="w-3.5 h-3.5 fill-current" />
                <span>Try Timer Preview</span>
              </>
            )}
          </button>
        </div>
      </div>
    );
  }

  if (screenId === 'my-forest') {
    const plotHeights = [36, 48, 42, 54, 46, 38, 52, 44, 58];
    return (
      <div className="flex flex-col h-full justify-between text-[#F5F7F4]">
        <div>
          <div className="flex items-center justify-between">
            <div>
              <p className="text-[11px] text-[#A5AEA8]">This Week</p>
              <p className="font-display text-base font-bold">My Forest</p>
            </div>
            <span className="text-xs font-semibold text-[#8DEB75] tabular-nums">18 Trees</span>
          </div>

          <div className="mt-4 rounded-2xl bg-gradient-to-b from-[#0A2617] to-[#08150E] border border-[#8DEB75]/20 p-4">
            <div className="grid grid-cols-3 gap-3 items-end justify-items-center py-3">
              {plotHeights.map((height, idx) => (
                <div key={idx} className="flex flex-col items-center">
                  <TreePine
                    style={{ height: `${height * 0.65}px`, width: `${height * 0.65}px` }}
                    className={idx % 2 === 0 ? 'text-[#8DEB75]' : 'text-[#A6FF62]/85'}
                  />
                  <div className="w-7 h-1.5 rounded-full bg-[#062D19] mt-1" />
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="rounded-xl bg-[#0B1912] border border-white/10 p-3 space-y-1">
          <div className="flex items-center justify-between text-xs">
            <span className="font-medium">Forest Health</span>
            <span className="text-[#8DEB75] tabular-nums">7-Day Streak</span>
          </div>
          <p className="text-[11px] text-[#A5AEA8]">
            Each finished session adds a healthy tree to your grove.
          </p>
        </div>
      </div>
    );
  }

  if (screenId === 'study-planner') {
    const tasks = [
      { id: 't1', subject: 'Physics', title: 'Electromagnetism problem set', time: '45m' },
      { id: 't2', subject: 'Biology', title: 'Cell respiration notes review', time: '25m' },
      { id: 't3', subject: 'Calculus', title: 'Integration practice sheet', time: '50m' },
    ];
    return (
      <div className="flex flex-col h-full justify-between text-[#F5F7F4]">
        <div>
          <div className="flex items-center justify-between">
            <div>
              <p className="text-[11px] text-[#A5AEA8]">Schedule</p>
              <p className="font-display text-base font-bold">Study Planner</p>
            </div>
            <Clock className="w-4 h-4 text-[#8DEB75]" />
          </div>

          <div className="mt-3.5 space-y-2.5">
            {tasks.map((task) => {
              const checked = !!checkedTasks[task.id];
              return (
                <button
                  key={task.id}
                  type="button"
                  onClick={() =>
                    setCheckedTasks((prev) => ({ ...prev, [task.id]: !prev[task.id] }))
                  }
                  className="w-full text-left rounded-xl bg-[#0B1912] border border-white/10 hover:border-[#8DEB75]/30 p-3 flex items-start gap-2.5 transition-colors"
                >
                  <span
                    className={`mt-0.5 w-4 h-4 rounded-md border flex items-center justify-center shrink-0 transition-colors ${
                      checked
                        ? 'bg-[#8DEB75] border-[#8DEB75] text-[#07100C]'
                        : 'border-white/25'
                    }`}
                  >
                    {checked && <Check className="w-3 h-3 stroke-[2.5]" />}
                  </span>
                  <div className="min-w-0 flex-1">
                    <p
                      className={`text-xs font-medium leading-snug ${
                        checked ? 'line-through text-[#A5AEA8]' : 'text-[#F5F7F4]'
                      }`}
                    >
                      {task.title}
                    </p>
                    <p className="text-[10px] text-[#A5AEA8] mt-1">
                      {task.subject} · {task.time}
                    </p>
                  </div>
                </button>
              );
            })}
          </div>
        </div>

        <div className="text-[11px] text-[#A5AEA8] flex items-center justify-between border-t border-white/10 pt-2.5">
          <span>Tap a task to preview</span>
          <span className="text-[#8DEB75] font-medium tabular-nums">
            {Object.values(checkedTasks).filter(Boolean).length}/3 Done
          </span>
        </div>
      </div>
    );
  }

  if (screenId === 'statistics') {
    const bars = [
      { day: 'M', pct: 55 },
      { day: 'T', pct: 78 },
      { day: 'W', pct: 48 },
      { day: 'T', pct: 92 },
      { day: 'F', pct: 68 },
      { day: 'S', pct: 85 },
      { day: 'S', pct: 40 },
    ];
    return (
      <div className="flex flex-col h-full justify-between text-[#F5F7F4]">
        <div>
          <p className="text-[11px] text-[#A5AEA8]">Weekly Summary</p>
          <p className="font-display text-base font-bold">Focus Statistics</p>

          <div className="mt-3 rounded-2xl bg-[#0B1912] border border-white/10 p-3.5">
            <div className="flex items-baseline justify-between mb-3">
              <span className="font-display text-2xl font-bold tabular-nums">14h 20m</span>
              <span className="text-[11px] text-[#8DEB75]">Weekly Focus</span>
            </div>
            <div className="grid grid-cols-7 gap-1.5 items-end h-24 pt-2">
              {bars.map((bar, i) => (
                <div key={i} className="flex flex-col items-center h-full justify-end gap-1.5">
                  <div
                    style={{ height: `${bar.pct}%` }}
                    className={`w-full rounded-t-md ${
                      bar.pct > 80
                        ? 'bg-gradient-to-t from-[#8DEB75] to-[#A6FF62]'
                        : 'bg-[#8DEB75]/45'
                    }`}
                  />
                  <span className="text-[9px] text-[#A5AEA8]">{bar.day}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="mt-3 space-y-2 text-[11px]">
            <div className="flex items-center justify-between">
              <span className="text-[#A5AEA8]">Organic Chemistry</span>
              <span className="font-medium tabular-nums">6h 10m</span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-[#A5AEA8]">Linear Algebra</span>
              <span className="font-medium tabular-nums">4h 45m</span>
            </div>
          </div>
        </div>

        <div className="text-[11px] text-[#A5AEA8] border-t border-white/10 pt-2.5 flex justify-between">
          <span>Consistency</span>
          <span className="text-[#8DEB75] tabular-nums">7 Days</span>
        </div>
      </div>
    );
  }

  // Profile screen
  return (
    <div className="flex flex-col h-full justify-between text-[#F5F7F4]">
      <div className="space-y-3.5">
        <div className="flex items-center gap-3">
          <div className="w-11 h-11 rounded-2xl bg-[#0E2618] border border-[#8DEB75]/30 flex items-center justify-center font-display font-bold text-[#8DEB75]">
            FX
          </div>
          <div>
            <p className="font-display text-sm font-bold">Student Profile</p>
            <p className="text-[11px] text-[#A5AEA8]">Focus · Study · Grow</p>
          </div>
        </div>

        <div className="rounded-xl bg-[#0B1912] border border-white/10 p-3 space-y-2">
          <div className="flex items-center justify-between text-xs">
            <span className="font-medium flex items-center gap-1.5">
              <Users className="w-3.5 h-3.5 text-[#8DEB75]" />
              <span>Focus Groups</span>
            </span>
            <span className="text-[10px] text-[#8DEB75]">Active</span>
          </div>
          <p className="text-[11px] text-[#A5AEA8]">
            Study alongside peers in shared focus rooms.
          </p>
        </div>

        <div className="rounded-xl bg-[#0B1912] border border-white/10 p-3 space-y-2">
          <div className="flex items-center justify-between text-xs">
            <span className="font-medium flex items-center gap-1.5">
              <ShieldCheck className="w-3.5 h-3.5 text-[#8DEB75]" />
              <span>Distraction Controls</span>
            </span>
            <span className="text-[10px] text-[#A5AEA8]">Android</span>
          </div>
          <p className="text-[11px] text-[#A5AEA8]">
            Configure blocked apps during study sessions.
          </p>
        </div>
      </div>

      <p className="text-[10px] text-[#A5AEA8] text-center">
        FoXus Android Experience
      </p>
    </div>
  );
};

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
      className={`relative mx-auto w-[268px] sm:w-[284px] rounded-[38px] p-[9px] bg-gradient-to-b from-[#1E3326] via-[#0F1B14] to-[#0A130E] shadow-[0_32px_70px_-20px_rgba(0,0,0,0.85)] border border-white/15 ${className}`}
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
          <>
            {/* Fallback Status Bar + Punch-hole Camera when no screenshot is set */}
            <div className="relative z-10 flex items-center justify-between px-5 pt-3 pb-2 text-[10px] font-medium text-[#A5AEA8] shrink-0 bg-[#07100C]/85">
              <span className="tabular-nums">9:41</span>
              <span
                aria-hidden="true"
                className="w-2.5 h-2.5 rounded-full bg-[#020503] ring-1 ring-white/15"
              />
              <span>UI Preview</span>
            </div>

            <div className="relative flex-1 overflow-hidden">
              <div className="h-full p-4 bg-gradient-to-b from-[#07100C] via-[#09160F] to-[#062D19]/35">
                <PreviewScreenContent screenId={screen.id} />
              </div>
            </div>

            <div className="py-2 flex justify-center bg-[#07100C]/90 shrink-0">
              <div className="w-20 h-1 rounded-full bg-white/25" />
            </div>
          </>
        )}
      </div>
    </div>
  );
};
