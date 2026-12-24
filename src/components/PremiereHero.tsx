import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import confetti from 'canvas-confetti';
import { Wine, ArrowDown, Check, Sparkles } from 'lucide-react';
import { eventConfig } from '../config/event.config';
import { soundEngine } from '../utils/audio';

interface PremiereHeroProps {
  ready: boolean;
}

const TOAST_KEY = 'four_of_us_toast_count_v1';

function getStoredToasts(): number {
  try {
    const raw = localStorage.getItem(TOAST_KEY);
    return raw ? Math.max(12, Number(raw) || 12) : 12;
  } catch {
    return 12;
  }
}

export const PremiereHero: React.FC<PremiereHeroProps> = ({ ready }) => {
  const [toasted, setToasted] = useState(false);
  const [toastCount, setToastCount] = useState<number>(getStoredToasts);
  const [pulseKey, setPulseKey] = useState(0);

  const handleToast = (e: React.MouseEvent<HTMLButtonElement>) => {
    soundEngine.playGlassClink();
    setPulseKey((k) => k + 1);

    const rect = e.currentTarget.getBoundingClientRect();
    confetti({
      particleCount: 42,
      spread: 75,
      origin: {
        x: (rect.left + rect.width / 2) / window.innerWidth,
        y: (rect.top + rect.height / 2) / window.innerHeight,
      },
      colors: ['#F472B6', '#34D399', '#FBBF24', '#EC4899', '#6EE7B7'],
      scalar: 0.88,
    });

    if (!toasted) {
      setToasted(true);
      const next = toastCount + 1;
      setToastCount(next);
      try {
        localStorage.setItem(TOAST_KEY, String(next));
      } catch {
        // ignore
      }
    }
  };

  return (
    <section
      id="hero"
      className="obsidian-stage relative flex min-h-[100dvh] flex-col justify-between overflow-hidden px-4 py-6 text-[#13302A] sm:px-10 sm:py-9"
    >
      {/* Subtle Pastel Framing */}
      <div className="pointer-events-none absolute inset-4 hidden rounded-3xl border border-[#EC4899]/15 sm:block sm:inset-7" />

      {/* Toast Pulse Ring */}
      <AnimatePresence>
        {pulseKey > 0 && (
          <motion.div
            key={pulseKey}
            initial={{ opacity: 0.6, scale: 0.7 }}
            animate={{ opacity: 0, scale: 1.6 }}
            transition={{ duration: 0.95, ease: 'easeOut' }}
            className="pointer-events-none absolute left-1/2 top-1/2 h-96 w-96 -translate-x-1/2 -translate-y-1/2 rounded-full border-2 border-[#EC4899]/40"
          />
        )}
      </AnimatePresence>

      {/* Top Bright Navigation */}
      <header className="relative z-10 mx-auto flex w-full max-w-6xl items-center justify-between border-b border-[#13302A]/10 pb-4 sm:pb-5">
        <div className="flex items-center gap-2.5 sm:gap-3">
          <span className="flex h-8 w-8 items-center justify-center rounded-full bg-gradient-to-br from-[#EC4899] to-[#10B981] font-editorial text-sm font-bold text-white shadow-sm">
            IV
          </span>
          <span className="text-[11px] font-bold uppercase tracking-[0.26em] text-[#13302A]">
            {eventConfig.eventName}
          </span>
        </div>

        <nav className="hidden items-center gap-8 text-[11px] font-semibold uppercase tracking-[0.22em] text-[#35524B] sm:flex">
          <a href="#bloom" className="transition-colors hover:text-[#EC4899]">
            Khai Hoa · 4 Nhân Vật
          </a>
          <a href="#ticket" className="transition-colors hover:text-[#059669]">
            Vé Mời VIP
          </a>
        </nav>

        <span className="rounded-full border border-[#10B981]/35 bg-[#ECFDF5] px-3 py-1 text-[10px] font-bold tracking-[0.2em] text-[#047857] sm:text-[11px]">
          15 · 01 · 2027
        </span>
      </header>

      {/* Airy Editorial Centerpiece */}
      <div className="relative z-10 mx-auto my-auto flex max-w-4xl flex-col items-center py-8 text-center sm:py-12">
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          animate={ready ? { opacity: 1, y: 0 } : { opacity: 0, y: 14 }}
          transition={{ duration: 0.7, delay: 0.1 }}
          className="inline-flex items-center gap-2 rounded-full border border-[#F472B6]/40 bg-white/85 px-4 py-1.5 shadow-xs backdrop-blur-sm"
        >
          <Sparkles className="h-3.5 w-3.5 text-[#EC4899]" />
          <span className="text-[10px] font-bold uppercase tracking-[0.28em] text-[#047857] sm:text-[11px]">
            Birthday Party Edition · Tháng 01
          </span>
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 22 }}
          animate={ready ? { opacity: 1, y: 0 } : { opacity: 0, y: 22 }}
          transition={{ duration: 0.85, delay: 0.22, ease: [0.22, 1, 0.36, 1] }}
          className="mt-5 font-editorial text-[54px] font-bold leading-[1.04] tracking-[0.04em] text-[#13302A] sm:mt-6 sm:text-8xl md:text-[6.25rem]"
        >
          {eventConfig.eventName}
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 16 }}
          animate={ready ? { opacity: 1, y: 0 } : { opacity: 0, y: 16 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="text-liquid-gold mt-2.5 py-1 font-editorial text-[21px] font-bold leading-[1.25] tracking-[0.14em] uppercase sm:text-3xl"
        >
          {eventConfig.tagline}
        </motion.p>

        <motion.p
          initial={{ opacity: 0, y: 14 }}
          animate={ready ? { opacity: 1, y: 0 } : { opacity: 0, y: 14 }}
          transition={{ duration: 0.8, delay: 0.56 }}
          className="mt-4 max-w-md px-2 font-editorial text-lg italic leading-relaxed text-[#3D5B53] sm:max-w-lg sm:text-2xl"
        >
          “{eventConfig.heroQuote}”
        </motion.p>

        {/* 4 Crisp Avatar Medallions */}
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          animate={ready ? { opacity: 1, y: 0 } : { opacity: 0, y: 14 }}
          transition={{ duration: 0.75, delay: 0.7 }}
          className="mt-7 flex flex-col items-center gap-3"
        >
          <div className="flex -space-x-2.5">
            {eventConfig.celebrants.map((c) => (
              <a
                key={c.id}
                href="#bloom"
                title={c.name}
                className="relative h-12 w-12 overflow-hidden rounded-full border-2 border-white shadow-md ring-2 transition-transform duration-300 hover:z-10 hover:scale-110 sm:h-14 sm:w-14"
                style={{ ['--tw-ring-color' as string]: c.accentColor }}
              >
                <img
                  src={c.portraitUrl}
                  alt={c.name}
                  className="h-full w-full object-cover object-top"
                />
              </a>
            ))}
          </div>
          <div className="flex max-w-xs flex-wrap items-center justify-center gap-x-2.5 gap-y-1 text-[11px] font-semibold uppercase tracking-[0.16em] text-[#047857] sm:max-w-none">
            {eventConfig.celebrants.map((c, i) => (
              <React.Fragment key={c.id}>
                <span className="whitespace-nowrap">
                  {c.name.split(' ').slice(-2).join(' ')}
                </span>
                {i < eventConfig.celebrants.length - 1 && (
                  <span className="text-[#EC4899]">✦</span>
                )}
              </React.Fragment>
            ))}
          </div>
        </motion.div>

        {/* Bright Rose & Mint CTAs */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={ready ? { opacity: 1, y: 0 } : { opacity: 0, y: 16 }}
          transition={{ duration: 0.8, delay: 0.86 }}
          className="mt-8 flex w-full max-w-[290px] flex-col items-stretch gap-3 sm:mt-10 sm:w-auto sm:max-w-none sm:flex-row sm:items-center"
        >
          <button
            type="button"
            onClick={handleToast}
            className="group inline-flex min-h-[48px] items-center justify-center gap-2.5 rounded-full bg-gradient-to-r from-[#EC4899] via-[#F472B6] to-[#10B981] px-7 py-3.5 text-xs font-bold uppercase tracking-[0.18em] text-white shadow-[0_12px_28px_rgba(236,72,153,0.32)] transition-transform duration-200 hover:scale-[1.03] active:scale-[0.97]"
          >
            {toasted ? (
              <>
                <Check className="h-4 w-4 shrink-0" />
                <span>Cheers! ({toastCount})</span>
              </>
            ) : (
              <>
                <Wine className="h-4 w-4 shrink-0 transition-transform group-hover:-rotate-12" />
                <span>Nâng ly chúc mừng ({toastCount})</span>
              </>
            )}
          </button>

          <a
            href="#bloom"
            className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-full border-2 border-[#10B981] bg-white/85 px-7 py-3.5 text-xs font-bold uppercase tracking-[0.18em] text-[#047857] shadow-xs transition-colors hover:bg-[#10B981] hover:text-white"
          >
            Khai hoa 4 nhân vật
          </a>
        </motion.div>
      </div>

      {/* Bottom Strip */}
      <div className="relative z-10 mx-auto flex w-full max-w-6xl items-center justify-between border-t border-[#13302A]/10 pt-4 text-[10px] font-semibold tracking-[0.2em] text-[#4A6860] uppercase sm:pt-5 sm:text-[11px]">
        <span className="hidden sm:inline">{eventConfig.invitation.dateDisplay}</span>
        <a
          href="#bloom"
          className="mx-auto inline-flex items-center gap-2 text-[#BE185D] transition-colors hover:text-[#047857] sm:mx-0"
        >
          <span>Khai hoa sinh nhật</span>
          <ArrowDown className="h-3.5 w-3.5 text-[#10B981]" />
        </a>
        <span className="hidden sm:inline">{eventConfig.invitation.timeDisplay}</span>
      </div>
    </section>
  );
};
