import React from 'react';
import { motion, useScroll, useTransform } from 'motion/react';

interface AmbientFloralLayerProps {
  className?: string;
}

type FallingFlowerVariety = 'rose-petal' | 'mogra-blossom' | 'peach-petal' | 'blush-flower';

interface FallingFlowerSpec {
  left: string;
  size: number;
  duration: number;
  delay: number;
  opacity: number;
  variety: FallingFlowerVariety;
  motionClass: 'animate-petal-fall' | 'animate-petal-fall-left' | 'animate-petal-fall-sway';
}

const FALLING_FLOWERS: FallingFlowerSpec[] = [
  { left: '5%', size: 17, duration: 18, delay: -2.4, opacity: 0.62, variety: 'rose-petal', motionClass: 'animate-petal-fall-sway' },
  { left: '14%', size: 18, duration: 22, delay: -9.5, opacity: 0.56, variety: 'mogra-blossom', motionClass: 'animate-petal-fall' },
  { left: '23%', size: 15, duration: 16.5, delay: -5.1, opacity: 0.58, variety: 'peach-petal', motionClass: 'animate-petal-fall-left' },
  { left: '34%', size: 19, duration: 21, delay: -14.2, opacity: 0.52, variety: 'blush-flower', motionClass: 'animate-petal-fall-sway' },
  { left: '44%', size: 14, duration: 17.5, delay: -3.8, opacity: 0.54, variety: 'rose-petal', motionClass: 'animate-petal-fall-left' },
  { left: '55%', size: 17, duration: 23, delay: -11.6, opacity: 0.55, variety: 'mogra-blossom', motionClass: 'animate-petal-fall-sway' },
  { left: '66%', size: 16, duration: 19, delay: -7.0, opacity: 0.6, variety: 'peach-petal', motionClass: 'animate-petal-fall' },
  { left: '75%', size: 18, duration: 20.5, delay: -16.4, opacity: 0.56, variety: 'blush-flower', motionClass: 'animate-petal-fall-left' },
  { left: '84%', size: 15, duration: 15.8, delay: -1.9, opacity: 0.6, variety: 'rose-petal', motionClass: 'animate-petal-fall-sway' },
  { left: '92%', size: 18, duration: 22.4, delay: -12.8, opacity: 0.54, variety: 'mogra-blossom', motionClass: 'animate-petal-fall-left' },
  { left: '49%', size: 16, duration: 24, delay: -18.5, opacity: 0.48, variety: 'blush-flower', motionClass: 'animate-petal-fall' },
  { left: '29%', size: 15, duration: 19.5, delay: -8.3, opacity: 0.55, variety: 'rose-petal', motionClass: 'animate-petal-fall' },
];

const FLOATING_BLOSSOMS = [
  { top: '12%', left: '5%', size: 22, delay: 0.4, duration: 11 },
  { top: '28%', left: '92%', size: 20, delay: 2.1, duration: 13 },
  { top: '48%', left: '4%', size: 18, delay: 1.2, duration: 12 },
  { top: '65%', left: '94%', size: 22, delay: 3.4, duration: 14 },
  { top: '82%', left: '6%', size: 19, delay: 0.9, duration: 11.5 },
];

const GOLD_PARTICLES = [
  { top: '18%', left: '14%', size: 3.5, delay: 0.3, duration: 7.2 },
  { top: '36%', left: '84%', size: 3, delay: 1.7, duration: 8.1 },
  { top: '54%', left: '11%', size: 3, delay: 2.8, duration: 7.6 },
  { top: '72%', left: '88%', size: 3.5, delay: 0.9, duration: 6.9 },
  { top: '88%', left: '18%', size: 3, delay: 3.5, duration: 8.4 },
];

