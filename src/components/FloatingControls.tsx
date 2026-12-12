import React from 'react';
import { Volume2, VolumeX, RotateCcw, Share2 } from 'lucide-react';
import { weddingConfig } from '../config/weddingConfig';

interface FloatingControlsProps {
  musicPlaying: boolean;
  onToggleMusic: () => void;
  onReplayIntro: () => void;
}

export const FloatingControls: React.FC<FloatingControlsProps> = ({
  musicPlaying,
  onToggleMusic,
  onReplayIntro,
}) => {
  const { couple, date } = weddingConfig;
  const shareUrl = typeof window !== 'undefined' ? window.location.href : '';
  const shareText = `|| श्री गणेशाय नमः ||\nYou are warmly invited to the royal wedding of ${couple.groomFirstName} & ${couple.brideFirstName} on ${date.displayDay}, ${date.displayDate}.\n\nOpen our invitation: ${shareUrl}`;
  const whatsappHref = `https://wa.me/?text=${encodeURIComponent(shareText)}`;

  return (
    <div
      aria-label="Invitation controls"
      className="fixed bottom-4 right-4 sm:bottom-6 sm:right-6 z-40 flex items-center gap-2"
    >
      <button
        type="button"
        onClick={onReplayIntro}
        title="Replay Om Seal & Ganesh Video"
        aria-label="Replay invitation intro"
        className="w-11 h-11 flex items-center justify-center bg-[#FAF8F2]/94 hover:bg-[#6E1423] text-[#6E1423] hover:text-[#FAF8F2] border border-[#C6A266]/65 shadow-[0_10px_24px_-10px_rgba(48,42,43,0.35)] backdrop-blur-md transition-colors duration-200 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#6E1423]"
      >
        <RotateCcw className="w-4 h-4" />
      </button>

      <a
        href={whatsappHref}
        target="_blank"
        rel="noopener noreferrer"
        title="Share invitation via WhatsApp"
        aria-label="Share invitation on WhatsApp"
        className="w-11 h-11 flex items-center justify-center bg-[#FAF8F2]/94 hover:bg-[#6E1423] text-[#6E1423] hover:text-[#FAF8F2] border border-[#C6A266]/65 shadow-[0_10px_24px_-10px_rgba(48,42,43,0.35)] backdrop-blur-md transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#6E1423]"
      >
        <Share2 className="w-4 h-4" />
      </a>

      <button
        type="button"
        onClick={onToggleMusic}
        title={musicPlaying ? 'Mute wedding music' : 'Play soft wedding music'}
        aria-label={musicPlaying ? 'Mute background wedding music' : 'Play background wedding music'}
        aria-pressed={musicPlaying}
        className={`h-11 px-3.5 inline-flex items-center gap-2 border shadow-[0_10px_24px_-10px_rgba(48,42,43,0.35)] backdrop-blur-md transition-colors duration-200 cursor-pointer whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#6E1423] ${
          musicPlaying
            ? 'bg-[#6E1423] text-[#FAF8F2] border-[#C6A266]/80 hover:bg-[#550E1B]'
            : 'bg-[#FAF8F2]/94 text-[#6E1423] border-[#C6A266]/65 hover:bg-[#6E1423] hover:text-[#FAF8F2]'
        }`}
      >
        {musicPlaying ? <Volume2 className="w-4 h-4" /> : <VolumeX className="w-4 h-4" />}
        <span className="hidden sm:inline font-[var(--font-label)] text-[10px] tracking-[0.2em] uppercase">
          {musicPlaying ? 'Music On' : 'Music'}
        </span>
      </button>
    </div>
  );
};
