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
      particleCount: 40,
      spread: 75,
      origin: {
        x: (rect.left + rect.width / 2) / window.innerWidth,
        y: (rect.top + rect.height / 2) / window.innerHeight,
      },
      colors: ['#F5D08A', '#FF2E63', '#FFF7DF', '#C084FC'],
      scalar: 0.85,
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
      className="obsidian-stage relative flex min-h-[100dvh] flex-col justify-between overflow-hidden px-4 py-6 text-[#F8F5F0] sm:px-10 sm:py-9"
    >
      {/* Architectural Hairline Framing */}
      <div className="pointer-events-none absolute inset-4 hidden border border-[#F5D08A]/10 sm:block sm:inset-7" />

      {/* Dramatic Diagonal Light Beam */}
      <div
        className="pointer-events-none absolute -top-32 left-1/2 h-[520px] w-[720px] -translate-x-1/2 opacity-40 blur-3xl"
        style={{
          background:
            'conic-gradient(from 180deg at 50% 0%, transparent 120deg, rgba(245,208,138,0.22) 170deg, rgba(255,46,99,0.28) 200deg, transparent 245deg)',
        }}
      />

      {/* Toast Pulse Ring */}
      <AnimatePresence>
        {pulseKey > 0 && (
          <motion.div
            key={pulseKey}
            initial={{ opacity: 0.55, scale: 0.7 }}
            animate={{ opacity: 0, scale: 1.6 }}
            transition={{ duration: 0.95, ease: 'easeOut' }}
            className="pointer-events-none absolute left-1/2 top-1/2 h-96 w-96 -translate-x-1/2 -translate-y-1/2 rounded-full border border-[#F5D08A]/45"
          />
        )}
      </AnimatePresence>

      {/* Top Premiere Navigation */}
      <header className="relative z-10 mx-auto flex w-full max-w-6xl items-center justify-between border-b border-white/10 pb-4 sm:pb-5">
        <div className="flex items-center gap-3">
          <span className="text-liquid-gold font-editorial text-xl font-semibold tracking-[0.2em]">
            IV
          </span>
          <span className="h-3.5 w-px bg-[#F5D08A]/30" />
          <span className="text-[10px] font-medium uppercase tracking-[0.3em] text-[#F8F5F0]/80 sm:text-[11px]">
            {eventConfig.eventName}
          </span>
        </div>

        <nav className="hidden items-center gap-8 text-[11px] uppercase tracking-[0.24em] text-[#F8F5F0]/70 sm:flex">
          <a href="#bloom" className="transition-colors hover:text-[#F5D08A]">
            Khai Hoa · 4 Nhân Vật
          </a>
          <a href="#ticket" className="transition-colors hover:text-[#F5D08A]">
            Vé Mời VIP
          </a>
        </nav>

        <span className="rounded-full border border-[#F5D08A]/35 bg-[#F5D08A]/10 px-3 py-1 text-[10px] font-medium tracking-[0.22em] text-[#F5D08A] sm:text-[11px]">
          15 · 01 · 2027
        </span>
      </header>

      {/* Magazine Cover Centerpiece */}
      <div className="relative z-10 mx-auto my-auto flex max-w-4xl flex-col items-center py-8 text-center sm:py-12">
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          animate={ready ? { opacity: 1, y: 0 } : { opacity: 0, y: 14 }}
          transition={{ duration: 0.75, delay: 0.1 }}
          className="inline-flex items-center gap-2 rounded-full border border-[#FF2E63]/45 bg-[#FF2E63]/12 px-4 py-1.5 backdrop-blur-sm"
        >
          <Sparkles className="h-3.5 w-3.5 text-[#FF2E63]" />
          <span className="text-[10px] font-semibold uppercase tracking-[0.3em] text-[#F5D08A] sm:text-[11px]">
            Birthday Gala Edition · 01.2027
          </span>
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 24 }}
          animate={ready ? { opacity: 1, y: 0 } : { opacity: 0, y: 24 }}
          transition={{ duration: 0.9, delay: 0.22, ease: [0.22, 1, 0.36, 1] }}
          className="mt-5 font-editorial text-[54px] font-normal leading-[1.02] tracking-[0.06em] text-[#F8F5F0] sm:mt-6 sm:text-8xl md:text-[6.5rem]"
        >
          {eventConfig.eventName}
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 16 }}
          animate={ready ? { opacity: 1, y: 0 } : { opacity: 0, y: 16 }}
          transition={{ duration: 0.85, delay: 0.4 }}
          className="text-liquid-gold mt-3 py-1 font-editorial text-[20px] font-medium leading-[1.25] tracking-[0.16em] uppercase sm:text-3xl"
        >
          {eventConfig.tagline}
        </motion.p>

        <motion.p
          initial={{ opacity: 0, y: 14 }}
          animate={ready ? { opacity: 1, y: 0 } : { opacity: 0, y: 14 }}
          transition={{ duration: 0.85, delay: 0.56 }}
          className="mt-4 max-w-md px-2 font-editorial text-lg italic leading-relaxed text-[#F8F5F0]/75 sm:max-w-lg sm:text-2xl"
        >
          “{eventConfig.heroQuote}”
        </motion.p>

        {/* 4 Illuminated Medallion Avatars */}
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          animate={ready ? { opacity: 1, y: 0 } : { opacity: 0, y: 14 }}
          transition={{ duration: 0.8, delay: 0.7 }}
          className="mt-7 flex flex-col items-center gap-3"
        >
          <div className="flex -space-x-2.5">
            {eventConfig.celebrants.map((c) => (
              <a
                key={c.id}
                href="#bloom"
                title={c.name}
                className="relative h-12 w-12 overflow-hidden rounded-full border-2 border-[#07070A] ring-2 transition-transform duration-300 hover:z-10 hover:scale-110 sm:h-14 sm:w-14"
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
          <div className="flex max-w-xs flex-wrap items-center justify-center gap-x-2.5 gap-y-1 text-[10px] font-medium uppercase tracking-[0.2em] text-[#F5D08A]/80 sm:max-w-none sm:text-[11px]">
            {eventConfig.celebrants.map((c, i) => (
              <React.Fragment key={c.id}>
                <span className="whitespace-nowrap">
                  {c.name.split(' ').slice(-2).join(' ')}
                </span>
                {i < eventConfig.celebrants.length - 1 && (
                  <span className="text-[#FF2E63]">✦</span>
                )}
              </React.Fragment>
            ))}
          </div>
        </motion.div>

        {/* High-Contrast Liquid Gold & Ruby CTAs */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={ready ? { opacity: 1, y: 0 } : { opacity: 0, y: 16 }}
          transition={{ duration: 0.8, delay: 0.86 }}
          className="mt-8 flex w-full max-w-[290px] flex-col items-stretch gap-3 sm:mt-10 sm:w-auto sm:max-w-none sm:flex-row sm:items-center"
        >
          <button
            type="button"
            onClick={handleToast}
            className="group inline-flex min-h-[48px] items-center justify-center gap-2.5 rounded-full bg-gradient-to-r from-[#F5D08A] via-[#FDE68A] to-[#D49B42] px-7 py-3.5 text-xs font-bold uppercase tracking-[0.2em] text-[#07070A] shadow-[0_0_32px_rgba(245,208,138,0.35)] transition-transform duration-200 hover:scale-[1.03] active:scale-[0.97]"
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
            className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-full border border-[#FF2E63]/65 bg-[#FF2E63]/15 px-7 py-3.5 text-xs font-semibold uppercase tracking-[0.2em] text-[#F8F5F0] backdrop-blur-sm transition-colors hover:bg-[#FF2E63] hover:text-white"
          >
            Khai hoa 4 nhân vật
          </a>
        </motion.div>
      </div>

      {/* Bottom Editorial Strip */}
      <div className="relative z-10 mx-auto flex w-full max-w-6xl items-center justify-between border-t border-white/10 pt-4 text-[10px] font-medium tracking-[0.22em] text-[#F8F5F0]/60 uppercase sm:pt-5 sm:text-[11px]">
        <span className="hidden sm:inline">{eventConfig.invitation.dateDisplay}</span>
        <a
          href="#bloom"
          className="mx-auto inline-flex items-center gap-2 text-[#F5D08A] transition-colors hover:text-white sm:mx-0"
        >
          <span>Khai hoa sinh nhật</span>
          <ArrowDown className="h-3.5 w-3.5 text-[#FF2E63]" />
        </a>
        <span className="hidden sm:inline">{eventConfig.invitation.timeDisplay}</span>
      </div>
    </section>
  );
};
