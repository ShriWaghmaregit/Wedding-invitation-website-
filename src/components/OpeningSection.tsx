import React, { useRef, useState } from 'react';
import { motion, useScroll, useTransform } from 'motion/react';
import { ChevronDown } from 'lucide-react';
import { weddingConfig } from '../config/weddingConfig';
import { ResilientImage } from './ResilientImage';
import { OrnamentalDivider } from './decorations/OrnamentalDivider';
import { FloatingPetals } from './decorations/FloatingPetals';

interface OpeningSectionProps {
  onOpenInvitation: () => void;
}

const FAIRY_LIGHTS = [
  { top: '16%', left: '14%', size: 4, delay: 0.2, duration: 2.8 },
  { top: '22%', left: '26%', size: 3, delay: 1.1, duration: 3.4 },
  { top: '12%', left: '42%', size: 4, delay: 0.6, duration: 2.6 },
  { top: '18%', left: '61%', size: 3, delay: 1.8, duration: 3.2 },
  { top: '14%', left: '77%', size: 4, delay: 0.4, duration: 2.9 },
  { top: '26%', left: '86%', size: 3, delay: 1.5, duration: 3.6 },
  { top: '34%', left: '19%', size: 3, delay: 2.0, duration: 3.1 },
  { top: '36%', left: '81%', size: 4, delay: 0.9, duration: 2.7 },
];

