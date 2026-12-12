import React from 'react';

interface FloatingPetalsProps {
  count?: number;
  tone?: 'blush-on-ivory' | 'ivory-on-blush';
  className?: string;
}

const PETAL_PRESETS = [
  { left: '6%', size: 15, duration: 13, delay: 0.4, opacity: 0.55 },
  { left: '16%', size: 12, duration: 16, delay: 3.1, opacity: 0.45 },
  { left: '28%', size: 17, duration: 14.5, delay: 1.8, opacity: 0.5 },
  { left: '41%', size: 13, duration: 17, delay: 5.2, opacity: 0.42 },
  { left: '54%', size: 16, duration: 12.5, delay: 2.4, opacity: 0.52 },
  { left: '67%', size: 12, duration: 15.5, delay: 6.1, opacity: 0.46 },
  { left: '78%', size: 15, duration: 13.8, delay: 0.9, opacity: 0.5 },
  { left: '89%', size: 14, duration: 16.4, delay: 4.3, opacity: 0.44 },
  { left: '94%', size: 11, duration: 18, delay: 7.4, opacity: 0.4 },
];

export const FloatingPetals: React.FC<FloatingPetalsProps> = ({
  count = 8,
  tone = 'ivory-on-blush',
  className = '',
}) => {
  const petals = PETAL_PRESETS.slice(0, Math.min(count, PETAL_PRESETS.length));

  const fillPrimary = tone === 'ivory-on-blush' ? '#FFF8F4' : '#E5A7B8';
  const fillSecondary = tone === 'ivory-on-blush' ? '#F6DCE4' : '#F2CBB8';

  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none select-none absolute inset-0 overflow-hidden z-0 ${className}`}
    >
      {petals.map((petal, idx) => (
        <span
          key={idx}
          className="absolute -top-8 animate-petal-fall"
          style={
            {
              left: petal.left,
              '--petal-duration': `${petal.duration}s`,
              '--petal-delay': `${petal.delay}s`,
            } as React.CSSProperties
          }
        >
          <svg
            width={petal.size}
            height={petal.size * 1.25}
            viewBox="0 0 20 26"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            style={{ opacity: petal.opacity }}
          >
            <path
              d="M10 1 C15 4, 19 11, 17 18 C15.5 23, 12 25, 10 25 C8 25, 4.5 23, 3 18 C1 11, 5 4, 10 1 Z"
              fill={idx % 2 === 0 ? fillPrimary : fillSecondary}
            />
          </svg>
        </span>
      ))}
    </div>
  );
};
