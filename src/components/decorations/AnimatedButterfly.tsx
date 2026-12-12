import React from 'react';

interface AnimatedButterflyProps {
  className?: string;
  size?: number;
  tone?: 'rose' | 'ivory';
  delaySeconds?: number;
}

export const AnimatedButterfly: React.FC<AnimatedButterflyProps> = ({
  className = '',
  size = 34,
  tone = 'rose',
  delaySeconds = 0,
}) => {
  const wingPrimary = tone === 'rose' ? '#D995AC' : '#FFF8F4';
  const wingSecondary = tone === 'rose' ? '#F0C7B5' : '#F4D8E0';
  const bodyStroke = tone === 'rose' ? '#8A7D78' : '#C78391';

  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none select-none animate-butterfly-drift ${className}`}
      style={{ animationDelay: `${delaySeconds}s` }}
    >
      <svg
        width={size}
        height={size}
        viewBox="0 0 48 48"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="overflow-visible"
      >
        <g
          className="animate-butterfly-wings"
          style={{ animationDelay: `${delaySeconds * 0.3}s` }}
        >
          {/* Upper Left Wing */}
          <path
            d="M23 23 C18 11, 6 8, 5 17 C4 23, 13 27, 23 25 Z"
            fill={wingPrimary}
            opacity="0.88"
          />
          {/* Lower Left Wing */}
          <path
            d="M23 25 C15 26, 9 32, 12 37 C15 41, 21 36, 23 28 Z"
            fill={wingSecondary}
            opacity="0.86"
          />
          {/* Upper Right Wing */}
          <path
            d="M25 23 C30 11, 42 8, 43 17 C44 23, 35 27, 25 25 Z"
            fill={wingPrimary}
            opacity="0.88"
          />
          {/* Lower Right Wing */}
          <path
            d="M25 25 C33 26, 39 32, 36 37 C33 41, 27 36, 25 28 Z"
            fill={wingSecondary}
            opacity="0.86"
          />
          {/* Wing veins */}
          <path
            d="M22 22 C16 17, 11 16, 9 18 M26 22 C32 17, 37 16, 39 18"
            stroke="#FAF8F2"
            strokeWidth="0.7"
            opacity="0.65"
          />
        </g>

        {/* Butterfly Body & Antennae */}
        <path
          d="M24 17 V32"
          stroke={bodyStroke}
          strokeWidth="1.4"
          strokeLinecap="round"
        />
        <path
          d="M23.5 17 C22 13, 19.5 11.5, 18 12"
          stroke={bodyStroke}
          strokeWidth="0.9"
          strokeLinecap="round"
        />
        <path
          d="M24.5 17 C26 13, 28.5 11.5, 30 12"
          stroke={bodyStroke}
          strokeWidth="0.9"
          strokeLinecap="round"
        />
      </svg>
    </div>
  );
};