function renderFlowerSvg(variety: FallingFlowerVariety, size: number, opacity: number) {
  if (variety === 'mogra-blossom') {
    return (
      <svg width={size} height={size} viewBox="0 0 28 28" fill="none" style={{ opacity }}>
        <ellipse cx="14" cy="6.5" rx="3.4" ry="5.5" fill="#FFFDF8" />
        <ellipse cx="21" cy="11.5" rx="3.4" ry="5.5" transform="rotate(72 21 11.5)" fill="#FAF3E6" />
        <ellipse cx="18.3" cy="19.8" rx="3.4" ry="5.5" transform="rotate(144 18.3 19.8)" fill="#FFFDF8" />
        <ellipse cx="9.7" cy="19.8" rx="3.4" ry="5.5" transform="rotate(-144 9.7 19.8)" fill="#FAF3E6" />
        <ellipse cx="7" cy="11.5" rx="3.4" ry="5.5" transform="rotate(-72 7 11.5)" fill="#FFFDF8" />
        <circle cx="14" cy="14" r="2.4" fill="#C6A266" />
      </svg>
    );
  }

  if (variety === 'blush-flower') {
    return (
      <svg width={size} height={size} viewBox="0 0 28 28" fill="none" style={{ opacity }}>
        <ellipse cx="14" cy="7" rx="4.2" ry="5.8" fill="#E8A5B8" />
        <ellipse cx="21" cy="14" rx="5.8" ry="4.2" fill="#F2C2D0" />
        <ellipse cx="14" cy="21" rx="4.2" ry="5.8" fill="#E8A5B8" />
        <ellipse cx="7" cy="14" rx="5.8" ry="4.2" fill="#F2C2D0" />
        <circle cx="14" cy="14" r="2.5" fill="#DFBA72" />
      </svg>
    );
  }

  if (variety === 'peach-petal') {
    return (
      <svg width={size} height={size * 1.2} viewBox="0 0 22 26" fill="none" style={{ opacity }}>
        <path
          d="M11 1.5 C17.5 4.5, 20.5 11.5, 18 18.5 C16 23, 12.5 25, 10.5 24.5 C6.5 23.5, 2.5 18.5, 3.5 11.5 C4.5 6, 7.5 3, 11 1.5 Z"
          fill="#F2C6B0"
        />
        <path
          d="M11 5 C13.5 9, 13.5 15, 11 21"
          stroke="#FFF5EE"
          strokeWidth="0.7"
          opacity="0.65"
        />
      </svg>
    );
  }

  // Soft velvet rose petal
  return (
    <svg width={size} height={size * 1.22} viewBox="0 0 22 27" fill="none" style={{ opacity }}>
      <path
        d="M11 1 C16.5 4, 20.5 11, 18.5 18.5 C16.8 23.5, 13 26, 11 26 C9 26, 5.2 23.5, 3.5 18.5 C1.5 11, 5.5 4, 11 1 Z"
        fill="#E59AB0"
      />
      <path
        d="M11 4 C14.5 8, 15 15, 11 22"
        stroke="#FBE4EC"
        strokeWidth="0.75"
        opacity="0.6"
      />
    </svg>
  );
}

/**
 * Lightweight global ambient floral layer with slowly falling varied flowers & petals
 * (blush rose petals, mogra jasmine blossoms, peach petals, blush flowers), gentle
 * floating blossoms, champagne-gold particles, and subtle parallax botanical branches.
 */
