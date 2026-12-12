import React from 'react';
import { motion } from 'motion/react';
import { FloatingPetals } from './decorations/FloatingPetals';
import { weddingConfig } from '../config/weddingConfig';

/**
 * Part 4: Soft golden light & floral petal reveal veil between the
 * Ganesh invitation video and the main wedding website.
 */
export const GoldenRevealOverlay: React.FC = () => {
  return (
    <motion.div
      aria-hidden="true"
      initial={{ opacity: 1 }}
      animate={{ opacity: [1, 0.92, 0] }}
      transition={{ duration: 1.3, times: [0, 0.45, 1], ease: [0.16, 1, 0.3, 1] }}
      className="pointer-events-none fixed inset-0 z-50 overflow-hidden flex items-center justify-center"
      style={{
        background:
          'radial-gradient(circle at 50% 45%, rgba(250,242,222,0.98) 0%, rgba(236,208,154,0.92) 48%, rgba(250,248,242,0.96) 100%)',
      }}
    >
      <FloatingPetals count={9} tone="blush-on-ivory" />

      <motion.div
        initial={{ opacity: 0, scale: 0.92 }}
        animate={{ opacity: [0, 1, 0], scale: [0.92, 1.04, 1.1] }}
        transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
        className="text-center px-6"
      >
        <p className="font-[var(--font-devanagari)] text-lg sm:text-xl text-[#6E1423]">
          {weddingConfig.footer.auspiciousText}
        </p>
        <p className="mt-1 font-[var(--font-script)] text-4xl sm:text-6xl text-[#6E1423]">
          {weddingConfig.couple.groomFirstName} &amp; {weddingConfig.couple.brideFirstName}
        </p>
      </motion.div>
    </motion.div>
  );
};
