import type React from 'react';

interface GardenVinesProps {
  className?: string;
  opacityClass?: string;
  zClass?: string;
}

/**
 * Lightweight inline SVG corner botanical rose vines inspired by LOVE.J 2's garden.js,
 * styled in deep oxblood burgundy leaves with subtle antique gold rosebud accents.
 */
export function GardenVines({
  className = '',
  opacityClass = 'opacity-45',
  zClass = 'z-[1]',
}: GardenVinesProps) {
  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none absolute inset-x-0 top-0 overflow-hidden h-52 ${zClass} ${opacityClass} ${className}`}
    >
      {/* Left swaying vine */}
      <svg
        viewBox="0 0 180 180"
        className="absolute -left-4 -top-2 w-32 h-32 branch-sway drop-shadow-[0_6px_10px_rgba(0,0,0,0.55)]"
        style={{ '--sway-dur': '8.2s' } as React.CSSProperties}
      >
        <path
          d="M-8,12 C32,18 68,48 92,98 C108,130 124,148 148,162"
          fill="none"
          stroke="#5A1527"
          strokeWidth="3"
          strokeLinecap="round"
        />
        <path
          d="M36,28 C20,42 18,62 32,74 C44,62 46,42 36,28 Z"
          fill="#4B101F"
          stroke="#CFA96E"
          strokeOpacity="0.35"
          strokeWidth="0.8"
        />
        <path
          d="M66,54 C84,48 102,56 108,74 C90,78 74,70 66,54 Z"
          fill="#6E162C"
          stroke="#CFA96E"
          strokeOpacity="0.3"
          strokeWidth="0.8"
        />
        <path
          d="M84,88 C68,98 62,118 76,132 C90,120 94,102 84,88 Z"
          fill="#3E0C19"
          stroke="#CFA96E"
          strokeOpacity="0.28"
          strokeWidth="0.8"
        />
        {/* Tiny antique gold rosebuds */}
        <circle cx="48" cy="36" r="5" fill="#96223E" stroke="#E7CEA0" strokeOpacity="0.55" strokeWidth="1" />
        <circle cx="95" cy="100" r="6" fill="#7A1830" stroke="#CFA96E" strokeOpacity="0.6" strokeWidth="1" />
        <circle cx="142" cy="158" r="4" fill="#CFA96E" fillOpacity="0.72" />
      </svg>

      {/* Right swaying vine (mirrored) */}
      <svg
        viewBox="0 0 180 180"
        className="absolute -right-4 -top-2 w-32 h-32 branch-sway-right drop-shadow-[0_6px_10px_rgba(0,0,0,0.55)]"
        style={{ '--sway-dur': '9.4s' } as React.CSSProperties}
      >
        <path
          d="M188,10 C146,18 112,48 86,98 C70,130 56,148 34,160"
          fill="none"
          stroke="#5A1527"
          strokeWidth="3"
          strokeLinecap="round"
        />
        <path
          d="M144,28 C160,42 162,62 148,74 C136,62 134,42 144,28 Z"
          fill="#4B101F"
          stroke="#CFA96E"
          strokeOpacity="0.35"
          strokeWidth="0.8"
        />
        <path
          d="M114,54 C96,48 78,56 72,74 C90,78 106,70 114,54 Z"
          fill="#6E162C"
          stroke="#CFA96E"
          strokeOpacity="0.3"
          strokeWidth="0.8"
        />
        <path
          d="M96,88 C112,98 118,118 104,132 C90,120 86,102 96,88 Z"
          fill="#3E0C19"
          stroke="#CFA96E"
          strokeOpacity="0.28"
          strokeWidth="0.8"
        />
        <circle cx="132" cy="36" r="5" fill="#96223E" stroke="#E7CEA0" strokeOpacity="0.55" strokeWidth="1" />
        <circle cx="85" cy="100" r="6" fill="#7A1830" stroke="#CFA96E" strokeOpacity="0.6" strokeWidth="1" />
        <circle cx="40" cy="156" r="4" fill="#CFA96E" fillOpacity="0.72" />
      </svg>
    </div>
  );
}
