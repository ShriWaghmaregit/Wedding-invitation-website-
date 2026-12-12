import React from 'react';
import { motion } from 'motion/react';
import { Heart, Instagram, Mail, MessageCircle, RotateCcw, Share2 } from 'lucide-react';
import { weddingConfig } from '../config/weddingConfig';
import { FloralCorner } from './decorations/FloralCorner';
import { FloralWreathAccent } from './decorations/FloralWreathAccent';

interface FooterProps {
  onReplayIntro: () => void;
}

export const Footer: React.FC<FooterProps> = ({ onReplayIntro }) => {
  const { couple, contact, footer, date } = weddingConfig;

  const whatsappUrl = contact.whatsappNumber
    ? `https://wa.me/${contact.whatsappNumber.replace(/\D/g, '')}?text=${encodeURIComponent(
        contact.whatsappPrefillMessage
      )}`
    : null;

  const shareUrl = typeof window !== 'undefined' ? window.location.href : '';
  const shareInviteText = `|| श्री गणेशाय नमः ||\nYou are cordially invited to celebrate the royal wedding of ${couple.groomFirstName} & ${couple.brideFirstName} on ${date.displayDay}, ${date.displayDate}.\n\nView our invitation: ${shareUrl}`;
  const whatsappShareUrl = `https://wa.me/?text=${encodeURIComponent(shareInviteText)}`;

  return (
    <footer className="relative overflow-hidden bg-[#FFFFFF] border-t border-[#C6A266]/45 pt-24 pb-16 px-5 sm:px-8 text-center">
      <FloralCorner position="top-left" tone="ivory" className="opacity-55" />
      <FloralCorner position="bottom-right" tone="ivory" className="opacity-75" />

      <motion.div
        initial={{ opacity: 0, y: 18 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.3 }}
        transition={{ duration: 0.85, ease: [0.16, 1, 0.3, 1] }}
        className="relative z-10 max-w-2xl mx-auto"
      >
        <p className="font-[var(--font-devanagari)] text-base sm:text-lg tracking-wider text-[#6E1423]">
          {footer.auspiciousText}
        </p>

        <h2 className="mt-3 font-[var(--font-display)] font-light text-4xl sm:text-5xl md:text-6xl tracking-[0.03em] text-[#302A2B]">
          {couple.groomFirstName}{' '}
          <span className="font-[var(--font-script)] text-[#6E1423] text-5xl sm:text-6xl mx-1">
            &amp;
          </span>{' '}
          {couple.brideFirstName}
        </h2>

        <p className="mt-3 font-[var(--font-label)] text-[11px] tracking-[0.26em] uppercase text-[#8A7D78]">
          {date.displayDay} · {date.displayDate} · {couple.cityState}
        </p>

        <FloralWreathAccent className="my-5" />

        <p className="font-[var(--font-display)] italic text-lg sm:text-xl text-[#8A7D78]">
          {footer.closingNote}
        </p>

        {contact.weddingHashtag && (
          <p className="mt-3 font-[var(--font-label)] text-xs tracking-[0.2em] text-[#C6A266]">
            {contact.weddingHashtag}
          </p>
        )}

        {/* Primary Share & Replay Actions */}
        <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
          <a
            href={whatsappShareUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-2 px-6 py-3 min-h-[44px] bg-[#6E1423] hover:bg-[#550E1B] text-[#FAF8F2] border border-[#C6A266]/60 font-[var(--font-label)] text-[11px] font-medium tracking-[0.2em] uppercase transition-colors whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#6E1423]"
          >
            <Share2 className="w-3.5 h-3.5" />
            <span>Share on WhatsApp</span>
          </a>

          <button
            type="button"
            onClick={onReplayIntro}
            className="inline-flex items-center justify-center gap-2 px-6 py-3 min-h-[44px] bg-[#FAF8F2] hover:bg-[#F3ECE0] text-[#302A2B] border border-[#D9D0C5] hover:border-[#C6A266] font-[var(--font-label)] text-[11px] font-medium tracking-[0.2em] uppercase transition-colors cursor-pointer whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#6E1423]"
          >
            <RotateCcw className="w-3.5 h-3.5 text-[#6E1423]" />
            <span>Replay Royal Intro</span>
          </button>
        </div>

        {/* Functional Contact & Social Links (Rendered when configured) */}
        <div className="mt-8 flex flex-wrap items-center justify-center gap-x-6 gap-y-3 text-xs font-[var(--font-label)] tracking-[0.16em] uppercase text-[#5C5350]">
          {whatsappUrl && (
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 py-2 hover:text-[#6E1423] transition-colors whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#6E1423] rounded px-1"
            >
              <MessageCircle className="w-3.5 h-3.5 text-[#6E1423]" />
              <span>{contact.whatsappDisplay}</span>
            </a>
          )}

          {contact.email && (
            <a
              href={`mailto:${contact.email}`}
              className="inline-flex items-center gap-2 py-2 hover:text-[#6E1423] transition-colors whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#6E1423] rounded px-1"
            >
              <Mail className="w-3.5 h-3.5 text-[#6E1423]" />
              <span>Email Family</span>
            </a>
          )}

          {contact.groomInstagram && (
            <a
              href={contact.groomInstagram}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 py-2 hover:text-[#6E1423] transition-colors whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#6E1423] rounded px-1"
            >
              <Instagram className="w-3.5 h-3.5 text-[#6E1423]" />
              <span>{couple.groomFirstName}</span>
            </a>
          )}

          {contact.brideInstagram && (
            <a
              href={contact.brideInstagram}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 py-2 hover:text-[#6E1423] transition-colors whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#6E1423] rounded px-1"
            >
              <Instagram className="w-3.5 h-3.5 text-[#6E1423]" />
              <span>{couple.brideFirstName}</span>
            </a>
          )}
        </div>

        {/* Minimal Luxury Credit Line */}
        <div className="mt-12 pt-7 border-t border-[#D9D0C5]/75 flex items-center justify-center gap-1.5 font-[var(--font-body)] text-xs text-[#8A7D78]">
          <span>{footer.creditPrefix}</span>
          <Heart className="w-3.5 h-3.5 text-[#6E1423] fill-[#6E1423]/40" aria-hidden="true" />
          <span className="font-[var(--font-display)] italic text-sm text-[#302A2B]">
            {footer.creditBrand}
          </span>
        </div>
      </motion.div>
    </footer>
  );
};
