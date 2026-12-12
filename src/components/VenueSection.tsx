import React from 'react';
import { motion } from 'motion/react';
import { MapPin, Navigation, MessageCircle } from 'lucide-react';
import { weddingConfig } from '../config/weddingConfig';
import { OrnamentalDivider } from './decorations/OrnamentalDivider';
import { FloralCorner } from './decorations/FloralCorner';

export const VenueSection: React.FC = () => {
  const { venue, contact } = weddingConfig;

  const mapEmbedUrl = `https://maps.google.com/maps?q=${encodeURIComponent(
    venue.mapQuery
  )}&t=&z=13&ie=UTF8&iwloc=&output=embed`;

  const whatsappUrl = contact.whatsappNumber
    ? `https://wa.me/${contact.whatsappNumber.replace(/\D/g, '')}?text=${encodeURIComponent(
        contact.whatsappPrefillMessage
      )}`
    : null;

  return (
    <section
      id="venue"
      className="relative overflow-hidden bg-[#FAF8F2] py-24 sm:py-32 px-5 sm:px-8"
    >
      <FloralCorner position="top-left" tone="ivory" className="opacity-75" />
      <FloralCorner position="bottom-right" tone="ivory" className="opacity-75" />

      <div className="relative z-10 max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.85, ease: [0.16, 1, 0.3, 1] }}
          className="text-center max-w-2xl mx-auto"
        >
          <p className="font-[var(--font-label)] text-[11px] sm:text-xs font-medium tracking-[0.28em] uppercase text-[#C78391]">
            {venue.kicker}
          </p>
          <h2 className="mt-3 font-[var(--font-display)] font-light text-4xl sm:text-5xl md:text-6xl text-[#302A2B]">
            {venue.title}
          </h2>
          <OrnamentalDivider tone="ivory" compact />
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
          className="mt-12 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-stretch"
        >
          {/* Venue Details Card */}
          <div className="lg:col-span-5 bg-[#FFFFFF] border border-[#D9D0C5] p-8 sm:p-10 flex flex-col justify-between shadow-[0_18px_42px_-26px_rgba(48,42,43,0.16)]">
            <div>
              <div className="inline-flex items-center gap-2 font-[var(--font-label)] text-[10px] tracking-[0.24em] uppercase text-[#C78391]">
                <MapPin className="w-3.5 h-3.5" />
                <span>Celebration Destination</span>
              </div>

              <h3 className="mt-4 font-[var(--font-serif-title)] font-normal text-2xl sm:text-3xl leading-snug text-[#302A2B]">
                {venue.name}
              </h3>

              <address className="mt-5 not-italic space-y-1.5 font-[var(--font-body)] font-light text-sm sm:text-base leading-relaxed text-[#5C5350]">
                {venue.addressLines.map((line, idx) => (
                  <p key={idx}>{line}</p>
                ))}
                <p className="font-normal text-[#302A2B]">{venue.cityPostal}</p>
              </address>

              <p className="mt-6 pt-5 border-t border-[#D9D0C5]/80 font-[var(--font-display)] italic text-lg leading-relaxed text-[#8A7D78]">
                {venue.landmarkNote}
              </p>
            </div>

            <div className="mt-8 flex flex-col sm:flex-row lg:flex-col gap-3">
              <a
                href={venue.directionsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2.5 px-6 py-3.5 min-h-[46px] bg-[#302A2B] text-[#FAF8F2] hover:bg-[#C78391] transition-colors duration-200 font-[var(--font-label)] text-xs font-medium tracking-[0.22em] uppercase whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C78391] focus-visible:ring-offset-2"
              >
                <Navigation className="w-4 h-4" />
                <span>Get Directions</span>
              </a>

              {whatsappUrl && (
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2.5 px-6 py-3.5 min-h-[46px] bg-[#FAF8F2] text-[#302A2B] border border-[#D9D0C5] hover:border-[#C78391] hover:text-[#C78391] transition-colors duration-200 font-[var(--font-label)] text-xs font-medium tracking-[0.2em] uppercase whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C78391] focus-visible:ring-offset-2"
                >
                  <MessageCircle className="w-4 h-4" />
                  <span>WhatsApp Concierge</span>
                </a>
              )}
            </div>
          </div>

          {/* Embedded Interactive Google Map */}
          <div className="lg:col-span-7 bg-[#FFFFFF] border border-[#D9D0C5] p-2.5 sm:p-3.5 shadow-[0_18px_42px_-26px_rgba(48,42,43,0.16)] flex flex-col">
            <div className="relative w-full min-h-[340px] sm:min-h-[420px] lg:h-full flex-1 bg-[#F2ECE3] overflow-hidden border border-[#D9D0C5]/60">
              <iframe
                title={`Map of ${venue.name}`}
                src={mapEmbedUrl}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                allowFullScreen
                className="w-full h-full min-h-[340px] sm:min-h-[420px] border-0"
              />
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};
