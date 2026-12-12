import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { RotateCcw } from 'lucide-react';
import { weddingConfig } from '../config/weddingConfig';
import { OrnamentalDivider } from './decorations/OrnamentalDivider';

const SPARKLES = [
  { top: '12%', left: '9%', size: 6, delay: 0.2, duration: 2.6 },
  { top: '18%', left: '88%', size: 5, delay: 0.9, duration: 3.1 },
  { top: '76%', left: '11%', size: 5, delay: 1.5, duration: 2.9 },
  { top: '82%', left: '91%', size: 6, delay: 0.5, duration: 2.4 },
  { top: '44%', left: '5%', size: 4, delay: 1.8, duration: 3.4 },
  { top: '50%', left: '94%', size: 4, delay: 1.1, duration: 2.8 },
  { top: '10%', left: '52%', size: 4, delay: 2.1, duration: 3.0 },
  { top: '88%', left: '48%', size: 4, delay: 0.7, duration: 2.7 },
];

type ShowerFlowerType = 'crimson-petal' | 'blush-petal' | 'mogra-flower' | 'peach-flower' | 'cream-petal';

interface ShowerPiece {
  id: number;
  startX: number;
  driftX: number;
  size: number;
  delay: number;
  duration: number;
  rotateStart: number;
  rotateEnd: number;
  type: ShowerFlowerType;
}

function renderShowerFlower(type: ShowerFlowerType, size: number) {
  if (type === 'mogra-flower') {
    return (
      <svg width={size} height={size} viewBox="0 0 28 28" fill="none">
        <ellipse cx="14" cy="6.5" rx="3.6" ry="5.8" fill="#FFFDF8" />
        <ellipse cx="21" cy="11.5" rx="3.6" ry="5.8" transform="rotate(72 21 11.5)" fill="#FAF1E2" />
        <ellipse cx="18.3" cy="19.8" rx="3.6" ry="5.8" transform="rotate(144 18.3 19.8)" fill="#FFFDF8" />
        <ellipse cx="9.7" cy="19.8" rx="3.6" ry="5.8" transform="rotate(-144 9.7 19.8)" fill="#FAF1E2" />
        <ellipse cx="7" cy="11.5" rx="3.6" ry="5.8" transform="rotate(-72 7 11.5)" fill="#FFFDF8" />
        <circle cx="14" cy="14" r="2.6" fill="#DFBA72" />
      </svg>
    );
  }

  if (type === 'peach-flower') {
    return (
      <svg width={size} height={size} viewBox="0 0 28 28" fill="none">
        <ellipse cx="14" cy="7" rx="4.5" ry="6" fill="#F5C5B0" />
        <ellipse cx="21" cy="14" rx="6" ry="4.5" fill="#FBDACC" />
        <ellipse cx="14" cy="21" rx="4.5" ry="6" fill="#F5C5B0" />
        <ellipse cx="7" cy="14" rx="6" ry="4.5" fill="#FBDACC" />
        <circle cx="14" cy="14" r="2.6" fill="#C6A266" />
      </svg>
    );
  }

  const petalFill =
    type === 'crimson-petal'
      ? '#DF4A68'
      : type === 'cream-petal'
        ? '#FFF7EC'
        : '#F4B4C6';

  return (
    <svg width={size} height={size * 1.24} viewBox="0 0 22 27" fill="none">
      <path
        d="M11 1 C16.8 4, 20.8 11.2, 18.6 18.8 C16.8 23.8, 13 26, 11 26 C9 26, 5.2 23.8, 3.4 18.8 C1.2 11.2, 5.2 4, 11 1 Z"
        fill={petalFill}
      />
      <path
        d="M11 4.5 C14 8.5, 14.5 15, 11 22"
        stroke="#FFFFFF"
        strokeWidth="0.7"
        opacity="0.45"
      />
    </svg>
  );
}

