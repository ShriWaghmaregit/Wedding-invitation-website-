import React, { useCallback, useEffect, useRef, useState } from 'react';
import { motion } from 'motion/react';
import { Volume2, VolumeX } from 'lucide-react';
import { weddingConfig } from '../config/weddingConfig';

interface GaneshVideoPlayerProps {
  onComplete: () => void;
}

export const GaneshVideoPlayer: React.FC<GaneshVideoPlayerProps> = ({ onComplete }) => {
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const completedRef = useRef(false);

  const [isReady, setIsReady] = useState(false);
  const [isMuted, setIsMuted] = useState(false);
  const [hasError, setHasError] = useState(false);

  const finishSafely = useCallback(() => {
    if (completedRef.current) return;
    completedRef.current = true;
    onComplete();
  }, [onComplete]);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    let cancelled = false;

    const attemptPlayback = async () => {
      try {
        video.currentTime = 0;
        video.muted = false;
        setIsMuted(false);
        await video.play();
      } catch {
        if (cancelled) return;
        // Graceful fallback if browser requires muted autoplay
        try {
          video.muted = true;
          setIsMuted(true);
          await video.play();
        } catch {
          if (!cancelled) {
            setHasError(true);
          }
        }
      }
    };

    void attemptPlayback();

    return () => {
      cancelled = true;
      video.pause();
    };
  }, []);

  // Graceful auto-continue if video encounters an unrecoverable error
  useEffect(() => {
    if (!hasError) return;
    const timer = window.setTimeout(() => {
      finishSafely();
    }, 2400);
    return () => window.clearTimeout(timer);
  }, [hasError, finishSafely]);

  const toggleMute = () => {
    const video = videoRef.current;
    if (!video) return;
    const nextMuted = !isMuted;
    video.muted = nextMuted;
    setIsMuted(nextMuted);
  };

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
      className="fixed inset-0 z-50 h-[100svh] w-full overflow-hidden bg-[#160A0D] flex items-center justify-center"
    >
      {/* Subtle Ambient Champagne-Gold Vignette Behind Video Frame */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            'radial-gradient(circle at 50% 50%, rgba(198,162,102,0.16) 0%, rgba(22,10,13,0.92) 72%)',
        }}
      />

      {/* Elegant Loading Shimmer While Video Buffers (Never Stuck on Blank Black) */}
      {!isReady && !hasError && (
        <div className="absolute inset-0 z-10 flex flex-col items-center justify-center text-center px-6">
          <span className="font-[var(--font-devanagari)] text-4xl text-[#E8D5AE] animate-pulse">
            ॐ
          </span>
          <p className="mt-4 font-[var(--font-label)] text-[10px] tracking-[0.28em] uppercase text-[#E8D5AE]/80">
            Preparing Sacred Invocation
          </p>
        </div>
      )}

      {/* Exact Uploaded Ganesh Wedding Invitation Video — Original Aspect Ratio Preserved */}
      {!hasError ? (
        <video
          ref={videoRef}
          src={weddingConfig.intro.ganeshVideoSrc}
          playsInline
          preload="auto"
          loop={false}
          controls={false}
          onCanPlay={() => setIsReady(true)}
          onPlaying={() => setIsReady(true)}
          onEnded={finishSafely}
          onError={() => setHasError(true)}
          className={`relative z-10 w-full h-full max-h-[100svh] max-w-full object-contain transition-opacity duration-500 ${
            isReady ? 'opacity-100' : 'opacity-0'
          }`}
        />
      ) : (
        <div className="relative z-10 max-w-md mx-auto px-6 text-center text-[#FAF8F2]">
          <p className="font-[var(--font-devanagari)] text-3xl text-[#E8D5AE]">
            || श्री गणेशाय नमः ||
          </p>
          <p className="mt-3 font-[var(--font-display)] italic text-xl text-[#FAF8F2]/85">
            Entering the wedding celebration…
          </p>
          <button
            type="button"
            onClick={finishSafely}
            className="mt-6 px-6 py-2.5 min-h-[42px] border border-[#E8D5AE]/60 text-[#FAF8F2] font-[var(--font-label)] text-[11px] tracking-[0.22em] uppercase hover:bg-[#E8D5AE]/15 transition-colors cursor-pointer"
          >
            Continue to Invitation
          </button>
        </div>
      )}

      {/* Top Subtle Sound Control (Respects Autoplay & Allows Muting) */}
      {!hasError && (
        <button
          type="button"
          onClick={toggleMute}
          aria-label={isMuted ? 'Unmute Ganesh video' : 'Mute Ganesh video'}
          className="absolute top-4 left-4 sm:top-6 sm:left-6 z-20 inline-flex items-center gap-2 px-3.5 py-2 min-h-[40px] bg-[#160A0D]/65 hover:bg-[#160A0D]/85 backdrop-blur-md border border-[#E8D5AE]/35 text-[#FAF8F2] font-[var(--font-label)] text-[10px] tracking-[0.2em] uppercase transition-colors cursor-pointer whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E8D5AE]"
        >
          {isMuted ? (
            <>
              <VolumeX className="w-3.5 h-3.5 text-[#E8D5AE]" />
              <span>Tap for Sound</span>
            </>
          ) : (
            <>
              <Volume2 className="w-3.5 h-3.5 text-[#E8D5AE]" />
              <span>Sound On</span>
            </>
          )}
        </button>
      )}

      {/* Subtle Optional Skip Intro Button */}
      <button
        type="button"
        onClick={finishSafely}
        className="absolute top-4 right-4 sm:top-6 sm:right-6 z-20 px-4 py-2 min-h-[40px] bg-[#160A0D]/65 hover:bg-[#160A0D]/85 backdrop-blur-md border border-[#E8D5AE]/35 text-[#FAF8F2]/90 hover:text-white font-[var(--font-label)] text-[10px] tracking-[0.24em] uppercase transition-colors cursor-pointer whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E8D5AE]"
      >
        {weddingConfig.intro.skipLabel}
      </button>
    </motion.div>
  );
};
