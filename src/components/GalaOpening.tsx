import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import confetti from 'canvas-confetti';
import { Volume2, VolumeX } from 'lucide-react';
import { eventConfig } from '../config/event.config';
import { soundEngine } from '../utils/audio';
import { useReducedMotion } from '../hooks/useReducedMotion';

interface GalaOpeningProps {
  onOpened: (musicStarted: boolean) => void;
}

export const GalaOpening: React.FC<GalaOpeningProps> = ({ onOpened }) => {
  const [opening, setOpening] = useState(false);
  const [withMusic, setWithMusic] = useState(true);
  const reducedMotion = useReducedMotion();

  const handleTrigger = () => {
    if (opening) return;
    setOpening(true);

    soundEngine.playEnvelopeOpen();
    const musicStarted = withMusic ? soundEngine.startMusic() : false;

    if (!reducedMotion) {
      const colors = ['#F5D08A', '#FF2E63', '#FFF7DF', '#D49B42'];
      window.setTimeout(() => {
        confetti({
          particleCount: 55,
          angle: 65,
          spread: 58,
          origin: { x: 0.14, y: 0.65 },
          colors,
          gravity: 0.72,
          scalar: 0.9,
        });
        confetti({
          particleCount: 55,
          angle: 115,
          spread: 58,
          origin: { x: 0.86, y: 0.65 },
          colors,
          gravity: 0.72,
          scalar: 0.9,
        });
      }, 240);

      window.setTimeout(() => {
        confetti({
          particleCount: 65,
          spread: 110,
          startVelocity: 34,
          origin: { x: 0.5, y: 0.45 },
          colors,
          gravity: 0.65,
          scalar: 0.85,
        });
      }, 620);
    }

    window.setTimeout(() => {
      onOpened(musicStarted);
    }, reducedMotion ? 300 : 1250);
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center overflow-hidden"
      role="dialog"
      aria-modal="true"
      aria-label="Mở thiệp mời Four of Us"
    >
      {/* Left Cinema Curtain */}
      <motion.div
        className="obsidian-stage absolute inset-y-0 left-0 w-1/2 border-r border-[#F5D08A]/20"
        initial={{ x: 0 }}
        animate={{ x: opening ? '-100%' : 0 }}
        transition={{ duration: 0.95, delay: 0.25, ease: [0.76, 0, 0.24, 1] }}
      />

      {/* Right Cinema Curtain */}
      <motion.div
        className="obsidian-stage absolute inset-y-0 right-0 w-1/2 border-l border-[#F5D08A]/20"
        initial={{ x: 0 }}
        animate={{ x: opening ? '100%' : 0 }}
        transition={{ duration: 0.95, delay: 0.25, ease: [0.76, 0, 0.24, 1] }}
      />

      {/* Center Kinetic Orbital Emblem */}
      <AnimatePresence>
        {!opening && (
          <motion.div
            initial={{ opacity: 0, scale: 0.92 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 1.35 }}
            transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
            className="relative z-10 flex flex-col items-center px-6 text-center"
          >
            <p className="mb-8 text-[10px] font-medium uppercase tracking-[0.44em] text-[#F5D08A]/80">
              {eventConfig.envelope.teaser}
            </p>

            {/* Interactive Orbital Seal Button */}
            <button
              type="button"
              onClick={handleTrigger}
              aria-label="Chạm để mở thiệp mời"
              className="group relative flex h-60 w-60 items-center justify-center rounded-full focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#F5D08A] sm:h-68 sm:w-68"
            >
              {/* Subtle Ruby + Gold ambient aura */}
              <span
                className="pointer-events-none absolute inset-0 rounded-full blur-3xl transition-opacity duration-500 group-hover:opacity-100"
                style={{
                  background:
                    'radial-gradient(circle, rgba(255,46,99,0.28) 0%, rgba(245,208,138,0.16) 50%, transparent 72%)',
                }}
              />

              {/* Rotating Circular Typography SVG */}
              <svg
                viewBox="0 0 240 240"
                className="animate-orbit pointer-events-none absolute inset-0 h-full w-full"
                aria-hidden="true"
              >
                <defs>
                  <path
                    id="orbitPath"
                    d="M 120, 120 m -92, 0 a 92,92 0 1,1 184,0 a 92,92 0 1,1 -184,0"
                  />
                </defs>
                <text
                  fill="#F5D08A"
                  fillOpacity="0.72"
                  fontSize="9.5"
                  fontWeight="500"
                  letterSpacing="4.6"
                >
                  <textPath href="#orbitPath" startOffset="0%">
                    FOUR OF US · 15 · 01 · 2027 · BIRTHDAY GALA ·
                  </textPath>
                </text>
              </svg>

              {/* Outer Hairline Gold Ring */}
              <span className="pointer-events-none absolute inset-7 rounded-full border border-[#F5D08A]/35 transition-transform duration-500 group-hover:scale-105 group-hover:border-[#F5D08A]/80" />

              {/* Center Medallion */}
              <motion.div
                whileHover={{ scale: 1.06 }}
                whileTap={{ scale: 0.94 }}
                className="glass-panel relative flex h-32 w-32 flex-col items-center justify-center rounded-full shadow-[0_0_50px_rgba(245,208,138,0.22)] transition-all duration-300 group-hover:border-[#F5D08A] sm:h-36 sm:w-36"
              >
                <span className="text-liquid-gold font-editorial text-5xl font-semibold leading-none tracking-[0.12em] sm:text-6xl">
                  IV
                </span>
                <span className="mt-2 text-[9px] font-medium uppercase tracking-[0.32em] text-[#FF2E63]">
                  Chạm mở
                </span>
              </motion.div>
            </button>

            <button
              type="button"
              onClick={() => setWithMusic((prev) => !prev)}
              className="mt-9 inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-4 py-2 text-[11px] tracking-[0.14em] text-[#F8F5F0]/75 transition-colors hover:border-[#F5D08A]/45 hover:text-[#F5D08A]"
            >
              {withMusic ? (
                <>
                  <Volume2 className="h-3.5 w-3.5 text-[#F5D08A]" />
                  <span>Mở kèm nhạc nền</span>
                </>
              ) : (
                <>
                  <VolumeX className="h-3.5 w-3.5 text-[#F8F5F0]/50" />
                  <span>Không phát nhạc</span>
                </>
              )}
            </button>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Expanding Golden Shockwave Ring when triggered */}
      {opening && !reducedMotion && (
        <motion.div
          initial={{ scale: 0.3, opacity: 0.9 }}
          animate={{ scale: 4.5, opacity: 0 }}
          transition={{ duration: 0.9, ease: 'easeOut' }}
          className="pointer-events-none relative z-20 h-44 w-44 rounded-full border-2 border-[#F5D08A]"
        />
      )}
    </div>
  );
};
