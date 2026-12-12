import React from 'react';
import { motion } from 'motion/react';
import { weddingConfig } from '../config/weddingConfig';
import { FloralCorner } from './decorations/FloralCorner';
import { GaneshaIllustration } from './decorations/GaneshaIllustration';
import { OrnamentalDivider } from './decorations/OrnamentalDivider';

export const GaneshaSection: React.FC = () => {
  return (
    <section
      id="ganesha"
      className="relative overflow-hidden bg-[#FAF8F2] py-24 sm:py-32 px-5 sm:px-8"
    >
      {/* Delicate floral decorations in upper-left and lower-right corners */}
      <FloralCorner position="top-left" tone="ivory" />
      <FloralCorner position="bottom-right" tone="ivory" />

      <div className="relative z-10 max-w-2xl mx-auto text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.85, ease: [0.16, 1, 0.3, 1] }}
          className="flex flex-col items-center"
        >
          <p className="font-[var(--font-devanagari)] text-base sm:text-lg tracking-wider text-[#C78391] mb-4">
            {weddingConfig.ganesha.invocationHeader}
          </p>

          <GaneshaIllustration className="my-2" />

          <div className="mt-6 space-y-1.5 font-[var(--font-devanagari)] text-lg sm:text-xl md:text-2xl leading-relaxed text-[#302A2B]">
            {weddingConfig.ganesha.sanskritVerse.map((line, index) => (
              <p key={index}>{line}</p>
            ))}
          </div>

          <OrnamentalDivider tone="ivory" />

          <div className="space-y-1.5 font-[var(--font-devanagari)] text-sm sm:text-base leading-relaxed text-[#5D5250] max-w-xl">
            {weddingConfig.ganesha.marathiBlessing.map((line, index) => (
              <p key={index}>{line}</p>
            ))}
          </div>

          <p className="mt-6 font-[var(--font-display)] italic text-lg sm:text-xl leading-relaxed text-[#8A7D78] max-w-lg">
            “{weddingConfig.ganesha.englishBlessing}”
          </p>
        </motion.div>
      </div>
    </section>
  );
};
