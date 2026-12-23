import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import confetti from 'canvas-confetti';
import { Volume2, VolumeX } from 'lucide-react';
import { eventConfig } from '../config/event.config';
import { soundEngine } from '../utils/audio';
import { useReducedMotion } from '../hooks/useReducedMotion';

interface EnvelopeRevealProps {
  onOpened: (musicStarted: boolean) => void;
}

type Stage = 'sealed' | 'opening' | 'fading';

export const EnvelopeReveal: React.FC<EnvelopeRevealProps> = ({ onOpened }) => {
  const [stage, setStage] = useState<Stage>('sealed');
  const [withMusic, setWithMusic] = useState(true);
  const reducedMotion = useReducedMotion();

  const handleOpen = () => {
    if (stage !== 'sealed') return;

    soundEngine.playEnvelopeOpen();
    const musicStarted = withMusic ? soundEngine.startMusic() : false;

    if (reducedMotion) {
      setStage('fading');
      window.setTimeout(() => onOpened(musicStarted), 250);
      return;
    }

    setStage('opening');

    // Refined luxury champagne & rose-gold fireworks bursts
    const colors = ['#F3DFBE', '#D4B07A', '#C68A94', '#FAF6F0', '#8A233C'];
    window.setTimeout(() => {
      confetti({
        particleCount: 45,
        angle: 65,
        spread: 55,
        origin: { x: 0.15, y: 0.65 },
        colors,
        gravity: 0.72,
        scalar: 0.9,
        ticks: 220,
      });
      confetti({
        particleCount: 45,
        angle: 115,
        spread: 55,
        origin: { x: 0.85, y: 0.65 },
        colors,
        gravity: 0.72,
        scalar: 0.9,
        ticks: 220,
      });
    }, 320);

    window.setTimeout(() => {
      confetti({
        particleCount: 55,
        spread: 110,
        startVelocity: 32,
        origin: { x: 0.5, y: 0.42 },
        colors,
        gravity: 0.65,
        scalar: 0.85,
        ticks: 240,
      });
    }, 780);

    window.setTimeout(() => {
      setStage('fading');
    }, 1050);

    window.setTimeout(() => {
      onOpened(musicStarted);
    }, 1750);
  };

  const isOpening = stage === 'opening' || stage === 'fading';
  const isFading = stage === 'fading';

  return (
    <motion.div
      className="velvet-backdrop fixed inset-0 z-50 flex flex-col items-center justify-center overflow-hidden px-5 py-10 text-[#FAF6F0]"
      initial={{ opacity: 1 }}
      animate={{ opacity: isFading ? 0 : 1 }}
      transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
      role="dialog"
      aria-modal="true"
      aria-label="Mở thiệp mời sinh nhật Four of Us"
    >
      {/* Subtle architectural outer hairline border */}
      <div className="pointer-events-none fixed inset-3 border border-[#E8CFA6]/15 sm:inset-8" />

      {/* Restrained warm vignette */}
      <div
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            'radial-gradient(circle at 50% 48%, rgba(212, 176, 122, 0.12) 0%, transparent 64%)',
        }}
      />

      {/* Top Editorial Label */}
      <motion.div
        className="relative z-10 mb-8 text-center"
        animate={{ opacity: isFading ? 0 : 1, y: isFading ? -10 : 0 }}
        transition={{ duration: 0.45 }}
      >
        <p className="text-[10px] uppercase tracking-[0.42em] text-[#E8CFA6]/75">
          {eventConfig.envelope.editionLabel}
        </p>
        <h1 className="mt-2.5 font-editorial text-2xl font-normal tracking-[0.06em] text-[#FAF6F0] sm:text-3xl">
          {eventConfig.envelope.teaser}
        </h1>
      </motion.div>

      {/* Architectural 3D Minimalist Envelope */}
      <motion.div
        className="perspective-1400 relative z-10 cursor-pointer select-none"
        onClick={handleOpen}
        animate={{ scale: isFading ? 1.12 : 1 }}
        whileHover={stage === 'sealed' ? { y: -3 } : undefined}
        transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
        aria-label="Chạm để mở phong bì thiệp mời"
      >
        <div className="relative h-[196px] w-[min(86vw,320px)] sm:h-[240px] sm:w-[370px]">
          <div className="pointer-events-none absolute -bottom-7 left-1/2 h-9 w-[84%] -translate-x-1/2 rounded-full bg-black/55 blur-xl" />

          {/* Envelope Base */}
          <div className="absolute inset-0 rounded-[4px] border border-[#E8CFA6]/30 bg-gradient-to-b from-[#4B1020] to-[#310814] shadow-2xl" />

          {/* Inner Cotton Card sliding gently upward */}
          <motion.div
            className="paper-texture absolute inset-x-4 top-3 bottom-3 flex flex-col items-center justify-center rounded-[2px] border border-[#D4B07A]/70 px-5 text-center shadow-xl"
            initial={{ y: 0 }}
            animate={{ y: isOpening ? -84 : 0 }}
            transition={{ duration: 0.75, delay: 0.18, ease: [0.22, 1, 0.36, 1] }}
            style={{ zIndex: isOpening ? 24 : 10 }}
          >
            <div className="pointer-events-none absolute inset-2 border border-[#64172B]/15" />
            <p className="whitespace-nowrap font-editorial text-2xl font-semibold leading-tight tracking-[0.14em] text-[#64172B] sm:text-3xl">
              {eventConfig.eventName}
            </p>
            <div className="my-2 h-px w-10 bg-[#D4B07A]" />
            <p className="text-[10px] font-medium uppercase leading-relaxed tracking-[0.16em] text-[#7A541F] sm:tracking-[0.22em]">
              {eventConfig.tagline}
            </p>
          </motion.div>

          {/* Front Pocket Folds */}
          <div
            className="pointer-events-none absolute inset-0 overflow-hidden rounded-[4px]"
            style={{ zIndex: 20 }}
          >
            <div
              className="absolute inset-0 bg-[#5C1427]"
              style={{ clipPath: 'polygon(0 0, 51% 52%, 0 100%)' }}
            />
            <div
              className="absolute inset-0 bg-[#571225]"
              style={{ clipPath: 'polygon(100% 0, 49% 52%, 100% 100%)' }}
            />
            <div
              className="absolute inset-0 bg-gradient-to-t from-[#4D0F20] to-[#68182E]"
              style={{ clipPath: 'polygon(0 100%, 50% 48%, 100% 100%)' }}
            />
            <svg
              className="absolute inset-0 h-full w-full"
              viewBox="0 0 370 240"
              preserveAspectRatio="none"
            >
              <path
                d="M0 240 L185 115 L370 240"
                fill="none"
                stroke="rgba(232,207,166,0.32)"
                strokeWidth="1"
              />
            </svg>
          </div>

          {/* 3D Top Flap */}
          <motion.div
            className="preserve-3d absolute inset-x-0 top-0 h-[56%] origin-top"
            style={{ zIndex: isOpening ? 5 : 30 }}
            animate={{ rotateX: isOpening ? -175 : 0 }}
            transition={{ duration: 0.65, ease: [0.34, 1.05, 0.64, 1] }}
          >
            <div
              className="backface-hidden absolute inset-0 bg-gradient-to-b from-[#721B33] to-[#561224]"
              style={{ clipPath: 'polygon(0 0, 100% 0, 50% 100%)' }}
            >
              <svg
                className="h-full w-full"
                viewBox="0 0 370 135"
                preserveAspectRatio="none"
              >
                <path
                  d="M2 1 L185 132 L368 1"
                  fill="none"
                  stroke="rgba(232,207,166,0.42)"
                  strokeWidth="1"
                />
              </svg>
            </div>
            <div
              className="backface-hidden absolute inset-0 bg-[#3B0B18]"
              style={{
                clipPath: 'polygon(0 0, 100% 0, 50% 100%)',
                transform: 'rotateX(180deg)',
              }}
            />
          </motion.div>

          {/* Minimalist Wax Seal */}
          <AnimatePresence>
            {!isOpening && (
              <motion.div
                exit={{ scale: 1.25, opacity: 0, transition: { duration: 0.3 } }}
                className="absolute left-1/2 top-[53%] z-40 flex h-14 w-14 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border border-[#F2D9A9]/70 shadow-[0_8px_22px_rgba(0,0,0,0.5)]"
                style={{
                  background:
                    'radial-gradient(circle at 35% 30%, #E3C086 0%, #B48442 52%, #7D551F 100%)',
                }}
              >
                <span className="font-editorial text-lg font-semibold tracking-wider text-[#3A0B18]">
                  {eventConfig.envelope.sealText}
                </span>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </motion.div>

      {/* Subtle Bottom Action */}
      <motion.div
        className="relative z-10 mt-10 flex flex-col items-center gap-3.5"
        animate={{ opacity: stage === 'sealed' ? 1 : 0 }}
        transition={{ duration: 0.3 }}
      >
        <button
          type="button"
          onClick={handleOpen}
          disabled={stage !== 'sealed'}
          className="min-h-[48px] rounded-full border border-[#E8CFA6]/65 bg-transparent px-9 py-3.5 text-xs font-medium uppercase tracking-[0.24em] text-[#FAF6F0] transition-all duration-300 hover:border-[#E8CFA6] hover:bg-[#E8CFA6] hover:text-[#2A0712] active:scale-[0.98]"
        >
          Mở thiệp
        </button>

        <button
          type="button"
          onClick={() => setWithMusic((prev) => !prev)}
          className="inline-flex items-center gap-2 text-[11px] tracking-wider text-[#E8CFA6]/70 transition-colors hover:text-[#FAF6F0]"
        >
          {withMusic ? (
            <>
              <Volume2 className="h-3.5 w-3.5 text-[#D4B07A]" />
              <span>Kèm nhạc nền nhẹ nhàng</span>
            </>
          ) : (
            <>
              <VolumeX className="h-3.5 w-3.5" />
              <span>Không phát nhạc</span>
            </>
          )}
        </button>
      </motion.div>
    </motion.div>
  );
};
