import React from 'react';

interface TimerRingProps {
  timer: number;
  totalDuration?: number;
  isDanger?: boolean;
}

export const TimerRing: React.FC<TimerRingProps> = ({ timer, totalDuration = 10 }) => {
  const radius = 42;
  const circumference = 2 * Math.PI * radius; // 263.89
  const progressRatio = Math.max(0, Math.min(1, timer / totalDuration));
  const strokeDashoffset = circumference * (1 - progressRatio);
  const isCritical = timer <= 3;

  return (
    <div className="flex flex-col items-center justify-center my-space-xs select-none">
      <div className={`relative w-28 h-28 flex items-center justify-center transition-transform ${isCritical ? 'scale-105' : ''}`}>
        <svg className="w-full h-full transform -rotate-90" viewBox="0 0 100 100">
          <defs>
            <linearGradient id="timerGrad" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor={isCritical ? '#ef4444' : '#6063ee'} />
              <stop offset="100%" stopColor={isCritical ? '#dc2626' : '#9c48ea'} />
            </linearGradient>
          </defs>

          {/* Background Track */}
          <circle
            cx="50"
            cy="50"
            r={radius}
            fill="none"
            stroke="currentColor"
            strokeWidth="5"
            className="text-surface-container"
          />

          {/* Dynamic Progress Circle */}
          <circle
            cx="50"
            cy="50"
            r={radius}
            fill="none"
            stroke="url(#timerGrad)"
            strokeWidth="5.5"
            strokeLinecap="round"
            strokeDasharray={circumference}
            strokeDashoffset={strokeDashoffset}
            className="transition-all duration-1000 ease-linear"
          />
        </svg>

        {/* Center Timer Display */}
        <div className="absolute inset-0 flex flex-col items-center justify-center text-center">
          <span
            className={`font-montserrat font-extrabold text-3xl leading-none tracking-tight transition-colors ${
              isCritical ? 'text-error animate-pulse' : 'text-on-surface'
            }`}
          >
            {timer}
          </span>
          <span className="font-montserrat font-bold text-[10px] text-on-surface-variant uppercase tracking-widest mt-0.5">
            sec
          </span>
        </div>
      </div>

      {/* Match Stakes Ribbon */}
      <div className="flex items-center gap-2 text-center mt-2 px-space-md py-1 bg-surface-container-low rounded-full shadow-sm">
        <span className="font-montserrat font-bold text-[11px] text-tertiary">
          +5 pts
        </span>
        <span className="text-outline text-[10px]">•</span>
        <span className="font-montserrat font-bold text-[11px] text-error">
          -5 pts
        </span>
        <span className="text-outline text-[10px]">•</span>
        <span className="font-montserrat font-semibold text-[11px] text-on-surface-variant">
          -7 pts time out
        </span>
      </div>
    </div>
  );
};
