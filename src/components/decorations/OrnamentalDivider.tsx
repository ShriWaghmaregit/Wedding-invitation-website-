import React from 'react';

interface OrnamentalDividerProps {
  className?: string;
  tone?: 'ivory' | 'blush' | 'crimson';
  compact?: boolean;
}

export const OrnamentalDivider: React.FC<OrnamentalDividerProps> = ({
  className = '',
  tone = 'ivory',
  compact = false,
}) => {
  const lineColor =
    tone === 'ivory'
      ? '#D9D0C5'
      : tone === 'blush'
        ? 'rgba(255,255,255,0.55)'
        : 'rgba(255,255,255,0.4)';
  const accentColor =
    tone === 'ivory' ? '#C78391' : tone === 'blush' ? '#FFFFFF' : '#F8DCE4';

  return (
    <div
      aria-hidden="true"
      className={`flex items-center justify-center gap-3 ${compact ? 'my-4' : 'my-6'} ${className}`}
    >
      <span
        className={`h-px ${compact ? 'w-12 sm:w-16' : 'w-16 sm:w-24'}`}
        style={{ backgroundColor: lineColor }}
      />
      <svg
        viewBox="0 0 44 16"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="w-10 h-4 shrink-0"
      >
        <path
          d="M2 8 C8 3, 14 3, 18 8 C14 13, 8 13, 2 8 Z"
          stroke={accentColor}
          strokeWidth="1"
          opacity="0.7"
        />
        <path
          d="M42 8 C36 3, 30 3, 26 8 C30 13, 36 13, 42 8 Z"
          stroke={accentColor}
          strokeWidth="1"
          opacity="0.7"
        />
        <path
          d="M22 2.5 L26 8 L22 13.5 L18 8 Z"
          fill={accentColor}
          opacity="0.9"
        />
      </svg>
      <span
        className={`h-px ${compact ? 'w-12 sm:w-16' : 'w-16 sm:w-24'}`}
        style={{ backgroundColor: lineColor }}
      />
    </div>
  );
};