export const OpeningSection: React.FC<OpeningSectionProps> = ({ onOpenInvitation }) => {
  const sectionRef = useRef<HTMLElement | null>(null);
  const [curtainOpened, setCurtainOpened] = useState(false);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start start', 'end start'],
  });

  const imageScale = useTransform(scrollYProgress, [0, 1], [1.03, 1.14]);
  const imageY = useTransform(scrollYProgress, [0, 1], ['0%', '10%']);
  const contentOpacity = useTransform(scrollYProgress, [0, 0.7], [1, 0.2]);

  const handleOpen = () => {
    setCurtainOpened(true);
    window.setTimeout(() => {
      onOpenInvitation();
    }, 520);
  };

  return (
    <section
      id="opening"
      ref={sectionRef}
      className="relative min-h-[100svh] w-full overflow-hidden flex items-center justify-center bg-[#231B1A]"
    >
      {/* Cinematic Royal Wooden Archway Background with Gentle Parallax */}
      <motion.div
        style={{ scale: imageScale, y: imageY }}
        className="absolute inset-0 z-0 will-change-transform"
      >
        <ResilientImage
          src={weddingConfig.opening.image}
          alt={weddingConfig.opening.imageAlt}
          loading="eager"
          fallbackTitle={`${weddingConfig.couple.groomFirstName} & ${weddingConfig.couple.brideFirstName}`}
          className="w-full h-full object-cover object-center"
        />
      </motion.div>

      {/* Warm Editorial Scrim for Crisp Text Legibility */}
      <div
        aria-hidden="true"
        className="absolute inset-0 z-10 bg-gradient-to-b from-[#231B1A]/55 via-[#231B1A]/35 to-[#231B1A]/78"
      />

      {/* Delicate Falling Petals Across the Hero Archway */}
      <FloatingPetals count={6} tone="ivory-on-blush" className="z-10 opacity-70" />

      {/* Subtle Warm Fairy-Light Shimmer Motes */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 z-10">
        {FAIRY_LIGHTS.map((light, idx) => (
          <span
            key={idx}
            className="absolute rounded-full bg-[#FFF2D6] animate-sparkle shadow-[0_0_12px_3px_rgba(255,240,205,0.65)]"
            style={
              {
                top: light.top,
                left: light.left,
                width: `${light.size}px`,
                height: `${light.size}px`,
                '--sparkle-delay': `${light.delay}s`,
                '--sparkle-duration': `${light.duration}s`,
              } as React.CSSProperties
            }
          />
        ))}
      </div>

      {/* Flowing Translucent Ivory Silk Drape Panels (Part Gracefully on Open) */}
      <motion.div
        aria-hidden="true"
        initial={false}
        animate={curtainOpened ? { x: '-100%', opacity: 0 } : { x: '0%', opacity: 1 }}
        transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
        className="pointer-events-none absolute inset-y-0 left-0 w-1/5 sm:w-1/6 z-20 bg-gradient-to-r from-[#FAF8F2]/30 via-[#FAF8F2]/12 to-transparent backdrop-blur-[1px]"
      />
      <motion.div
        aria-hidden="true"
        initial={false}
        animate={curtainOpened ? { x: '100%', opacity: 0 } : { x: '0%', opacity: 1 }}
        transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
        className="pointer-events-none absolute inset-y-0 right-0 w-1/5 sm:w-1/6 z-20 bg-gradient-to-l from-[#FAF8F2]/30 via-[#FAF8F2]/12 to-transparent backdrop-blur-[1px]"
      />

      {/* Centered Royal Title & Opening Trigger */}
      <motion.div
        style={{ opacity: contentOpacity }}
        className="relative z-30 w-full max-w-3xl mx-auto px-5 sm:px-6 py-20 text-center text-[#FAF8F2]"
      >
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
          className="inline-block border border-[#E8D5AE]/45 bg-[#231B1A]/42 backdrop-blur-[6px] p-2.5 sm:p-3 shadow-2xl"
        >
          <div className="border border-[#FAF8F2]/25 px-6 py-9 sm:px-14 sm:py-13">
            <p className="font-[var(--font-devanagari)] text-sm sm:text-base tracking-wider text-[#F2DCAD] mb-3">
              {weddingConfig.footer.auspiciousText}
            </p>

            <p className="font-[var(--font-label)] text-[10px] sm:text-xs font-normal tracking-[0.28em] uppercase text-[#FAF8F2]/90">
              {weddingConfig.opening.kicker}
            </p>

            <OrnamentalDivider tone="blush" compact />

            <h1 className="font-[var(--font-display)] font-light text-5xl sm:text-6xl md:text-7xl tracking-[0.04em] leading-[1.08] text-white">
              <span className="block sm:inline">{weddingConfig.couple.groomFirstName}</span>
              <span className="block sm:inline font-[var(--font-script)] text-[#E8D5AE] mx-2 sm:mx-4 text-5xl sm:text-6xl md:text-7xl align-middle">
                &amp;
              </span>
              <span className="block sm:inline">{weddingConfig.couple.brideFirstName}</span>
            </h1>

            <p className="mt-5 font-[var(--font-label)] text-[11px] sm:text-xs tracking-[0.26em] uppercase text-[#FAF8F2]/88">
              {weddingConfig.opening.subline}
            </p>

            <div className="mt-9 flex flex-col items-center">
              <button
                type="button"
                onClick={handleOpen}
                className="group inline-flex items-center justify-center gap-3 px-8 py-3.5 min-h-[46px] bg-[#6E1423] text-[#FAF8F2] hover:bg-[#FAF8F2] hover:text-[#302A2B] border border-[#E8D5AE]/70 hover:border-[#FAF8F2] font-[var(--font-label)] text-xs font-medium tracking-[0.24em] uppercase transition-all duration-200 cursor-pointer whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E8D5AE] focus-visible:ring-offset-2 focus-visible:ring-offset-[#231B1A]"
              >
                <span>Explore Celebration</span>
                <ChevronDown className="w-4 h-4 transition-transform duration-200 group-hover:translate-y-0.5" />
              </button>
            </div>
          </div>
        </motion.div>
      </motion.div>

      {/* Bottom Scroll Hint */}
      <motion.button
        type="button"
        onClick={onOpenInvitation}
        aria-label="Scroll to Ganesha Invocation"
        initial={{ opacity: 0 }}
        animate={{ opacity: 0.85 }}
        transition={{ delay: 1.2, duration: 0.8 }}
        className="absolute bottom-6 left-1/2 -translate-x-1/2 z-30 flex flex-col items-center gap-1.5 text-[#FAF8F2]/85 hover:text-white transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white rounded px-3 py-1"
      >
        <span className="font-[var(--font-label)] text-[10px] tracking-[0.26em] uppercase">
          Scroll
        </span>
        <ChevronDown className="w-4 h-4 animate-bounce" />
      </motion.button>
    </section>
  );
};