export const ScratchCard: React.FC = () => {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const isDrawingRef = useRef(false);
  const lastPointRef = useRef<{ x: number; y: number } | null>(null);
  const moveCounterRef = useRef(0);

  const [revealed, setRevealed] = useState(false);
  const [hasInteracted, setHasInteracted] = useState(false);
  const [showerKey, setShowerKey] = useState(0);
  const [showFlowerShower, setShowFlowerShower] = useState(false);

  const showerPieces = useMemo<ShowerPiece[]>(() => {
    const types: ShowerFlowerType[] = [
      'blush-petal',
      'mogra-flower',
      'crimson-petal',
      'peach-flower',
      'cream-petal',
    ];
    return Array.from({ length: 38 }, (_, i) => {
      const spreadX = ((i * 29 + 7) % 96) + 2;
      const swayDir = i % 2 === 0 ? 1 : -1;
      return {
        id: i,
        startX: spreadX,
        driftX: swayDir * (28 + (i % 5) * 18),
        size: 16 + (i % 4) * 4,
        delay: (i % 10) * 0.12 + (i > 18 ? 0.35 : 0),
        duration: 2.9 + (i % 5) * 0.38,
        rotateStart: (i * 37) % 180,
        rotateEnd: ((i * 37) % 180) + swayDir * (220 + (i % 3) * 90),
        type: types[i % types.length],
      };
    });
  }, []);

  const triggerReveal = useCallback(() => {
    setRevealed((prev) => {
      if (prev) return prev;
      setShowerKey((k) => k + 1);
      setShowFlowerShower(true);
      return true;
    });
  }, []);

  useEffect(() => {
    if (!showFlowerShower) return;
    const timer = window.setTimeout(() => {
      setShowFlowerShower(false);
    }, 5200);
    return () => window.clearTimeout(timer);
  }, [showFlowerShower, showerKey]);

  const paintScratchLayer = useCallback(() => {
    const canvas = canvasRef.current;
    const container = containerRef.current;
    if (!canvas || !container) return;

    const rect = container.getBoundingClientRect();
    const width = Math.max(260, Math.round(rect.width));
    const height = Math.max(210, Math.round(rect.height));
    const dpr = Math.min(window.devicePixelRatio || 1, 2);

    canvas.width = width * dpr;
    canvas.height = height * dpr;
    canvas.style.width = `${width}px`;
    canvas.style.height = `${height}px`;

    const ctx = canvas.getContext('2d', { willReadFrequently: true });
    if (!ctx) return;

    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.globalCompositeOperation = 'source-over';
    ctx.clearRect(0, 0, width, height);

    // Rich blush-pink pearlescent foil surface matching the reference
    const gradient = ctx.createLinearGradient(0, 0, width, height);
    gradient.addColorStop(0, '#E7A9BC');
    gradient.addColorStop(0.32, '#D995AC');
    gradient.addColorStop(0.55, '#F0C0CE');
    gradient.addColorStop(0.78, '#D58CA4');
    gradient.addColorStop(1, '#C78391');

    ctx.fillStyle = gradient;
    ctx.fillRect(0, 0, width, height);

    // Subtle satin diagonal sheen bands
    ctx.save();
    ctx.globalAlpha = 0.14;
    ctx.fillStyle = '#FFFFFF';
    for (let i = -height; i < width + height; i += 44) {
      ctx.beginPath();
      ctx.moveTo(i, 0);
      ctx.lineTo(i + 16, 0);
      ctx.lineTo(i - height + 16, height);
      ctx.lineTo(i - height, height);
      ctx.closePath();
      ctx.fill();
    }
    ctx.restore();

    // Fine metallic dust flecks across the foil
    ctx.save();
    for (let i = 0; i < 65; i++) {
      const fx = ((i * 73) % width);
      const fy = ((i * 47 + 19) % height);
      const r = (i % 3) * 0.6 + 0.6;
      ctx.fillStyle = i % 2 === 0 ? 'rgba(255,255,255,0.42)' : 'rgba(250,248,242,0.28)';
      ctx.beginPath();
      ctx.arc(fx, fy, r, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.restore();

    // Inner delicate white border on foil
    ctx.strokeStyle = 'rgba(255, 255, 255, 0.55)';
    ctx.lineWidth = 1;
    ctx.strokeRect(14, 14, width - 28, height - 28);

    // Crisp painted typography on the scratchable foil surface
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';

    ctx.fillStyle = '#FFFFFF';
    ctx.font = `500 ${width < 380 ? 15 : 19}px Montserrat, sans-serif`;
    const promptChars = weddingConfig.scratchCard.promptText.split('').join(' ');
    ctx.fillText(promptChars, width / 2, height / 2 - 12);

    ctx.fillStyle = 'rgba(255, 255, 255, 0.9)';
    ctx.font = `italic ${width < 380 ? 15 : 18}px "Cormorant Garamond", Georgia, serif`;
    ctx.fillText(weddingConfig.scratchCard.helperText, width / 2, height / 2 + 22);
  }, []);

  useEffect(() => {
    paintScratchLayer();
    let resizeTimer: number | undefined;
    const handleResize = () => {
      if (revealed) return;
      window.clearTimeout(resizeTimer);
      resizeTimer = window.setTimeout(() => {
        paintScratchLayer();
      }, 160);
    };
    window.addEventListener('resize', handleResize);
    return () => {
      window.removeEventListener('resize', handleResize);
      window.clearTimeout(resizeTimer);
    };
  }, [paintScratchLayer, revealed]);

  const checkRevealProgress = useCallback(() => {
    const canvas = canvasRef.current;
    if (!canvas || revealed) return;
    const ctx = canvas.getContext('2d', { willReadFrequently: true });
    if (!ctx) return;

    const { width, height } = canvas;
    if (width === 0 || height === 0) return;

    const imageData = ctx.getImageData(0, 0, width, height).data;
    let transparentPixels = 0;
    let sampledPixels = 0;

    // Sample every 16th pixel (stride of 64 bytes) for zero-lag mobile performance
    for (let i = 3; i < imageData.length; i += 64) {
      sampledPixels++;
      if (imageData[i] < 128) {
        transparentPixels++;
      }
    }

    if (sampledPixels > 0 && transparentPixels / sampledPixels >= 0.46) {
      triggerReveal();
    }
  }, [revealed, triggerReveal]);

  const scratchAt = useCallback((clientX: number, clientY: number) => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d', { willReadFrequently: true });
    if (!ctx) return;

    const rect = canvas.getBoundingClientRect();
    const x = clientX - rect.left;
    const y = clientY - rect.top;
    const brushRadius = Math.max(22, Math.min(32, rect.width * 0.065));

    ctx.globalCompositeOperation = 'destination-out';
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';
    ctx.lineWidth = brushRadius * 2;

    if (lastPointRef.current) {
      ctx.beginPath();
      ctx.moveTo(lastPointRef.current.x, lastPointRef.current.y);
      ctx.lineTo(x, y);
      ctx.stroke();
    } else {
      ctx.beginPath();
      ctx.arc(x, y, brushRadius, 0, Math.PI * 2);
      ctx.fill();
    }

    lastPointRef.current = { x, y };
  }, []);

  const handlePointerDown = (e: React.PointerEvent<HTMLCanvasElement>) => {
    if (revealed) return;
    e.currentTarget.setPointerCapture(e.pointerId);
    isDrawingRef.current = true;
    setHasInteracted(true);
    lastPointRef.current = null;
    scratchAt(e.clientX, e.clientY);
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLCanvasElement>) => {
    if (!isDrawingRef.current || revealed) return;
    scratchAt(e.clientX, e.clientY);
    moveCounterRef.current += 1;
    if (moveCounterRef.current % 6 === 0) {
      checkRevealProgress();
    }
  };

  const handlePointerEnd = () => {
    if (!isDrawingRef.current) return;
    isDrawingRef.current = false;
    lastPointRef.current = null;
    checkRevealProgress();
  };

  const handleReset = () => {
    setRevealed(false);
    setShowFlowerShower(false);
    setHasInteracted(false);
    moveCounterRef.current = 0;
    window.requestAnimationFrame(() => {
      paintScratchLayer();
    });
  };

  const { scratchCard } = weddingConfig;

  return (
    <section
      id="scratch-card"
      className="relative bg-[#FAF8F2] py-16 sm:py-24 px-5 sm:px-8"
    >
      {/* Celebratory Pushpa Vrishti (Flower Shower) on Scratch Reveal */}
      <AnimatePresence>
        {showFlowerShower && (
          <div
            key={`flower-shower-${showerKey}`}
            aria-hidden="true"
            className="pointer-events-none fixed inset-0 z-50 overflow-hidden"
          >
            {showerPieces.map((piece) => (
              <motion.span
                key={piece.id}
                initial={{
                  y: '-10vh',
                  x: 0,
                  rotate: piece.rotateStart,
                  opacity: 0,
                  scale: 0.75,
                }}
                animate={{
                  y: '110vh',
                  x: [0, piece.driftX * 0.55, piece.driftX * -0.35, piece.driftX],
                  rotate: piece.rotateEnd,
                  opacity: [0, 0.96, 0.92, 0],
                  scale: [0.8, 1.08, 1, 0.9],
                }}
                exit={{ opacity: 0 }}
                transition={{
                  duration: piece.duration,
                  delay: piece.delay,
                  times: [0, 0.14, 0.82, 1],
                  ease: [0.22, 1, 0.36, 1],
                }}
                style={{ left: `${piece.startX}%` }}
                className="absolute top-0 will-change-transform drop-shadow-[0_4px_8px_rgba(48,42,43,0.16)]"
              >
                {renderShowerFlower(piece.type, piece.size)}
              </motion.span>
            ))}
          </div>
        )}
      </AnimatePresence>

      <div className="max-w-3xl mx-auto text-center">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.85, ease: [0.16, 1, 0.3, 1] }}
        >
          <p className="font-[var(--font-label)] text-[11px] sm:text-xs font-medium tracking-[0.28em] uppercase text-[#C78391]">
            {scratchCard.kicker}
          </p>

          <h2 className="mt-3 font-[var(--font-display)] font-light text-4xl sm:text-5xl text-[#302A2B]">
            Unveil the Celebration
          </h2>

          <OrnamentalDivider tone="ivory" compact />

          {/* Deep Red / Crimson Luxury Scratch Card Shell */}
          <div className="relative mt-8 bg-[#C91432] p-5 sm:p-8 md:p-10 shadow-[0_28px_64px_-24px_rgba(201,20,50,0.42)] overflow-hidden">
            {/* Subtle Sparkling Star Motifs */}
            <div aria-hidden="true" className="pointer-events-none absolute inset-0">
              {SPARKLES.map((sparkle, idx) => (
                <svg
                  key={idx}
                  viewBox="0 0 16 16"
                  fill="none"
                  className="absolute animate-sparkle"
                  style={
                    {
                      top: sparkle.top,
                      left: sparkle.left,
                      width: `${sparkle.size * 2.2}px`,
                      height: `${sparkle.size * 2.2}px`,
                      '--sparkle-delay': `${sparkle.delay}s`,
                      '--sparkle-duration': `${sparkle.duration}s`,
                    } as React.CSSProperties
                  }
                >
                  <path
                    d="M8 0 L9.4 6.6 L16 8 L9.4 9.4 L8 16 L6.6 9.4 L0 8 L6.6 6.6 Z"
                    fill="#FFF4E6"
                    opacity="0.88"
                  />
                </svg>
              ))}
            </div>

            {/* Inner Ornamental Frame */}
            <div className="relative z-10 border border-white/35 p-4 sm:p-7">
              <p className="font-[var(--font-label)] text-[10px] sm:text-xs font-medium tracking-[0.3em] uppercase text-white/90">
                {weddingConfig.couple.monogram} · ROYAL INVITATION
              </p>

              {/* Interactive Scratch Surface Container */}
              <div
                ref={containerRef}
                className="relative mt-5 mx-auto w-full min-h-[230px] sm:min-h-[260px] flex items-center justify-center bg-[#9F0D25]/60 border border-white/25 overflow-hidden select-none"
              >
                {/* Hidden Announcement Revealed Underneath */}
                <div className="relative z-0 px-6 py-8 sm:px-10 sm:py-10 text-center text-white">
                  <p className="font-[var(--font-label)] text-[10px] sm:text-xs tracking-[0.26em] uppercase text-[#FAD8E2]">
                    {scratchCard.revealedKicker}
                  </p>
                  <h3 className="mt-3 font-[var(--font-serif-title)] text-2xl sm:text-3xl md:text-4xl font-normal leading-snug text-white">
                    {scratchCard.revealedHeadline}
                  </h3>
                  <p className="mt-3 font-[var(--font-label)] text-xs sm:text-sm font-medium tracking-[0.2em] uppercase text-[#FFF1F5]">
                    {scratchCard.revealedDateLine}
                  </p>
                  <p className="mt-4 font-[var(--font-display)] italic text-lg sm:text-xl text-white/90 max-w-md mx-auto leading-relaxed">
                    {scratchCard.revealedMessage}
                  </p>
                </div>

                {/* Real Interactive HTML5 Canvas Blush-Pink Foil */}
                <canvas
                  ref={canvasRef}
                  aria-label="Interactive scratch card surface. Rub to reveal the wedding announcement."
                  onPointerDown={handlePointerDown}
                  onPointerMove={handlePointerMove}
                  onPointerUp={handlePointerEnd}
                  onPointerCancel={handlePointerEnd}
                  className={`absolute inset-0 z-10 w-full h-full touch-none cursor-crosshair transition-opacity duration-700 ease-out ${
                    revealed ? 'opacity-0 pointer-events-none' : 'opacity-100'
                  }`}
                />
              </div>

              {/* Subtle Accessibility & Replay Controls */}
              <div className="mt-5 flex items-center justify-center gap-6 text-white/85">
                {!revealed ? (
                  <button
                    type="button"
                    onClick={triggerReveal}
                    className="font-[var(--font-label)] text-[10px] sm:text-[11px] tracking-[0.22em] uppercase underline underline-offset-4 hover:text-white transition-colors py-1.5 px-2 cursor-pointer whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white rounded"
                  >
                    {hasInteracted ? 'Finish Revealing' : 'Tap to Reveal'}
                  </button>
                ) : (
                  <button
                    type="button"
                    onClick={handleReset}
                    className="inline-flex items-center gap-2 font-[var(--font-label)] text-[10px] sm:text-[11px] tracking-[0.22em] uppercase text-white/90 hover:text-white transition-colors py-1.5 px-3 cursor-pointer whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white rounded"
                  >
                    <RotateCcw className="w-3.5 h-3.5" />
                    <span>Scratch Again</span>
                  </button>
                )}
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};
