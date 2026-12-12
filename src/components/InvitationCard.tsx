import React from 'react';
import { motion } from 'motion/react';
import { weddingConfig } from '../config/weddingConfig';
import { OrnamentalDivider } from './decorations/OrnamentalDivider';
import { FloralCorner } from './decorations/FloralCorner';
import { FloralWreathAccent } from './decorations/FloralWreathAccent';

export const InvitationCard: React.FC = () => {
  const { couple, parents, invitationCard, date } = weddingConfig;

  return (
    <section
      id="invitation"
      className="relative overflow-hidden bg-[#FAF8F2] py-16 sm:py-24 px-5 sm:px-8"
    >
      <FloralCorner position="top-right" tone="ivory" className="opacity-75" />
      <FloralCorner position="bottom-left" tone="ivory" className="opacity-75" />

      <motion.div
        initial={{ opacity: 0, y: 28 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
        className="relative z-10 max-w-3xl mx-auto"
      >
        {/* Outer Luxury Stationery Card */}
        <div className="bg-[#FFFFFF] border border-[#D9D0C5] p-3 sm:p-5 shadow-[0_24px_60px_-28px_rgba(48,42,43,0.16)]">
          {/* Inner Hairline Engraved Champagne-Gold Frame */}
          <div className="relative border border-[#C6A266]/45 px-6 py-12 sm:px-12 sm:py-16 md:px-16 md:py-20 text-center">
            {/* Corner Flourish L-brackets */}
            <span
              aria-hidden="true"
              className="absolute top-3 left-3 w-4 h-4 border-t border-l border-[#6E1423]/55"
            />
            <span
              aria-hidden="true"
              className="absolute top-3 right-3 w-4 h-4 border-t border-r border-[#6E1423]/55"
            />
            <span
              aria-hidden="true"
              className="absolute bottom-3 left-3 w-4 h-4 border-b border-l border-[#6E1423]/55"
            />
            <span
              aria-hidden="true"
              className="absolute bottom-3 right-3 w-4 h-4 border-b border-r border-[#6E1423]/55"
            />

            <p className="font-[var(--font-label)] text-[10px] sm:text-xs font-medium tracking-[0.26em] uppercase text-[#6E1423]">
              {invitationCard.headerBlessing}
            </p>

            <p className="mt-5 font-[var(--font-body)] font-light text-sm sm:text-base leading-relaxed text-[#8A7D78] max-w-md mx-auto">
              {invitationCard.openingLine}
            </p>

            <FloralWreathAccent className="my-5" />

            {/* Groom Details */}
            <div className="mt-4">
              <h2 className="font-[var(--font-serif-title)] font-normal text-4xl sm:text-5xl md:text-6xl tracking-[0.03em] text-[#302A2B]">
                {couple.groomFirstName}
              </h2>
              <p className="mt-3 font-[var(--font-label)] text-[10px] tracking-[0.22em] uppercase text-[#C6A266]">
                {parents.groomParentsPrefix}
              </p>
              <p className="mt-1 font-[var(--font-display)] text-xl sm:text-2xl text-[#302A2B]">
                {parents.groomParentsNames}
              </p>
              <p className="mt-1 font-[var(--font-body)] font-light text-xs sm:text-sm text-[#8A7D78]">
                {parents.groomGrandparentsNote}
              </p>
            </div>

            {/* Ornamental Joining Calligraphic Flourish */}
            <div className="my-7 sm:my-9 flex items-center justify-center gap-4">
              <span className="h-px w-14 sm:w-20 bg-[#C6A266]/60" />
              <span className="font-[var(--font-script)] text-4xl sm:text-5xl text-[#6E1423] leading-none">
                {invitationCard.joiningText}
              </span>
              <span className="h-px w-14 sm:w-20 bg-[#C6A266]/60" />
            </div>

            {/* Bride Details */}
            <div>
              <h2 className="font-[var(--font-serif-title)] font-normal text-4xl sm:text-5xl md:text-6xl tracking-[0.03em] text-[#302A2B]">
                {couple.brideFirstName}
              </h2>
              <p className="mt-3 font-[var(--font-label)] text-[10px] tracking-[0.22em] uppercase text-[#C6A266]">
                {parents.brideParentsPrefix}
              </p>
              <p className="mt-1 font-[var(--font-display)] text-xl sm:text-2xl text-[#302A2B]">
                {parents.brideParentsNames}
              </p>
              <p className="mt-1 font-[var(--font-body)] font-light text-xs sm:text-sm text-[#8A7D78]">
                {parents.brideGrandparentsNote}
              </p>
            </div>

            <OrnamentalDivider tone="ivory" />

            {/* Date & City Summary */}
            <div className="space-y-1.5">
              <p className="font-[var(--font-label)] text-xs font-medium tracking-[0.24em] uppercase text-[#302A2B]">
                {date.displayDay} · {date.displayDate}
              </p>
              <p className="font-[var(--font-display)] text-lg sm:text-xl text-[#8A7D78]">
                {date.muhuratTime}
              </p>
              <p className="font-[var(--font-label)] text-[11px] tracking-[0.22em] uppercase text-[#C78391] pt-1">
                {couple.cityState}
              </p>
            </div>

            <p className="mt-8 pt-6 border-t border-[#D9D0C5]/70 font-[var(--font-display)] italic text-base sm:text-lg text-[#8A7D78] max-w-md mx-auto">
              {invitationCard.blessingFootnote}
            </p>
          </div>
        </div>
      </motion.div>
    </section>
  );
};
