import React, { useMemo } from 'react';
import { motion } from 'motion/react';
import { weddingConfig } from '../config/weddingConfig';

interface OmSealIntroProps {
  isOpening: boolean;
  onTapToOpen: () => void;
}

/**
 * Exact recreation of the uploaded Om Wax Seal opening reference (IMAGE 1)
 * with separated lace-envelope background, transparent 3D burgundy Om wax seal,
 * oval burgundy gold-trimmed TAP TO OPEN button, and a 2.85s cinematic
 * unsealing animation triggered strictly on tapping TAP TO OPEN.
 */
export const OmSealIntro: React.FC<OmSealIntroProps> = ({ isOpening, onTapToOpen }) => {
  const { intro } = weddingConfig;

  // Lightweight golden particle trajectories for the 0.5s–2.5s unsealing bloom
  const goldenParticles = useMemo(
    () =>
      Array.from({ length: 22 }, (_, i) => {
        const angle = (i / 22) * Math.PI * 2 + (i % 2 === 0 ? 0.12 : -0.08);
        const distance = 95 + (i % 4) * 38;
        return {
          id: i,
          x: Math.cos(angle) * distance,
          y: Math.sin(angle) * distance - 12,
          size: i % 3 === 0 ? 4.5 : i % 2 === 0 ? 3.2 : 2.4,
          delay: 0.55 + (i % 5) * 0.11,
          duration: 1.45 + (i % 3) * 0.25,
        };
      }),
    []
  );

  const handleButtonClick = () => {
    if (isOpening) return;
    onTapToOpen();
  };

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
      className="fixed inset-0 z-50 h-[100svh] w-full overflow-hidden bg-[#EDE3D2] select-none"
    >
      {/* LAYER 1: Full-screen folded warm cream textured paper envelope & white embroidered lace */}
      <motion.div
        aria-hidden="true"
        initial={false}
        animate={
          isOpening
            ? { scale: [1, 1.01, 1.08], opacity: [1, 1, 0.3] }
            : { scale: 1, opacity: 1 }
        }
        transition={{
          duration: 2.7,
          times: [0, 0.52, 1],
          ease: [0.22, 1, 0.36, 1],
        }}
        className="absolute inset-0 z-0 will-change-transform"
      >
        <img
          src={intro.laceBackdropImage}
          alt=""
          referrerPolicy="no-referrer"
          className="w-full h-full object-cover object-center"
        />
      </motion.div>

      {/* Subtle parting upper & lower paper-lace shimmer shadows during 1.4s–2.6s unsealing */}
      {isOpening && (
        <>
          <motion.div
            aria-hidden="true"
            initial={{ y: '0%', opacity: 0 }}
            animate={{ y: '-22%', opacity: [0, 0.35, 0] }}
            transition={{ duration: 1.5, delay: 1.1, ease: [0.22, 1, 0.36, 1] }}
            className="pointer-events-none absolute inset-x-0 top-0 h-1/2 z-10 bg-gradient-to-b from-[#FAF5EB]/55 via-[#F4E6C8]/25 to-transparent"
          />
          <motion.div
            aria-hidden="true"
            initial={{ y: '0%', opacity: 0 }}
            animate={{ y: '22%', opacity: [0, 0.35, 0] }}
            transition={{ duration: 1.5, delay: 1.1, ease: [0.22, 1, 0.36, 1] }}
            className="pointer-events-none absolute inset-x-0 bottom-0 h-1/2 z-10 bg-gradient-to-t from-[#FAF5EB]/55 via-[#F4E6C8]/25 to-transparent"
          />
        </>
      )}

      {/* LAYER 2: Centrally Positioned Large Dark Burgundy Wax Seal with Golden Om (ॐ) */}
      <div className="absolute inset-0 z-20 flex items-center justify-center pointer-events-none px-6">
        <div className="relative flex items-center justify-center">
          {/* 0.0–1.5s: Soft golden aura awakening around the burgundy wax seal */}
          <motion.div
            aria-hidden="true"
            initial={{ opacity: 0, scale: 0.85 }}
            animate={
              isOpening
                ? {
                    opacity: [0, 0.62, 0.95, 0.85, 0],
                    scale: [0.85, 1.08, 1.45, 2.35, 2.9],
                  }
                : { opacity: 0, scale: 0.85 }
            }
            transition={{
              duration: 2.55,
              times: [0, 0.18, 0.52, 0.82, 1],
              ease: [0.16, 1, 0.3, 1],
            }}
            className="absolute w-64 h-64 sm:w-80 sm:h-80 rounded-full will-change-transform"
            style={{
              background:
                'radial-gradient(circle, rgba(255,233,174,0.88) 0%, rgba(226,184,102,0.46) 36%, rgba(198,148,68,0.14) 62%, rgba(237,227,210,0) 76%)',
            }}
          />

          {/* 0.5–2.3s: Delicate golden light rays emanating from behind the Om symbol */}
          {isOpening && (
            <motion.div
              aria-hidden="true"
              initial={{ opacity: 0, scale: 0.55, rotate: 0 }}
              animate={{
                opacity: [0, 0.65, 0.85, 0],
                scale: [0.55, 1.25, 2.25, 2.75],
                rotate: 22,
              }}
              transition={{
                duration: 2.1,
                delay: 0.45,
                times: [0, 0.3, 0.68, 1],
                ease: [0.16, 1, 0.3, 1],
              }}
              className="absolute w-72 h-72 sm:w-96 sm:h-96 rounded-full will-change-transform"
              style={{
                background:
                  'repeating-conic-gradient(from 0deg, rgba(252,226,162,0.42) 0deg 6deg, transparent 6deg 22deg)',
                maskImage: 'radial-gradient(circle, black 16%, transparent 70%)',
                WebkitMaskImage: 'radial-gradient(circle, black 16%, transparent 70%)',
              }}
            />
          )}

          {/* 0.55–2.4s: Fine shimmering golden dust particles drifting around the seal */}
          {isOpening && (
            <div aria-hidden="true" className="absolute inset-0 flex items-center justify-center">
              {goldenParticles.map((p) => (
                <motion.span
                  key={p.id}
                  initial={{ x: 0, y: 0, opacity: 0, scale: 0.3 }}
                  animate={{
                    x: p.x,
                    y: p.y,
                    opacity: [0, 0.95, 0.7, 0],
                    scale: [0.35, 1.2, 0.9, 0.2],
                  }}
                  transition={{
                    duration: p.duration,
                    delay: p.delay,
                    ease: [0.16, 1, 0.3, 1],
                  }}
                  className="absolute rounded-full bg-[#FCE5AE] shadow-[0_0_9px_2px_rgba(236,196,112,0.85)] will-change-transform"
                  style={{ width: `${p.size}px`, height: `${p.size}px` }}
                />
              ))}
            </div>
          )}

          {/* Wax Seal Container: 0.0–0.5s subtle vibration -> 0.5–1.5s lift & glowing fissures -> 1.5–2.5s unsealing separation */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={
              isOpening
                ? {
                    x: [0, -1.6, 1.8, -1.5, 1.4, -0.9, 0, 0],
                    rotate: [0, -0.6, 0.7, -0.5, 0.5, -0.2, 0, 0],
                    scale: [1, 1.005, 1.01, 1.015, 1.055, 1.08, 1.14, 1.22],
                    opacity: [1, 1, 1, 1, 1, 1, 0.88, 0],
                  }
                : { opacity: 1, scale: 1, x: 0, rotate: 0 }
            }
            transition={
              isOpening
                ? {
                    duration: 2.45,
                    times: [0, 0.05, 0.1, 0.15, 0.22, 0.45, 0.72, 1],
                    ease: [0.22, 1, 0.36, 1],
                  }
                : { duration: 0.75, ease: [0.16, 1, 0.3, 1] }
            }
            className="relative w-[198px] h-[200px] sm:w-[232px] sm:h-[234px] md:w-[252px] md:h-[254px] flex items-center justify-center will-change-transform"
          >
            {/* Resting Intact Burgundy Wax Seal (fades seamlessly into parting unsealed halves at 1.25s) */}
            <motion.img
              src={intro.waxSealImage}
              alt="Burgundy wax seal embossed with metallic golden Om symbol"
              referrerPolicy="no-referrer"
              animate={
                isOpening
                  ? {
                      opacity: [1, 1, 0],
                      filter: [
                        'drop-shadow(0 14px 20px rgba(52, 14, 18, 0.36)) brightness(1)',
                        'drop-shadow(0 20px 28px rgba(52, 14, 18, 0.44)) brightness(1.12)',
                        'drop-shadow(0 26px 34px rgba(52, 14, 18, 0.3)) brightness(1.22)',
                      ],
                    }
                  : {
                      opacity: 1,
                      filter: 'drop-shadow(0 14px 20px rgba(52, 14, 18, 0.36)) brightness(1)',
                    }
              }
              transition={
                isOpening
                  ? { duration: 1.55, times: [0, 0.78, 1], ease: 'easeInOut' }
                  : { duration: 0.3 }
              }
              className="w-full h-full object-contain"
            />

            {/* Unsealing Upper-Left Wax Half (separates delicately from 1.2s to 2.4s) */}
            {isOpening && (
              <motion.img
                src={intro.waxSealImage}
                alt=""
                aria-hidden="true"
                referrerPolicy="no-referrer"
                initial={{ opacity: 0, x: 0, y: 0, rotate: 0 }}
                animate={{
                  opacity: [0, 1, 1, 0],
                  x: [0, 0, -14, -30],
                  y: [0, 0, -12, -26],
                  rotate: [0, 0, -3.5, -7],
                }}
                transition={{
                  duration: 1.45,
                  delay: 1.05,
                  times: [0, 0.16, 0.65, 1],
                  ease: [0.22, 1, 0.36, 1],
                }}
                style={{
                  clipPath: 'polygon(0% 0%, 100% 0%, 72% 46%, 48% 52%, 22% 76%, 0% 100%)',
                  filter: 'drop-shadow(0 20px 24px rgba(52, 14, 18, 0.38))',
                }}
                className="absolute inset-0 w-full h-full object-contain will-change-transform"
              />
            )}

            {/* Unsealing Lower-Right Wax Half (separates delicately from 1.2s to 2.4s) */}
            {isOpening && (
              <motion.img
                src={intro.waxSealImage}
                alt=""
                aria-hidden="true"
                referrerPolicy="no-referrer"
                initial={{ opacity: 0, x: 0, y: 0, rotate: 0 }}
                animate={{
                  opacity: [0, 1, 1, 0],
                  x: [0, 0, 14, 30],
                  y: [0, 0, 12, 26],
                  rotate: [0, 0, 3.5, 7],
                }}
                transition={{
                  duration: 1.45,
                  delay: 1.05,
                  times: [0, 0.16, 0.65, 1],
                  ease: [0.22, 1, 0.36, 1],
                }}
                style={{
                  clipPath: 'polygon(100% 0%, 100% 100%, 0% 100%, 22% 76%, 48% 52%, 72% 46%)',
                  filter: 'drop-shadow(0 20px 24px rgba(52, 14, 18, 0.38))',
                }}
                className="absolute inset-0 w-full h-full object-contain will-change-transform"
              />
            )}

            {/* 0.5–1.6s: Radiant golden light spreading from the Om symbol + hairline golden wax fissures */}
            {isOpening && (
              <svg
                viewBox="0 0 220 220"
                fill="none"
                aria-hidden="true"
                className="absolute inset-0 w-full h-full pointer-events-none"
              >
                <defs>
                  <radialGradient id="om-core-glow" cx="50%" cy="50%" r="50%">
                    <stop offset="0%" stopColor="#FFF7DC" stopOpacity="0.95" />
                    <stop offset="45%" stopColor="#F4CF7B" stopOpacity="0.55" />
                    <stop offset="100%" stopColor="#C6923B" stopOpacity="0" />
                  </radialGradient>
                  <filter id="crack-glow" x="-20%" y="-20%" width="140%" height="140%">
                    <feGaussianBlur stdDeviation="1.8" result="blur" />
                    <feMerge>
                      <feMergeNode in="blur" />
                      <feMergeNode in="SourceGraphic" />
                    </feMerge>
                  </filter>
                </defs>

                {/* Central golden core radiance radiating out of the Om symbol */}
                <motion.circle
                  cx="110"
                  cy="110"
                  r="62"
                  fill="url(#om-core-glow)"
                  initial={{ opacity: 0, scale: 0.35 }}
                  animate={{ opacity: [0, 0.82, 0.95, 0], scale: [0.35, 1.05, 1.45, 1.9] }}
                  transition={{ duration: 1.7, delay: 0.45, ease: [0.16, 1, 0.3, 1] }}
                  style={{ transformOrigin: '110px 110px' }}
                />

                {/* Realistic delicate glowing hairline wax fissures tracing along the parting seam */}
                <motion.path
                  d="M110 110 L132 95 L154 88 L178 64 L196 42"
                  stroke="#FFF0C4"
                  strokeWidth="1.6"
                  strokeLinecap="round"
                  filter="url(#crack-glow)"
                  initial={{ pathLength: 0, opacity: 0 }}
                  animate={{ pathLength: [0, 1, 1], opacity: [0, 0.95, 0] }}
                  transition={{ duration: 1.35, delay: 0.55, times: [0, 0.55, 1], ease: 'easeOut' }}
                />
                <motion.path
                  d="M110 110 L86 126 L64 148 L44 166 L26 184"
                  stroke="#FFF0C4"
                  strokeWidth="1.6"
                  strokeLinecap="round"
                  filter="url(#crack-glow)"
                  initial={{ pathLength: 0, opacity: 0 }}
                  animate={{ pathLength: [0, 1, 1], opacity: [0, 0.95, 0] }}
                  transition={{ duration: 1.35, delay: 0.58, times: [0, 0.55, 1], ease: 'easeOut' }}
                />
                <motion.path
                  d="M132 95 L146 72 L156 54"
                  stroke="#F7D68A"
                  strokeWidth="1.1"
                  strokeLinecap="round"
                  filter="url(#crack-glow)"
                  initial={{ pathLength: 0, opacity: 0 }}
                  animate={{ pathLength: [0, 1, 1], opacity: [0, 0.8, 0] }}
                  transition={{ duration: 1.15, delay: 0.72, times: [0, 0.55, 1], ease: 'easeOut' }}
                />
                <motion.path
                  d="M86 126 L74 114 L58 106"
                  stroke="#F7D68A"
                  strokeWidth="1.1"
                  strokeLinecap="round"
                  filter="url(#crack-glow)"
                  initial={{ pathLength: 0, opacity: 0 }}
                  animate={{ pathLength: [0, 1, 1], opacity: [0, 0.8, 0] }}
                  transition={{ duration: 1.15, delay: 0.76, times: [0, 0.55, 1], ease: 'easeOut' }}
                />
              </svg>
            )}
          </motion.div>
        </div>
      </div>

      {/* LAYER 3: Exact Oval Burgundy TAP TO OPEN Button with Thin Golden Border Near Bottom */}
      <div className="absolute inset-x-0 bottom-[8.5%] sm:bottom-[9%] z-30 flex items-center justify-center px-6">
        <motion.button
          type="button"
          onClick={handleButtonClick}
          disabled={isOpening}
          initial={{ opacity: 0, y: 10 }}
          animate={
            isOpening
              ? { scale: [1, 0.94, 0.96], opacity: [1, 0.9, 0], y: [0, 2, 12] }
              : { opacity: 1, y: 0, scale: 1 }
          }
          whileHover={isOpening ? undefined : { scale: 1.025 }}
          whileTap={isOpening ? undefined : { scale: 0.95 }}
          transition={
            isOpening
              ? { duration: 0.55, times: [0, 0.35, 1], ease: [0.22, 1, 0.36, 1] }
              : { duration: 0.7, delay: 0.15, ease: [0.16, 1, 0.3, 1] }
          }
          className="px-9 sm:px-11 py-3.5 min-h-[48px] rounded-full bg-[#641625] hover:bg-[#54101D] text-[#FBF7F0] border-[1.5px] border-[#D9B16A] shadow-[0_10px_24px_-6px_rgba(62,16,24,0.48)] font-[var(--font-label)] text-[11px] sm:text-xs font-medium tracking-[0.26em] uppercase transition-colors duration-200 cursor-pointer whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D9B16A] focus-visible:ring-offset-2 focus-visible:ring-offset-[#EDE3D2]"
        >
          {intro.buttonLabel}
        </motion.button>
      </div>

      {/* LAYER 4: 1.6s–2.85s Soft Golden Light Burst -> Smooth Cinematic Dissolve to Ganesh Video */}
      {isOpening && (
        <>
          <motion.div
            aria-hidden="true"
            initial={{ opacity: 0 }}
            animate={{ opacity: [0, 0.72, 0] }}
            transition={{ duration: 1.15, delay: 1.45, times: [0, 0.45, 1], ease: 'easeInOut' }}
            className="pointer-events-none absolute inset-0 z-30"
            style={{
              background:
                'radial-gradient(circle at 50% 50%, rgba(255,244,214,0.92) 0%, rgba(235,200,132,0.52) 48%, rgba(237,227,210,0) 85%)',
            }}
          />
          <motion.div
            aria-hidden="true"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.65, delay: 2.15, ease: 'easeInOut' }}
            className="pointer-events-none absolute inset-0 z-40 bg-[#160A0D]"
          />
        </>
      )}
    </motion.div>
  );
};