export const AmbientFloralLayer: React.FC<AmbientFloralLayerProps> = ({ className = '' }) => {
  const { scrollYProgress } = useScroll();
  const leftBranchY = useTransform(scrollYProgress, [0, 1], ['0%', '14%']);
  const rightBranchY = useTransform(scrollYProgress, [0, 1], ['0%', '-12%']);

  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none select-none fixed inset-0 z-30 overflow-hidden ${className}`}
    >
      {/* Slowly Falling Varied Flowers & Petals Across the Entire Invitation */}
      {FALLING_FLOWERS.map((flower, idx) => (
        <span
          key={`fall-${idx}`}
          className={`absolute -top-10 will-change-transform ${flower.motionClass}`}
          style={
            {
              left: flower.left,
              '--petal-duration': `${flower.duration}s`,
              '--petal-delay': `${flower.delay}s`,
            } as React.CSSProperties
          }
        >
          {renderFlowerSvg(flower.variety, flower.size, flower.opacity)}
        </span>
      ))}

      {/* Subtle Parallax Sage & Blush Botanical Branch (Left Edge, Desktop) */}
      <motion.svg
        style={{ y: leftBranchY }}
        viewBox="0 0 120 340"
        fill="none"
        className="hidden xl:block absolute top-[22%] -left-4 w-24 h-72 opacity-40 will-change-transform"
      >
        <path
          d="M12 10 C32 82, 48 168, 22 328"
          stroke="#8F9E8B"
          strokeWidth="1.2"
          strokeLinecap="round"
        />
        <path d="M26 78 C52 64, 74 72, 78 84 C58 92, 38 89, 26 78 Z" fill="#A9B8A3" opacity="0.7" />
        <path d="M36 142 C66 130, 88 140, 92 154 C70 160, 48 156, 36 142 Z" fill="#8F9E8B" opacity="0.6" />
        <path d="M34 212 C62 204, 82 214, 84 226 C64 231, 44 226, 34 212 Z" fill="#A9B8A3" opacity="0.68" />
        <circle cx="58" cy="108" r="5" fill="#E7AEBE" opacity="0.65" />
        <circle cx="64" cy="182" r="4" fill="#F0C7B5" opacity="0.7" />
        <circle cx="46" cy="264" r="4.5" fill="#E7AEBE" opacity="0.6" />
      </motion.svg>

      {/* Subtle Parallax Sage & Blush Botanical Branch (Right Edge, Desktop) */}
      <motion.svg
        style={{ y: rightBranchY }}
        viewBox="0 0 120 340"
        fill="none"
        className="hidden xl:block absolute top-[38%] -right-4 w-24 h-72 opacity-40 -scale-x-100 will-change-transform"
      >
        <path
          d="M12 10 C34 86, 46 174, 24 328"
          stroke="#8F9E8B"
          strokeWidth="1.2"
          strokeLinecap="round"
        />
        <path d="M28 84 C56 70, 78 78, 82 90 C60 98, 40 94, 28 84 Z" fill="#A9B8A3" opacity="0.7" />
        <path d="M38 156 C68 144, 90 154, 94 168 C72 174, 50 170, 38 156 Z" fill="#8F9E8B" opacity="0.6" />
        <path d="M32 228 C60 220, 80 230, 82 242 C62 247, 42 242, 32 228 Z" fill="#A9B8A3" opacity="0.65" />
        <circle cx="60" cy="122" r="4.5" fill="#E7AEBE" opacity="0.62" />
        <circle cx="62" cy="198" r="4" fill="#F0C7B5" opacity="0.68" />
      </motion.svg>

      {/* Gently Floating Small Blossoms */}
      {FLOATING_BLOSSOMS.map((b, idx) => (
        <span
          key={idx}
          className="absolute animate-blossom-float"
          style={
            {
              top: b.top,
              left: b.left,
              '--blossom-delay': `${b.delay}s`,
              '--blossom-duration': `${b.duration}s`,
            } as React.CSSProperties
          }
        >
          <svg
            width={b.size}
            height={b.size}
            viewBox="0 0 32 32"
            fill="none"
          >
            <ellipse cx="16" cy="8" rx="4.2" ry="6.5" fill="#E8B4C3" opacity="0.55" />
            <ellipse cx="23.5" cy="13.5" rx="4.2" ry="6.5" transform="rotate(72 23.5 13.5)" fill="#F3D1BF" opacity="0.52" />
            <ellipse cx="20.5" cy="22.5" rx="4.2" ry="6.5" transform="rotate(144 20.5 22.5)" fill="#E8B4C3" opacity="0.52" />
            <ellipse cx="11.5" cy="22.5" rx="4.2" ry="6.5" transform="rotate(-144 11.5 22.5)" fill="#FBF5EA" opacity="0.65" />
            <ellipse cx="8.5" cy="13.5" rx="4.2" ry="6.5" transform="rotate(-72 8.5 13.5)" fill="#E8B4C3" opacity="0.55" />
            <circle cx="16" cy="16" r="2.6" fill="#C6A266" opacity="0.7" />
          </svg>
        </span>
      ))}

      {/* Soft Rising Champagne-Gold Stardust Particles */}
      {GOLD_PARTICLES.map((p, idx) => (
        <span
          key={idx}
          className="absolute rounded-full bg-[#D8BC88] animate-gold-dust"
          style={
            {
              top: p.top,
              left: p.left,
              width: `${p.size}px`,
              height: `${p.size}px`,
              '--dust-delay': `${p.delay}s`,
              '--dust-duration': `${p.duration}s`,
            } as React.CSSProperties
          }
        />
      ))}
    </div>
  );
};
