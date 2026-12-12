import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { weddingConfig } from '../config/weddingConfig';
import { OrnamentalDivider } from './decorations/OrnamentalDivider';

interface TimeRemaining {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
  isComplete: boolean;
}

function calculateTimeRemaining(targetIso: string): TimeRemaining {
  const targetMs = new Date(targetIso).getTime();
  const nowMs = Date.now();
  const diff = targetMs - nowMs;

  if (Number.isNaN(targetMs) || diff <= 0) {
    return { days: 0, hours: 0, minutes: 0, seconds: 0, isComplete: true };
  }

  const totalSeconds = Math.floor(diff / 1000);
  const days = Math.floor(totalSeconds / 86400);
  const hours = Math.floor((totalSeconds % 86400) / 3600);
  const minutes = Math.floor((totalSeconds % 3600) / 60);
  const seconds = totalSeconds % 60;

  return { days, hours, minutes, seconds, isComplete: false };
}

function padTwo(value: number): string {
  return String(value).padStart(2, '0');
}

export const CountdownSection: React.FC = () => {
  const [timeLeft, setTimeLeft] = useState<TimeRemaining>(() =>
    calculateTimeRemaining(weddingConfig.date.isoDate)
  );

  useEffect(() => {
    const update = () => setTimeLeft(calculateTimeRemaining(weddingConfig.date.isoDate));
    update();
    const timer = window.setInterval(update, 1000);
    return () => window.clearInterval(timer);
  }, []);

  const units = [
    { label: 'DAYS', value: padTwo(timeLeft.days) },
    { label: 'HOURS', value: padTwo(timeLeft.hours) },
    { label: 'MINUTES', value: padTwo(timeLeft.minutes) },
    { label: 'SECONDS', value: padTwo(timeLeft.seconds) },
  ];

  return (
    <section
      id="countdown"
      className="relative bg-[#FAF8F2] py-20 sm:py-28 px-5 sm:px-8"
    >
      <div className="max-w-4xl mx-auto text-center">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.35 }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
        >
          <p className="font-[var(--font-label)] text-[11px] sm:text-xs font-medium tracking-[0.28em] uppercase text-[#6E1423]">
            UNTIL TWO SOULS BECOME ONE
          </p>

          <OrnamentalDivider tone="ivory" compact />

          {timeLeft.isComplete ? (
            <div className="mt-10 bg-[#FFFFFF] border border-[#C6A266]/55 px-8 py-10 max-w-xl mx-auto">
              <p className="font-[var(--font-display)] text-3xl sm:text-4xl text-[#302A2B]">
                The Celebration Has Begun
              </p>
              <p className="mt-2 font-[var(--font-body)] text-sm text-[#8A7D78]">
                Wishing {weddingConfig.couple.groomFirstName} &amp;{' '}
                {weddingConfig.couple.brideFirstName} a lifetime of joy and grace.
              </p>
            </div>
          ) : (
            <div
              className="mt-10 grid grid-cols-2 sm:grid-cols-4 gap-4 sm:gap-6 max-w-3xl mx-auto"
              role="timer"
              aria-live="off"
              aria-label="Countdown to the wedding"
            >
              {units.map((unit) => (
                <div
                  key={unit.label}
                  className="relative bg-[#FFFFFF] border border-[#D9D0C5] py-7 sm:py-9 px-4 flex flex-col items-center justify-center shadow-[0_14px_34px_-22px_rgba(48,42,43,0.2)] overflow-hidden"
                >
                  <span
                    aria-hidden="true"
                    className="absolute top-0 inset-x-6 h-px bg-gradient-to-r from-transparent via-[#C6A266]/70 to-transparent"
                  />
                  <div className="relative h-14 sm:h-16 md:h-18 flex items-center justify-center overflow-hidden">
                    <AnimatePresence mode="popLayout" initial={false}>
                      <motion.span
                        key={unit.value}
                        initial={{ y: 12, opacity: 0 }}
                        animate={{ y: 0, opacity: 1 }}
                        exit={{ y: -12, opacity: 0 }}
                        transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
                        className="font-[var(--font-display)] font-light text-5xl sm:text-6xl md:text-7xl leading-none text-[#302A2B] tabular-nums tracking-tight"
                      >
                        {unit.value}
                      </motion.span>
                    </AnimatePresence>
                  </div>
                  <span className="mt-3 h-px w-8 bg-[#C6A266]/65" aria-hidden="true" />
                  <span className="mt-3 font-[var(--font-label)] text-[10px] sm:text-[11px] font-medium tracking-[0.26em] uppercase text-[#8A7D78]">
                    {unit.label}
                  </span>
                </div>
              ))}
            </div>
          )}
        </motion.div>
      </div>
    </section>
  );
};
