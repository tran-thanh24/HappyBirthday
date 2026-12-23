import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import confetti from 'canvas-confetti';
import { Wine, ArrowDown, Check, Sparkles } from 'lucide-react';
import { eventConfig } from '../config/event.config';
import { soundEngine } from '../utils/audio';

interface SoireeHeroProps {
  ready: boolean;
}

const TOAST_COUNT_KEY = 'four_of_us_toast_count_v1';

function getStoredToasts(): number {
  try {
    const raw = localStorage.getItem(TOAST_COUNT_KEY);
    return raw ? Math.max(12, Number(raw) || 12) : 12;
  } catch {
    return 12;
  }
}

export const SoireeHero: React.FC<SoireeHeroProps> = ({ ready }) => {
  const [toasted, setToasted] = useState(false);
  const [toastCount, setToastCount] = useState<number>(getStoredToasts);
  const [shimmerKey, setShimmerKey] = useState(0);

  const handleToast = (e: React.MouseEvent<HTMLButtonElement>) => {
    soundEngine.playGlassClink();
    setShimmerKey((k) => k + 1);

    const rect = e.currentTarget.getBoundingClientRect();
    confetti({
      particleCount: 42,
      spread: 75,
      origin: {
        x: (rect.left + rect.width / 2) / window.innerWidth,
        y: (rect.top + rect.height / 2) / window.innerHeight,
      },
      colors: ['#EC4899', '#F97316', '#FACC15', '#7C3AED', '#38BDF8'],
      scalar: 0.88,
    });

    if (!toasted) {
      setToasted(true);
      const next = toastCount + 1;
      setToastCount(next);
      try {
        localStorage.setItem(TOAST_COUNT_KEY, String(next));
      } catch {
        // ignore
      }
    }
  };

  return (
    <section
      id="hero"
      className="velvet-backdrop relative flex min-h-[100dvh] flex-col justify-between overflow-hidden px-4 py-6 text-white sm:px-10 sm:py-10"
    >
      {/* Glowing Party Ambient Orbs */}
      <div className="pointer-events-none absolute -left-24 -top-24 h-80 w-80 rounded-full bg-[#FACC15]/30 blur-3xl sm:h-[420px] sm:w-[420px]" />
      <div className="pointer-events-none absolute -bottom-24 -right-24 h-80 w-80 rounded-full bg-[#EC4899]/35 blur-3xl sm:h-[420px] sm:w-[420px]" />

      {/* Toast shimmer pulse */}
      <AnimatePresence>
        {shimmerKey > 0 && (
          <motion.div
            key={shimmerKey}
            initial={{ opacity: 0.55, scale: 0.85 }}
            animate={{ opacity: 0, scale: 1.45 }}
            transition={{ duration: 1, ease: 'easeOut' }}
            className="pointer-events-none absolute left-1/2 top-1/2 h-[420px] w-[420px] -translate-x-1/2 -translate-y-1/2 rounded-full"
            style={{
              background:
                'radial-gradient(circle, rgba(254,240,138,0.5) 0%, rgba(236,72,153,0.22) 48%, transparent 72%)',
            }}
          />
        )}
      </AnimatePresence>

      {/* Top Bar */}
      <header className="relative z-10 mx-auto flex w-full max-w-6xl items-center justify-between border-b border-white/20 pb-4 sm:pb-5">
        <div className="flex items-center gap-2.5 sm:gap-3">
          <span className="flex h-8 w-8 items-center justify-center rounded-full bg-gradient-to-br from-[#FACC15] to-[#F97316] font-editorial text-sm font-bold text-[#4C1D95] shadow-md">
            IV
          </span>
          <span className="text-[11px] font-bold uppercase tracking-[0.24em] text-white">
            {eventConfig.companyLogoText}
          </span>
        </div>

        <nav className="hidden items-center gap-8 text-[11px] font-semibold uppercase tracking-[0.22em] text-white/85 sm:flex">
          <a href="#spotlight" className="transition-colors hover:text-[#FEF08A]">
            Bó Hoa 4 Nhân Vật
          </a>
          <a href="#invite" className="transition-colors hover:text-[#FEF08A]">
            Lời Mời
          </a>
        </nav>

        <span className="rounded-full border border-[#FEF08A]/50 bg-white/15 px-3 py-1 text-[10px] font-bold tracking-[0.18em] text-[#FEF08A] backdrop-blur-sm sm:text-[11px]">
          15 · 01 · 2027
        </span>
      </header>

      {/* Bold Party Centerpiece */}
      <div className="relative z-10 mx-auto my-auto flex max-w-4xl flex-col items-center py-8 text-center sm:py-12">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={ready ? { opacity: 1, y: 0 } : { opacity: 0, y: 16 }}
          transition={{ duration: 0.7, delay: 0.1 }}
          className="inline-flex items-center gap-2 rounded-full border border-[#FEF08A]/50 bg-white/15 px-4 py-1.5 backdrop-blur-sm"
        >
          <Sparkles className="h-3.5 w-3.5 text-[#FEF08A]" />
          <span className="text-[10px] font-bold uppercase tracking-[0.28em] text-[#FEF08A] sm:text-[11px]">
            Birthday Party Night · Tháng 01
          </span>
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 22 }}
          animate={ready ? { opacity: 1, y: 0 } : { opacity: 0, y: 22 }}
          transition={{ duration: 0.85, delay: 0.22, ease: [0.22, 1, 0.36, 1] }}
          className="mt-5 font-editorial text-[52px] font-bold leading-[1.05] tracking-[0.04em] text-white drop-shadow-[0_6px_24px_rgba(76,29,149,0.45)] sm:mt-6 sm:text-7xl md:text-8xl"
        >
          {eventConfig.eventName}
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 18 }}
          animate={ready ? { opacity: 1, y: 0 } : { opacity: 0, y: 18 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="text-gold-gradient mt-2.5 py-1 font-editorial text-[20px] font-bold leading-[1.25] tracking-[0.1em] uppercase sm:mt-3 sm:text-3xl sm:tracking-[0.14em]"
        >
          {eventConfig.tagline}
        </motion.p>

        <motion.p
          initial={{ opacity: 0, y: 16 }}
          animate={ready ? { opacity: 1, y: 0 } : { opacity: 0, y: 16 }}
          transition={{ duration: 0.8, delay: 0.56 }}
          className="mt-4 max-w-md px-2 text-sm font-medium leading-relaxed text-white/90 sm:mt-5 sm:max-w-lg sm:text-base"
        >
          “{eventConfig.heroQuote}”
        </motion.p>

        {/* Mini 4-Avatar Preview Strip */}
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          animate={ready ? { opacity: 1, y: 0 } : { opacity: 0, y: 14 }}
          transition={{ duration: 0.75, delay: 0.7 }}
          className="mt-6 flex flex-col items-center gap-3"
        >
          <div className="flex -space-x-2.5">
            {eventConfig.celebrants.map((c) => (
              <a
                key={c.id}
                href="#spotlight"
                title={c.name}
                className="relative h-12 w-12 overflow-hidden rounded-full border-2 border-white shadow-lg transition-transform hover:z-10 hover:scale-110 sm:h-14 sm:w-14"
              >
                <img
                  src={c.portraitUrl}
                  alt={c.name}
                  className="h-full w-full object-cover object-top"
                />
              </a>
            ))}
          </div>
          <div className="flex max-w-xs flex-wrap items-center justify-center gap-x-2.5 gap-y-1 text-[11px] font-semibold uppercase tracking-[0.14em] text-[#FEF08A] sm:max-w-none">
            {eventConfig.celebrants.map((c, i) => (
              <React.Fragment key={c.id}>
                <span className="whitespace-nowrap">
                  {c.name.split(' ').slice(-2).join(' ')}
                </span>
                {i < eventConfig.celebrants.length - 1 && (
                  <span className="text-white/60">·</span>
                )}
              </React.Fragment>
            ))}
          </div>
        </motion.div>

        {/* Vibrant CTAs */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={ready ? { opacity: 1, y: 0 } : { opacity: 0, y: 16 }}
          transition={{ duration: 0.8, delay: 0.86 }}
          className="mt-8 flex w-full max-w-[290px] flex-col items-stretch gap-3 sm:mt-9 sm:w-auto sm:max-w-none sm:flex-row sm:items-center"
        >
          <button
            type="button"
            onClick={handleToast}
            className="group inline-flex min-h-[48px] items-center justify-center gap-2.5 rounded-full bg-gradient-to-r from-[#FACC15] via-[#FB923C] to-[#F43F5E] px-7 py-3.5 text-xs font-bold uppercase tracking-[0.18em] text-[#1E1028] shadow-[0_12px_30px_rgba(250,204,21,0.4)] transition-transform duration-200 hover:scale-[1.03] active:scale-[0.97]"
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
            href="#spotlight"
            className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-full border-2 border-white/55 bg-white/15 px-7 py-3.5 text-xs font-bold uppercase tracking-[0.18em] text-white backdrop-blur-sm transition-colors hover:bg-white hover:text-[#BE185D]"
          >
            Mở bó hoa 4 nhân vật
          </a>
        </motion.div>
      </div>

      {/* Bottom Strip */}
      <div className="relative z-10 mx-auto flex w-full max-w-6xl items-center justify-between border-t border-white/20 pt-4 text-[11px] font-semibold tracking-[0.18em] text-[#FEF08A] uppercase sm:pt-5">
        <span className="hidden sm:inline">{eventConfig.invitation.dateDisplay}</span>
        <a
          href="#spotlight"
          className="mx-auto inline-flex items-center gap-2 transition-colors hover:text-white sm:mx-0"
        >
          <span>Khám phá bó hoa sinh nhật</span>
          <ArrowDown className="h-3.5 w-3.5" />
        </a>
        <span className="hidden sm:inline">{eventConfig.invitation.timeDisplay}</span>
      </div>
    </section>
  );
};
