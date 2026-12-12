import React, { useEffect, useState } from 'react';
import { weddingConfig } from '../config/weddingConfig';

const NAV_LINKS = [
  { href: '#invitation', label: 'Invitation' },
  { href: '#story', label: 'Our Story' },
  { href: '#events', label: 'Events' },
  { href: '#venue', label: 'Venue' },
  { href: '#rsvp', label: 'RSVP' },
];

export const Navbar: React.FC = () => {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setVisible(window.scrollY > window.innerHeight * 0.65);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const scrollToRsvp = () => {
    const el = document.getElementById('rsvp');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <header
      className={`fixed top-0 inset-x-0 z-40 transition-all duration-300 ease-out ${
        visible
          ? 'translate-y-0 opacity-100 bg-[#FAF8F2]/95 backdrop-blur-md border-b border-[#C6A266]/35'
          : '-translate-y-full opacity-0 pointer-events-none'
      }`}
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 h-14 sm:h-16 flex items-center justify-between gap-8">
        {/* Zone 1: Single-line Brand Wordmark */}
        <a
          href="#opening"
          className="font-[var(--font-display)] text-xl sm:text-2xl font-normal tracking-wide text-[#302A2B] whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#6E1423] rounded"
        >
          {weddingConfig.couple.groomFirstName} &amp; {weddingConfig.couple.brideFirstName}
        </a>

        {/* Zone 2: 5 Clean Single-Line Nav Links */}
        <nav
          aria-label="Wedding sections"
          className="hidden md:flex items-center gap-6 font-[var(--font-label)] text-[11px] tracking-[0.2em] uppercase text-[#8A7D78]"
        >
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="relative py-1 whitespace-nowrap shrink-0 hover:text-[#6E1423] transition-colors after:content-[''] after:absolute after:left-0 after:bottom-0 after:h-px after:w-0 after:bg-[#C6A266] hover:after:w-full after:transition-all after:duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#6E1423] rounded"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Zone 3: Single Primary Action */}
        <button
          type="button"
          onClick={scrollToRsvp}
          className="px-4 py-2 font-[var(--font-label)] text-[10px] sm:text-[11px] font-medium tracking-[0.18em] uppercase text-[#FAF8F2] bg-[#6E1423] hover:bg-[#550E1B] border border-[#C6A266]/55 transition-colors duration-200 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#6E1423] focus-visible:ring-offset-2 focus-visible:ring-offset-[#FAF8F2]"
        >
          RSVP Now
        </button>
      </div>
    </header>
  );
};
