import React from 'react';

/**
 * Custom vector emblem & wordmark for LD-56 Knights Fencing.
 * Combines a heraldic knight shield with three architectural fence pickets.
 */
export default function Logo({ variant = 'dark', showLocation = true, compact = false }) {
  const isLight = variant === 'light';

  return (
    <div className="inline-flex items-center gap-2 sm:gap-3 min-w-0 select-none">
      {/* Vector Shield + Fence Picket Mark */}
      <div
        className={`relative flex items-center justify-center rounded-xl shadow-sm shrink-0 ${
          compact ? 'w-9 h-9' : 'w-9 h-9 sm:w-12 sm:h-12'
        } ${isLight ? 'bg-white/10 ring-1 ring-white/20' : 'bg-[#123228] ring-1 ring-[#C6933A]/40'}`}
      >
        <svg
          viewBox="0 0 64 64"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="w-7 h-7 sm:w-9 sm:h-9"
          aria-hidden="true"
        >
          <path
            d="M32 6L52 14.5V31C52 43.9 43.2 54.1 32 58C20.8 54.1 12 43.9 12 31V14.5L32 6Z"
            fill="#173F32"
            stroke="#C6933A"
            strokeWidth="2.5"
          />
          {/* Left Picket */}
          <path d="M21.5 25L24.5 20.5L27.5 25V44H21.5V25Z" fill="#FAF8F4" />
          {/* Center Knight Crest Picket */}
          <path d="M29 21.5L32 16.5L35 21.5V47H29V21.5Z" fill="#D4A853" />
          {/* Right Picket */}
          <path d="M36.5 25L39.5 20.5L42.5 25V44H36.5V25Z" fill="#FAF8F4" />
          {/* Horizontal Rails */}
          <rect x="18.5" y="29.5" width="27" height="3" rx="1.5" fill="#C6933A" />
          <rect x="18.5" y="37.5" width="27" height="3" rx="1.5" fill="#C6933A" />
        </svg>
      </div>

      {/* Wordmark Lockup */}
      <div className="flex flex-col leading-none min-w-0">
        <div className="flex items-center gap-1.5">
          <span
            className={`inline-flex items-center px-1.5 py-0.5 rounded text-[9px] sm:text-[10px] font-bold tracking-wider uppercase shrink-0 ${
              isLight
                ? 'bg-[#D4A853] text-[#123228]'
                : 'bg-[#123228] text-[#D4A853]'
            }`}
          >
            LD-56
          </span>
          <span
            className={`font-display font-extrabold tracking-tight whitespace-nowrap ${
              compact ? 'text-sm sm:text-base' : 'text-sm sm:text-lg'
            } ${isLight ? 'text-white' : 'text-[#123228]'}`}
          >
            Knights Fencing
          </span>
        </div>
        {showLocation && (
          <span
            className={`mt-1 text-[10px] sm:text-[11px] font-medium tracking-wide whitespace-nowrap ${
              isLight ? 'text-stone-300' : 'text-[#5B6661]'
            }`}
          >
            Knightdale, NC<span className="hidden sm:inline"> • Privacy &amp; HOA Experts</span>
          </span>
        )}
      </div>
    </div>
  );
}
