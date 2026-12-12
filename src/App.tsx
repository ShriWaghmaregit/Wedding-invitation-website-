import { useCallback, useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { weddingConfig } from './config/weddingConfig';
import { weddingAudio } from './utils/weddingAudio';
import { OmSealIntro } from './components/OmSealIntro';
import { GaneshVideoPlayer } from './components/GaneshVideoPlayer';
import { GoldenRevealOverlay } from './components/GoldenRevealOverlay';
import { AmbientFloralLayer } from './components/decorations/AmbientFloralLayer';
import { Navbar } from './components/Navbar';
import { OpeningSection } from './components/OpeningSection';
import { GaneshaSection } from './components/GaneshaSection';
import { InvitationCard } from './components/InvitationCard';
import { CountdownSection } from './components/CountdownSection';
import { ScratchCard } from './components/ScratchCard';
import { SaveTheDate } from './components/SaveTheDate';
import { OurStory } from './components/OurStory';
import { WeddingEvents } from './components/WeddingEvents';
import { VenueSection } from './components/VenueSection';
import { RsvpSection } from './components/RsvpSection';
import { Footer } from './components/Footer';
import { PhotoLightbox } from './components/PhotoLightbox';
import { FloatingControls } from './components/FloatingControls';

type ExperiencePhase = 'seal' | 'opening' | 'video' | 'transition' | 'site';

export default function App() {
  const [phase, setPhase] = useState<ExperiencePhase>('seal');
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);
  const [musicPlaying, setMusicPlaying] = useState(false);
  const [needsAudioUnlock, setNeedsAudioUnlock] = useState(false);

  const openingTimerRef = useRef<number | null>(null);
  const transitionTimerRef = useRef<number | null>(null);

  // Clean up timers and audio on unmount
  useEffect(() => {
    return () => {
      if (openingTimerRef.current !== null) window.clearTimeout(openingTimerRef.current);
      if (transitionTimerRef.current !== null) window.clearTimeout(transitionTimerRef.current);
      weddingAudio.stop(true);
    };
  }, []);

  // Lock page scrolling during the full-screen intro sequence
  useEffect(() => {
    const isLocked = phase === 'seal' || phase === 'opening' || phase === 'video';
    if (isLocked) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [phase]);

  // Fallback unlock on first interaction if a browser blocked async autoplay after video ended
  useEffect(() => {
    if (!needsAudioUnlock || (phase !== 'transition' && phase !== 'site')) return;

    const unlockPlayback = () => {
      setNeedsAudioUnlock(false);
      void weddingAudio.start(false).then((started) => {
        setMusicPlaying(started);
      });
    };

    window.addEventListener('pointerdown', unlockPlayback, { once: true, passive: true });
    window.addEventListener('touchstart', unlockPlayback, { once: true, passive: true });
    window.addEventListener('keydown', unlockPlayback, { once: true });

    return () => {
      window.removeEventListener('pointerdown', unlockPlayback);
      window.removeEventListener('touchstart', unlockPlayback);
      window.removeEventListener('keydown', unlockPlayback);
    };
  }, [phase, needsAudioUnlock]);

  // Step 1 -> Step 2 -> Step 3: Tap Om Wax Seal -> Opening Animation -> Ganesh Video
  const handleTapToOpen = useCallback(() => {
    if (phase !== 'seal') return;
    // Prime uploaded wedding audio during the user's tap so it can autoplay smoothly after video ends
    weddingAudio.prime();
    setPhase('opening');

    if (openingTimerRef.current !== null) {
      window.clearTimeout(openingTimerRef.current);
    }

    openingTimerRef.current = window.setTimeout(() => {
      setPhase('video');
    }, 2850);
  }, [phase]);

  // Step 3 -> Step 4 -> Step 5: Ganesh Video Ends / Skipped -> Golden Floral Reveal -> Main Website
  const handleVideoComplete = useCallback(() => {
    setPhase((current) => {
      if (current !== 'video') return current;
      return 'transition';
    });

    if (transitionTimerRef.current !== null) {
      window.clearTimeout(transitionTimerRef.current);
    }

    window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });

    // Automatically play the uploaded wedding song as the main opening screen enters
    setNeedsAudioUnlock(false);
    void weddingAudio.start(true).then((started) => {
      if (started) {
        setMusicPlaying(true);
      } else {
        setNeedsAudioUnlock(true);
        setMusicPlaying(false);
      }
    });

    transitionTimerRef.current = window.setTimeout(() => {
      setPhase('site');
    }, 1300);
  }, []);

  // Optional Replay Invitation Intro from Floating Controls or Footer
  const handleReplayIntro = useCallback(() => {
    if (openingTimerRef.current !== null) window.clearTimeout(openingTimerRef.current);
    if (transitionTimerRef.current !== null) window.clearTimeout(transitionTimerRef.current);

    setNeedsAudioUnlock(false);
    weddingAudio.stop(true);
    setMusicPlaying(false);
    setLightboxIndex(null);
    window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
    setPhase('seal');
  }, []);

  const handleToggleMusic = useCallback(() => {
    setNeedsAudioUnlock(false);
    if (musicPlaying) {
      weddingAudio.stop(false);
      setMusicPlaying(false);
    } else {
      void weddingAudio.start(false).then((started) => {
        setMusicPlaying(started);
      });
    }
  }, [musicPlaying]);

  const handleExploreInvitation = useCallback(() => {
    const ganeshaEl = document.getElementById('ganesha');
    if (ganeshaEl) {
      ganeshaEl.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }, []);

  const handleOpenPhoto = useCallback((imageSrc: string) => {
    const foundIndex = weddingConfig.gallery.findIndex((item) => item.src === imageSrc);
    setLightboxIndex(foundIndex >= 0 ? foundIndex : 0);
  }, []);

  const showMainSite = phase === 'transition' || phase === 'site';

  return (
    <div className="min-h-screen w-full bg-[#FAF8F2] text-[#302A2B] overflow-x-clip">
      {/* PHASE 1 & 2: Om Wax Seal Opening Screen & Golden Seal Activation */}
      <AnimatePresence mode="wait">
        {(phase === 'seal' || phase === 'opening') && (
          <OmSealIntro
            key="om-seal-intro"
            isOpening={phase === 'opening'}
            onTapToOpen={handleTapToOpen}
          />
        )}

        {/* PHASE 3: Exact Uploaded 17-Second Ganesh Wedding Invitation Video */}
        {phase === 'video' && (
          <GaneshVideoPlayer
            key="ganesh-video-player"
            onComplete={handleVideoComplete}
          />
        )}
      </AnimatePresence>

      {/* PHASE 4: Soft Golden Light & Floral Petal Transition Veil */}
      <AnimatePresence>
        {phase === 'transition' && <GoldenRevealOverlay key="golden-reveal" />}
      </AnimatePresence>

      {/* PHASE 5: Upgraded Luxury Royal Indian Wedding Invitation Website */}
      {showMainSite && (
        <motion.div
          initial={{ opacity: 0, scale: 0.985 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1.05, ease: [0.16, 1, 0.3, 1] }}
          className="relative"
        >
          {/* Ambient Floating Blossoms, Golden Dust & Parallax Botanical Branches */}
          <AmbientFloralLayer />

          <Navbar />

          <main className="relative z-20">
            {/* SECTION 01: Royal Wooden Archway Hero */}
            <OpeningSection onOpenInvitation={handleExploreInvitation} />

            {/* SECTION 02: Ganesha Invocation */}
            <GaneshaSection />

            {/* SECTION 03: Bride & Groom Invitation Card */}
            <InvitationCard />

            {/* SECTION 04: Live Wedding Countdown */}
            <CountdownSection />

            {/* SECTION 05: Interactive Scratch Card */}
            <ScratchCard />

            {/* SECTION 06: Save The Date */}
            <SaveTheDate />

            {/* SECTION 07: Our Story */}
            <OurStory onOpenPhoto={handleOpenPhoto} />

            {/* SECTION 08: Wedding Events & Gallery Strip */}
            <WeddingEvents onOpenPhoto={handleOpenPhoto} />

            {/* SECTION 09: The Venue & Directions */}
            <VenueSection />

            {/* SECTION 10: Mobile-Friendly Royal RSVP */}
            <RsvpSection />
          </main>

          {/* FINAL INVITATION & LUXURY FOOTER */}
          <Footer onReplayIntro={handleReplayIntro} />

          {/* Floating Music, WhatsApp Share & Replay Intro Controls */}
          <FloatingControls
            musicPlaying={musicPlaying}
            onToggleMusic={handleToggleMusic}
            onReplayIntro={handleReplayIntro}
          />

          {/* Fullscreen Responsive Photo Lightbox */}
          <PhotoLightbox
            photos={weddingConfig.gallery}
            activeIndex={lightboxIndex}
            onClose={() => setLightboxIndex(null)}
            onSelectIndex={setLightboxIndex}
          />
        </motion.div>
      )}
    </div>
  );
}
