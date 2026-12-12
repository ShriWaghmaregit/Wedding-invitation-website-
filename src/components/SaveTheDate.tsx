import React, { useState } from 'react';
import { motion } from 'motion/react';
import { CalendarPlus, Check, ExternalLink } from 'lucide-react';
import { weddingConfig } from '../config/weddingConfig';
import { downloadWeddingCalendarIcs, getGoogleCalendarUrl } from '../utils/calendar';
import { FloatingPetals } from './decorations/FloatingPetals';
import { FloralCorner } from './decorations/FloralCorner';
import { OrnamentalDivider } from './decorations/OrnamentalDivider';

export const SaveTheDate: React.FC = () => {
  const [downloaded, setDownloaded] = useState(false);

  const handleDownloadIcs = () => {
    downloadWeddingCalendarIcs();
    setDownloaded(true);
    window.setTimeout(() => setDownloaded(false), 3200);
  };

  const googleCalUrl = getGoogleCalendarUrl();

  return (
    <section
      id="save-the-date"
      className="relative overflow-hidden bg-[#D995AC] text-white py-24 sm:py-32 px-5 sm:px-8"
    >
      {/* Floating ivory flower petals & opposite-corner botanical ornaments */}
      <FloatingPetals count={9} tone="ivory-on-blush" />
      <FloralCorner position="top-left" tone="blush" className="opacity-70" />
      <FloralCorner position="bottom-right" tone="blush" className="opacity-70" />

      <div className="relative z-10 max-w-3xl mx-auto text-center">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.85, ease: [0.16, 1, 0.3, 1] }}
          className="border border-white/40 bg-[#C78391]/28 backdrop-blur-[2px] px-6 py-12 sm:px-14 sm:py-16"
        >
          <p className="font-[var(--font-label)] text-[11px] sm:text-xs font-medium tracking-[0.34em] uppercase text-white/95">
            SAVE THE DATE
          </p>

          <OrnamentalDivider tone="blush" />

          <p className="font-[var(--font-label)] text-xs sm:text-sm font-medium tracking-[0.32em] uppercase text-white/95">
            {weddingConfig.date.displayDay}
          </p>

          <h2 className="mt-3 font-[var(--font-display)] font-light text-4xl sm:text-6xl md:text-7xl tracking-[0.02em] leading-tight text-white">
            {weddingConfig.date.displayDate}
          </h2>

          <p className="mt-4 font-[var(--font-display)] italic text-lg sm:text-2xl text-white/95">
            {weddingConfig.date.muhuratTime}
          </p>

          <p className="mt-2 font-[var(--font-label)] text-[11px] tracking-[0.22em] uppercase text-white/90">
            {weddingConfig.couple.cityState}
          </p>

          <div className="mt-10 flex flex-col items-center gap-4">
            <button
              type="button"
              onClick={handleDownloadIcs}
              className="inline-flex items-center justify-center gap-2.5 px-8 py-3.5 min-h-[46px] bg-white text-[#302A2B] hover:bg-[#FAF8F2] transition-colors duration-200 font-[var(--font-label)] text-xs font-medium tracking-[0.24em] uppercase shadow-[0_14px_30px_-14px_rgba(48,42,43,0.35)] cursor-pointer whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-[#D995AC]"
            >
              {downloaded ? (
                <>
                  <Check className="w-4 h-4 text-[#C78391]" />
                  <span>Calendar File Saved</span>
                </>
              ) : (
                <>
                  <CalendarPlus className="w-4 h-4 text-[#C78391]" />
                  <span>ADD TO CALENDAR</span>
                </>
              )}
            </button>

            <a
              href={googleCalUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 font-[var(--font-label)] text-[11px] tracking-[0.2em] uppercase text-white/95 hover:text-white underline underline-offset-4 py-1 transition-colors whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white rounded"
            >
              <span>Or add via Google Calendar</span>
              <ExternalLink className="w-3.5 h-3.5" />
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  );
};
