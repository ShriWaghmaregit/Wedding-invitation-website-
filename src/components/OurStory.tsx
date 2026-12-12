import React from 'react';
import { motion } from 'motion/react';
import { weddingConfig } from '../config/weddingConfig';
import { FloralCorner } from './decorations/FloralCorner';
import { OrnamentalDivider } from './decorations/OrnamentalDivider';
import { AnimatedButterfly } from './decorations/AnimatedButterfly';
import { ResilientImage } from './ResilientImage';

interface OurStoryProps {
  onOpenPhoto: (imageSrc: string) => void;
}

export const OurStory: React.FC<OurStoryProps> = ({ onOpenPhoto }) => {
  const { story, couple } = weddingConfig;

  return (
    <section
      id="story"
      className="relative overflow-hidden bg-[#FAF8F2] py-24 sm:py-32 px-5 sm:px-8"
    >
      {/* Subtle Floral Corners & Floating Butterflies */}
      <FloralCorner position="top-left" tone="ivory" className="opacity-80" />
      <FloralCorner position="bottom-right" tone="ivory" className="opacity-80" />

      <div className="relative z-10 max-w-6xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          {/* Narrative Column */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.85, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-6 text-center lg:text-left relative"
          >
            <AnimatedButterfly
              size={34}
              tone="rose"
              delaySeconds={0.4}
              className="hidden sm:block absolute -top-10 right-4 lg:right-8 opacity-80"
            />

            <p className="font-[var(--font-label)] text-[11px] sm:text-xs font-medium tracking-[0.28em] uppercase text-[#C78391]">
              {story.kicker}
            </p>

            <h2 className="mt-3 font-[var(--font-display)] font-light text-4xl sm:text-5xl md:text-6xl text-[#302A2B]">
              {story.title}
            </h2>

            <div className="flex justify-center lg:justify-start">
              <OrnamentalDivider tone="ivory" compact />
            </div>

            <blockquote className="mt-4 font-[var(--font-display)] italic text-2xl sm:text-3xl leading-snug text-[#302A2B]">
              “{story.leadQuote}”
            </blockquote>

            <div className="mt-6 space-y-4 font-[var(--font-body)] font-light text-sm sm:text-base leading-[1.85] text-[#5C5350] max-w-xl mx-auto lg:mx-0">
              {story.paragraphs.map((paragraph, index) => (
                <p key={index}>{paragraph}</p>
              ))}
            </div>

            {/* Quiet Editorial Milestones Row */}
            <div className="mt-10 pt-8 border-t border-[#D9D0C5] grid grid-cols-3 gap-4 text-center lg:text-left">
              {story.milestones.map((milestone) => (
                <div key={milestone.year}>
                  <p className="font-[var(--font-display)] text-2xl sm:text-3xl text-[#C78391] tabular-nums">
                    {milestone.year}
                  </p>
                  <p className="mt-1 font-[var(--font-label)] text-[10px] tracking-[0.14em] uppercase text-[#8A7D78] leading-relaxed">
                    {milestone.label}
                  </p>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Framed Couple Photograph Column */}
          <motion.div
            initial={{ opacity: 0, scale: 0.96 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.95, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-6 relative flex justify-center"
          >
            <AnimatedButterfly
              size={30}
              tone="rose"
              delaySeconds={2.1}
              className="absolute -bottom-6 left-2 sm:left-4 z-20 opacity-85"
            />
            <AnimatedButterfly
              size={24}
              tone="rose"
              delaySeconds={4.2}
              className="absolute top-6 -right-1 sm:right-2 z-20 opacity-75"
            />

            <div className="relative w-full max-w-md bg-[#FFFFFF] border border-[#D9D0C5] p-3 sm:p-4 shadow-[0_24px_54px_-28px_rgba(48,42,43,0.22)]">
              <button
                type="button"
                onClick={() => onOpenPhoto(story.image)}
                aria-label="View couple portrait full screen"
                className="group relative block w-full overflow-hidden border border-[#D9D0C5]/70 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C78391]"
              >
                <div className="aspect-[3/4] w-full overflow-hidden bg-[#F4EFE6]">
                  <ResilientImage
                    src={story.image}
                    alt={story.imageAlt}
                    fallbackTitle={`${couple.groomFirstName} & ${couple.brideFirstName}`}
                    className="w-full h-full object-cover object-center transition-transform duration-700 ease-out group-hover:scale-[1.04]"
                  />
                </div>
              </button>

              <div className="pt-4 pb-1 text-center">
                <p className="font-[var(--font-display)] italic text-lg text-[#302A2B]">
                  {couple.groomFirstName} &amp; {couple.brideFirstName}
                </p>
                <p className="font-[var(--font-label)] text-[10px] tracking-[0.22em] uppercase text-[#8A7D78] mt-0.5">
                  {couple.cityState}
                </p>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};
