import React from 'react';

export type FloralCornerPosition = 'top-left' | 'top-right' | 'bottom-left' | 'bottom-right';

interface FloralCornerProps {
  position: FloralCornerPosition;
  className?: string;
  tone?: 'ivory' | 'blush';
}

/**
 * Hand-crafted botanical watercolor-inspired SVG floral corner arrangement.
 * Soft blush pink roses, peach buds, ivory blossoms, and muted sage eucalyptus leaves.
 */
export const FloralCorner: React.FC<FloralCornerProps> = ({
  position,
  className = '',
  tone = 'ivory',
}) => {
  const positionClasses: Record<FloralCornerPosition, string> = {
    'top-left': 'top-0 left-0',
    'top-right': 'top-0 right-0 -scale-x-100',
    'bottom-left': 'bottom-0 left-0 -scale-y-100',
    'bottom-right': 'bottom-0 right-0 -scale-x-100 -scale-y-100',
  };

  const uid = `floral-${position}-${tone}`;
  const isBlushSurface = tone === 'blush';

  const roseOuter = isBlushSurface ? '#FDF8F4' : '#E7AEBE';
  const roseInner = isBlushSurface ? '#F4D8E0' : '#C78391';
  const peachMain = isBlushSurface ? '#F9EAE2' : '#F0C7B5';
  const creamBloom = isBlushSurface ? '#FFFFFF' : '#FBF5EA';
  const leafPrimary = isBlushSurface ? '#E7EFE5' : '#96A690';
  const leafSecondary = isBlushSurface ? '#D3DFCF' : '#B4C2AE';
  const stemStroke = isBlushSurface ? '#EFE6DE' : '#7E8E78';

  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none select-none absolute z-0 overflow-visible ${positionClasses[position]} ${className}`}
    >
      <svg
        viewBox="0 0 280 280"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="w-36 h-36 sm:w-48 sm:h-48 md:w-60 md:h-60 lg:w-68 lg:h-68 animate-gentle-sway opacity-90"
      >
        <defs>
          <radialGradient id={`${uid}-rose`} cx="45%" cy="45%" r="55%">
            <stop offset="0%" stopColor={roseInner} stopOpacity="0.95" />
            <stop offset="65%" stopColor={roseOuter} stopOpacity="0.9" />
            <stop offset="100%" stopColor={creamBloom} stopOpacity="0.85" />
          </radialGradient>
          <radialGradient id={`${uid}-peach`} cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor={peachMain} stopOpacity="0.95" />
            <stop offset="100%" stopColor={creamBloom} stopOpacity="0.8" />
          </radialGradient>
          <linearGradient id={`${uid}-leaf`} x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor={leafPrimary} stopOpacity="0.9" />
            <stop offset="100%" stopColor={leafSecondary} stopOpacity="0.7" />
          </linearGradient>
        </defs>

        {/* Graceful botanical stems extending down and across */}
        <path
          d="M12 18 C55 48, 118 42, 224 22"
          stroke={stemStroke}
          strokeWidth="1.2"
          strokeLinecap="round"
          opacity="0.65"
        />
        <path
          d="M16 14 C46 78, 42 142, 24 236"
          stroke={stemStroke}
          strokeWidth="1.2"
          strokeLinecap="round"
          opacity="0.65"
        />
        <path
          d="M36 42 C86 68, 128 84, 174 74"
          stroke={stemStroke}
          strokeWidth="1"
          strokeLinecap="round"
          opacity="0.55"
        />
        <path
          d="M42 46 C64 102, 74 148, 62 192"
          stroke={stemStroke}
          strokeWidth="1"
          strokeLinecap="round"
          opacity="0.55"
        />

        {/* Muted sage eucalyptus leaves along horizontal branch */}
        <g fill={`url(#${uid}-leaf)`}>
          <path d="M132 36 C142 18, 166 15, 176 26 C162 38, 144 42, 132 36 Z" opacity="0.82" />
          <path d="M166 31 C178 16, 202 15, 212 24 C198 34, 180 37, 166 31 Z" opacity="0.72" />
          <path d="M188 27 C202 28, 220 38, 228 48 C210 47, 196 39, 188 27 Z" opacity="0.66" />
          <path d="M112 52 C126 52, 148 62, 156 75 C138 76, 120 66, 112 52 Z" opacity="0.75" />
          <path d="M144 74 C158 64, 178 65, 188 74 C174 82, 156 82, 144 74 Z" opacity="0.62" />

          {/* Vertical branch leaves */}
          <path d="M36 130 C18 142, 14 166, 24 176 C36 164, 42 146, 36 130 Z" opacity="0.82" />
          <path d="M31 168 C16 182, 15 206, 24 218 C34 202, 37 184, 31 168 Z" opacity="0.7" />
          <path d="M38 184 C42 198, 52 216, 62 224 C60 206, 52 192, 38 184 Z" opacity="0.64" />
          <path d="M52 114 C56 128, 66 148, 78 156 C78 138, 68 122, 52 114 Z" opacity="0.76" />
          <path d="M72 78 C92 78, 114 90, 122 106 C102 106, 84 96, 72 78 Z" opacity="0.68" />
        </g>

        {/* Secondary Peach Peony (Right of corner) */}
        <g transform="translate(106, 36)">
          <ellipse cx="0" cy="-14" rx="13" ry="10" fill={creamBloom} opacity="0.92" />
          <ellipse cx="14" cy="-3" rx="13" ry="10" transform="rotate(35 14 -3)" fill={peachMain} opacity="0.86" />
          <ellipse cx="9" cy="12" rx="12" ry="9" transform="rotate(75 9 12)" fill={creamBloom} opacity="0.9" />
          <ellipse cx="-10" cy="10" rx="12" ry="9" transform="rotate(-50 -10 10)" fill={peachMain} opacity="0.85" />
          <ellipse cx="-14" cy="-5" rx="12" ry="9" transform="rotate(-15 -14 -5)" fill={creamBloom} opacity="0.92" />
          <circle cx="0" cy="0" r="11" fill={`url(#${uid}-peach)`} />
          <path
            d="M-5 -2 C-2 -6, 5 -5, 6 0 C6 5, -2 7, -6 3 C-8 0, -4 -3, 0 -2"
            stroke={roseInner}
            strokeWidth="1"
            strokeLinecap="round"
            opacity="0.55"
          />
        </g>

        {/* Secondary Cream Blossom (Below corner) */}
        <g transform="translate(38, 108)">
          <ellipse cx="0" cy="-13" rx="12" ry="9" fill={creamBloom} opacity="0.94" />
          <ellipse cx="13" cy="-2" rx="12" ry="9" transform="rotate(40 13 -2)" fill={peachMain} opacity="0.82" />
          <ellipse cx="8" cy="12" rx="11" ry="8" transform="rotate(80 8 12)" fill={creamBloom} opacity="0.9" />
          <ellipse cx="-10" cy="9" rx="11" ry="8" transform="rotate(-45 -10 9)" fill={peachMain} opacity="0.82" />
          <ellipse cx="-13" cy="-4" rx="11" ry="8" transform="rotate(-18 -13 -4)" fill={creamBloom} opacity="0.92" />
          <circle cx="0" cy="0" r="10" fill={`url(#${uid}-peach)`} />
          <circle cx="0" cy="0" r="3" fill={roseInner} opacity="0.55" />
        </g>

        {/* Hero Blush Rose at Corner Focal Point */}
        <g transform="translate(46, 46)">
          {/* Outer delicate petals */}
          <ellipse cx="-18" cy="-14" rx="19" ry="14" transform="rotate(-35 -18 -14)" fill={roseOuter} opacity="0.88" />
          <ellipse cx="14" cy="-20" rx="18" ry="14" transform="rotate(24 14 -20)" fill={creamBloom} opacity="0.94" />
          <ellipse cx="24" cy="4" rx="19" ry="14" transform="rotate(68 24 4)" fill={roseOuter} opacity="0.88" />
          <ellipse cx="6" cy="24" rx="18" ry="14" transform="rotate(115 6 24)" fill={peachMain} opacity="0.86" />
          <ellipse cx="-20" cy="14" rx="19" ry="14" transform="rotate(-118 -20 14)" fill={creamBloom} opacity="0.92" />

          {/* Mid layered rose petals */}
          <ellipse cx="0" cy="-13" rx="14" ry="11" fill={roseOuter} opacity="0.95" />
          <ellipse cx="13" cy="2" rx="14" ry="11" transform="rotate(55 13 2)" fill={roseInner} opacity="0.65" />
          <ellipse cx="-4" cy="13" rx="14" ry="11" transform="rotate(120 -4 13)" fill={roseOuter} opacity="0.92" />
          <ellipse cx="-13" cy="-1" rx="14" ry="11" transform="rotate(-55 -13 -1)" fill={roseOuter} opacity="0.92" />

          {/* Inner spiral heart */}
          <circle cx="0" cy="0" r="13" fill={`url(#${uid}-rose)`} />
          <path
            d="M-7 -3 C-4 -9, 6 -9, 8 -1 C10 6, 1 11, -6 6 C-11 2, -6 -5, 0 -4 C4 -3, 5 2, 1 4 C-2 5, -4 2, -2 0"
            stroke={isBlushSurface ? '#C78391' : '#9B5666'}
            strokeWidth="1.2"
            strokeLinecap="round"
            opacity="0.6"
          />
        </g>

        {/* Delicate small rosebuds & baby's breath accents */}
        <g>
          <ellipse cx="164" cy="52" rx="7" ry="5" transform="rotate(-25 164 52)" fill={roseOuter} opacity="0.88" />
          <ellipse cx="168" cy="50" rx="4" ry="3" transform="rotate(-25 168 50)" fill={roseInner} opacity="0.7" />
          <ellipse cx="52" cy="166" rx="7" ry="5" transform="rotate(65 52 166)" fill={roseOuter} opacity="0.88" />
          <ellipse cx="54" cy="170" rx="4" ry="3" transform="rotate(65 54 170)" fill={roseInner} opacity="0.7" />

          {/* Tiny cream blossoms / gypsophila */}
          <circle cx="196" cy="36" r="3.2" fill={creamBloom} opacity="0.92" />
          <circle cx="206" cy="42" r="2.4" fill={creamBloom} opacity="0.85" />
          <circle cx="144" cy="86" r="2.8" fill={creamBloom} opacity="0.88" />
          <circle cx="88" cy="128" r="2.8" fill={creamBloom} opacity="0.88" />
          <circle cx="42" cy="204" r="3" fill={creamBloom} opacity="0.9" />
          <circle cx="48" cy="214" r="2.2" fill={creamBloom} opacity="0.82" />
        </g>
      </svg>
    </div>
  );
};
