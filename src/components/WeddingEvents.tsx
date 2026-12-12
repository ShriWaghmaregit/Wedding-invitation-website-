import React from 'react';
import { motion } from 'motion/react';
import { Clock, Crown, Flame, MapPin, Sparkles, UtensilsCrossed } from 'lucide-react';
import { weddingConfig } from '../config/weddingConfig';
import { OrnamentalDivider } from './decorations/OrnamentalDivider';
import { FloralCorner } from './decorations/FloralCorner';
import { ResilientImage } from './ResilientImage';

interface WeddingEventsProps {
  onOpenPhoto: (imageSrc: string) => void;
}

const EVENT_ICONS: Record<string, React.ComponentType<{ className?: string }>> = {
  'wedding-ceremony': Flame,
  baraat: Crown,
  'main-celebration': Sparkles,
  reception: UtensilsCrossed,
};

export const WeddingEvents: React.FC<WeddingEventsProps> = ({ onOpenPhoto }) => {
  return (
    <section
      id="events"
      className="relative overflow-hidden bg-[#FFFFFF] py-24 sm:py-32 px-5 sm:px-8 border-y border-[#D9D0C5]/65"
    >
      <FloralCorner position="top-right" tone="ivory" className="opacity-70" />
      <FloralCorner position="bottom-left" tone="ivory" className="opacity-70" />

      <div className="relative z-10 max-w-6xl mx-auto">
        {/* Section Heading */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.85, ease: [0.16, 1, 0.3, 1] }}
          className="text-center max-w-2xl mx-auto"
        >
          <p className="font-[var(--font-label)] text-[11px] sm:text-xs font-medium tracking-[0.28em] uppercase text-[#6E1423]">
            THE ROYAL ITINERARY
          </p>
          <h2 className="mt-3 font-[var(--font-display)] font-light text-4xl sm:text-5xl md:text-6xl text-[#302A2B]">
            Wedding Events
          </h2>
          <OrnamentalDivider tone="ivory" compact />
          <p className="font-[var(--font-body)] font-light text-sm sm:text-base leading-relaxed text-[#8A7D78]">
            Each ritual and festivity has been thoughtfully woven together to celebrate tradition,
            joy, and family warmth throughout the day.
          </p>
        </motion.div>

        {/* Editorial Alternating Event Timeline */}
        <div className="mt-16 sm:mt-20 space-y-16 sm:space-y-24">
          {weddingConfig.events.map((event, index) => {
            const isReversed = index % 2 === 1;
            const eventNum = String(index + 1).padStart(2, '0');
            const EventIcon = EVENT_ICONS[event.id] || Sparkles;

            return (
              <motion.article
                key={event.id}
                initial={{ opacity: 0, y: 28 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.85, ease: [0.16, 1, 0.3, 1] }}
                className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-stretch"
              >
                {/* Event Photography Frame */}
                <div
                  className={`lg:col-span-6 ${isReversed ? 'lg:order-2' : 'lg:order-1'}`}
                >
                  <div className="h-full bg-[#FAF8F2] border border-[#C6A266]/45 p-2.5 sm:p-3.5 shadow-[0_18px_40px_-28px_rgba(48,42,43,0.18)]">
                    <button
                      type="button"
                      onClick={() => onOpenPhoto(event.image)}
                      aria-label={`View ${event.title} photo full screen`}
                      className="group relative block w-full h-full overflow-hidden cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#6E1423]"
                    >
                      <div className="aspect-[4/3] lg:h-full w-full overflow-hidden bg-[#F2EBE1]">
                        <ResilientImage
                          src={event.image}
                          alt={event.imageAlt}
                          fallbackTitle={event.title}
                          className="w-full h-full object-cover object-center transition-transform duration-700 ease-out group-hover:scale-[1.04]"
                        />
                      </div>
                    </button>
                  </div>
                </div>

                {/* Event Editorial Details */}
                <div
                  className={`lg:col-span-6 flex flex-col justify-center ${
                    isReversed ? 'lg:order-1 lg:pr-6' : 'lg:order-2 lg:pl-6'
                  }`}
                >
                  <div className="flex items-center gap-3 font-[var(--font-label)] text-[11px] tracking-[0.24em] uppercase text-[#6E1423]">
                    <EventIcon className="w-4 h-4 text-[#C6A266] shrink-0" />
                    <span className="tabular-nums">{eventNum}.</span>
                    <span aria-hidden="true">·</span>
                    <span>{event.date}</span>
                  </div>

                  <h3 className="mt-3 font-[var(--font-serif-title)] font-normal text-3xl sm:text-4xl text-[#302A2B]">
                    {event.title}
                  </h3>

                  <p className="mt-1.5 font-[var(--font-display)] italic text-xl text-[#8A7D78]">
                    {event.subtitle}
                  </p>

                  <p className="mt-5 font-[var(--font-body)] font-light text-sm sm:text-base leading-[1.85] text-[#5C5350]">
                    {event.description}
                  </p>

                  {/* Unboxed Clean Event Logistics */}
                  <div className="mt-7 pt-6 border-t border-[#C6A266]/35 space-y-3 text-sm text-[#302A2B]">
                    <div className="flex items-center gap-3">
                      <Clock className="w-4 h-4 text-[#6E1423] shrink-0" />
                      <span className="font-[var(--font-body)] font-normal">{event.time}</span>
                    </div>
                    <div className="flex items-center gap-3">
                      <MapPin className="w-4 h-4 text-[#6E1423] shrink-0" />
                      <span className="font-[var(--font-body)] font-light text-[#5C5350]">
                        {event.venueArea} · {weddingConfig.venue.name}
                      </span>
                    </div>
                    <div className="pt-1 font-[var(--font-label)] text-[10px] tracking-[0.2em] uppercase text-[#8A7D78]">
                      Attire · <span className="text-[#302A2B]">{event.attire}</span>
                    </div>
                  </div>
                </div>
              </motion.article>
            );
          })}
        </div>

        {/* Responsive Wedding Moments Gallery Strip */}
        <div className="mt-20 pt-14 border-t border-[#D9D0C5]/80">
          <div className="text-center mb-8">
            <p className="font-[var(--font-label)] text-[10px] sm:text-[11px] tracking-[0.26em] uppercase text-[#8A7D78]">
              GLIMPSES OF THE CELEBRATION
            </p>
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-6 gap-3">
            {weddingConfig.gallery.map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => onOpenPhoto(item.src)}
                aria-label={`Open gallery image: ${item.caption}`}
                className="group relative aspect-square overflow-hidden border border-[#D9D0C5] bg-[#FAF8F2] cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C78391]"
              >
                <ResilientImage
                  src={item.src}
                  alt={item.caption}
                  fallbackTitle={item.moment}
                  className="w-full h-full object-cover transition-transform duration-500 ease-out group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-[#302A2B]/0 group-hover:bg-[#302A2B]/25 transition-colors duration-200" />
              </button>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
