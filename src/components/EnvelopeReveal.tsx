import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import confetti from 'canvas-confetti';
import { Volume2, VolumeX, Sparkles } from 'lucide-react';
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

    // Ultra-vibrant party fireworks bursts
    const colors = ['#EC4899', '#F97316', '#FACC15', '#7C3AED', '#38BDF8', '#FFFFFF'];
    window.setTimeout(() => {
      confetti({
        particleCount: 55,
        angle: 65,
        spread: 60,
        origin: { x: 0.14, y: 0.65 },
        colors,
        gravity: 0.7,
        scalar: 0.95,
        ticks: 220,
      });
      confetti({
        particleCount: 55,
        angle: 115,
        spread: 60,
        origin: { x: 0.86, y: 0.65 },
        colors,
        gravity: 0.7,
        scalar: 0.95,
        ticks: 220,
      });
    }, 280);

    window.setTimeout(() => {
      confetti({
        particleCount: 70,
        spread: 120,
        startVelocity: 36,
        origin: { x: 0.5, y: 0.42 },
        colors,
        gravity: 0.65,
        scalar: 0.9,
        ticks: 240,
      });
    }, 740);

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
      className="velvet-backdrop fixed inset-0 z-50 flex flex-col items-center justify-center overflow-hidden px-5 py-10 text-white"
      initial={{ opacity: 1 }}
      animate={{ opacity: isFading ? 0 : 1 }}
      transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
      role="dialog"
      aria-modal="true"
      aria-label="Mở thiệp mời sinh nhật Four of Us"
    >
      <div className="pointer-events-none fixed inset-3 rounded-2xl border border-[#FEF08A]/25 sm:inset-8" />

      {/* Top Teaser */}
      <motion.div
        className="relative z-10 mb-8 text-center"
        animate={{ opacity: isFading ? 0 : 1, y: isFading ? -10 : 0 }}
        transition={{ duration: 0.45 }}
      >
        <span className="inline-flex items-center gap-1.5 rounded-full border border-[#FEF08A]/50 bg-white/15 px-4 py-1 text-[10px] font-bold uppercase tracking-[0.28em] text-[#FEF08A] backdrop-blur-sm">
          <Sparkles className="h-3.5 w-3.5" />
          Birthday Party Invitation
        </span>
        <h1 className="mt-3 font-editorial text-3xl font-semibold tracking-[0.03em] text-white sm:text-4xl">
          {eventConfig.envelope.teaser}
        </h1>
      </motion.div>

      {/* Vibrant Magenta-Violet-Gold 3D Envelope */}
      <motion.div
        className="perspective-1400 relative z-10 cursor-pointer select-none"
        onClick={handleOpen}
        animate={{ scale: isFading ? 1.12 : 1 }}
        whileHover={stage === 'sealed' ? { y: -4 } : undefined}
        transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
        aria-label="Chạm để mở phong bì thiệp mời"
      >
        <div className="relative h-[196px] w-[min(86vw,320px)] sm:h-[240px] sm:w-[370px]">
          <div className="pointer-events-none absolute -bottom-7 left-1/2 h-9 w-[84%] -translate-x-1/2 rounded-full bg-black/45 blur-xl" />

          {/* Envelope Base */}
          <div className="absolute inset-0 rounded-xl border border-[#FEF08A]/45 bg-gradient-to-b from-[#BE185D] to-[#6D28D9] shadow-2xl" />

          {/* Inner Bright Card */}
          <motion.div
            className="paper-texture absolute inset-x-4 top-3 bottom-3 flex flex-col items-center justify-center rounded-lg border-2 border-[#EC4899]/60 px-5 text-center shadow-xl"
            initial={{ y: 0 }}
            animate={{ y: isOpening ? -84 : 0 }}
            transition={{ duration: 0.75, delay: 0.18, ease: [0.22, 1, 0.36, 1] }}
            style={{ zIndex: isOpening ? 24 : 10 }}
          >
            <p className="whitespace-nowrap font-editorial text-2xl font-bold leading-tight tracking-[0.12em] text-[#BE185D] sm:text-3xl">
              {eventConfig.eventName}
            </p>
            <div className="my-2 h-1 w-12 rounded-full bg-gradient-to-r from-[#EC4899] via-[#F97316] to-[#FACC15]" />
            <p className="text-[10px] font-bold uppercase leading-relaxed tracking-[0.16em] text-[#7C3AED] sm:tracking-[0.2em]">
              {eventConfig.tagline}
            </p>
          </motion.div>

          {/* Front Pocket Folds */}
          <div
            className="pointer-events-none absolute inset-0 overflow-hidden rounded-xl"
            style={{ zIndex: 20 }}
          >
            <div
              className="absolute inset-0 bg-[#DB2777]"
              style={{ clipPath: 'polygon(0 0, 51% 52%, 0 100%)' }}
            />
            <div
              className="absolute inset-0 bg-[#9333EA]"
              style={{ clipPath: 'polygon(100% 0, 49% 52%, 100% 100%)' }}
            />
            <div
              className="absolute inset-0 bg-gradient-to-r from-[#BE185D] via-[#EC4899] to-[#EA580C]"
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
                stroke="rgba(254,240,138,0.65)"
                strokeWidth="1.4"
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
              className="backface-hidden absolute inset-0 bg-gradient-to-b from-[#F43F5E] to-[#BE185D]"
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
                  stroke="rgba(254,240,138,0.7)"
                  strokeWidth="1.4"
                />
              </svg>
            </div>
            <div
              className="backface-hidden absolute inset-0 bg-[#6D28D9]"
              style={{
                clipPath: 'polygon(0 0, 100% 0, 50% 100%)',
                transform: 'rotateX(180deg)',
              }}
            />
          </motion.div>

          {/* Radiant Gold & Tangerine Seal */}
          <AnimatePresence>
            {!isOpening && (
              <motion.div
                exit={{ scale: 1.3, opacity: 0, transition: { duration: 0.3 } }}
                className="absolute left-1/2 top-[53%] z-40 flex h-14 w-14 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border-2 border-white shadow-[0_8px_24px_rgba(250,204,21,0.6)]"
                style={{
                  background:
                    'linear-gradient(135deg, #FACC15 0%, #F97316 100%)',
                }}
              >
                <span className="font-editorial text-xl font-bold tracking-wider text-[#4C1D95]">
                  {eventConfig.envelope.sealText}
                </span>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </motion.div>

      {/* Bottom Action */}
      <motion.div
        className="relative z-10 mt-10 flex flex-col items-center gap-3.5"
        animate={{ opacity: stage === 'sealed' ? 1 : 0 }}
        transition={{ duration: 0.3 }}
      >
        <button
          type="button"
          onClick={handleOpen}
          disabled={stage !== 'sealed'}
          className="min-h-[48px] rounded-full bg-gradient-to-r from-[#FACC15] via-[#FB923C] to-[#EC4899] px-9 py-3.5 text-xs font-bold uppercase tracking-[0.22em] text-[#1E1028] shadow-[0_12px_32px_rgba(250,204,21,0.45)] transition-transform duration-200 hover:scale-105 active:scale-[0.98]"
        >
          Mở thiệp ngay
        </button>

        <button
          type="button"
          onClick={() => setWithMusic((prev) => !prev)}
          className="inline-flex items-center gap-2 text-[11px] font-medium tracking-wider text-[#FEF08A] transition-colors hover:text-white"
        >
          {withMusic ? (
            <>
              <Volume2 className="h-3.5 w-3.5" />
              <span>Bật nhạc nền sinh nhật</span>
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
