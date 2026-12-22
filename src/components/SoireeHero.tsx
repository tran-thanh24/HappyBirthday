import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Wine, ArrowDown, Check } from 'lucide-react';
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

  const handleToast = () => {
    soundEngine.playGlassClink();
    setShimmerKey((k) => k + 1);
    if (!toasted) {
      setToasted(true);
      const next = toastCount + 1;
      setToastCount(next);
      try {
        localStorage.setItem(TOAST_COUNT_KEY, String(next));
      } catch {
        // ignore storage error
      }
    }
  };

  return (
    <section
      id="hero"
      className="velvet-backdrop relative flex min-h-[100svh] flex-col justify-between overflow-hidden px-6 py-8 text-[#FAF6F0] sm:px-10 sm:py-10"
    >
      {/* Subtle atmospheric photography under dark editorial grade */}
      <div className="pointer-events-none absolute inset-0">
        <img
          src={eventConfig.heroImageUrl}
          alt=""
          className="h-full w-full object-cover object-center opacity-25 sepia-[.35] brightness-[0.65]"
          fetchPriority="high"
        />
        <div
          className="absolute inset-0"
          style={{
            background:
              'linear-gradient(180deg, rgba(33,6,14,0.88) 0%, rgba(49,10,22,0.72) 48%, rgba(28,5,12,0.96) 100%)',
          }}
        />
      </div>

      {/* Subtle gold shimmer pulse on champagne toast */}
      <AnimatePresence>
        {shimmerKey > 0 && (
          <motion.div
            key={shimmerKey}
            initial={{ opacity: 0.45, scale: 0.85 }}
            animate={{ opacity: 0, scale: 1.35 }}
            transition={{ duration: 1.1, ease: 'easeOut' }}
            className="pointer-events-none absolute left-1/2 top-1/2 h-[420px] w-[420px] -translate-x-1/2 -translate-y-1/2 rounded-full"
            style={{
              background:
                'radial-gradient(circle, rgba(232,207,166,0.38) 0%, transparent 68%)',
            }}
          />
        )}
      </AnimatePresence>

      {/* Architectural Top Bar */}
      <header className="relative z-10 mx-auto flex w-full max-w-6xl items-center justify-between border-b border-[#E8CFA6]/15 pb-5">
        <div className="flex items-center gap-3">
          <span className="font-editorial text-lg font-semibold tracking-[0.2em] text-[#E8CFA6]">
            IV
          </span>
          <span className="h-3.5 w-px bg-[#E8CFA6]/30" />
          <span className="text-[11px] uppercase tracking-[0.28em] text-[#FAF6F0]/80">
            {eventConfig.companyLogoText}
          </span>
        </div>

        <nav className="hidden items-center gap-8 text-[11px] uppercase tracking-[0.24em] text-[#FAF6F0]/75 sm:flex">
          <a href="#polaroids" className="transition-colors hover:text-[#E8CFA6]">
            Bốn Nhân Vật
          </a>
          <a href="#invite" className="transition-colors hover:text-[#E8CFA6]">
            Lời Mời
          </a>
        </nav>

        <span className="text-[11px] tracking-[0.22em] text-[#E8CFA6]">
          16 · 01 · 2027
        </span>
      </header>

      {/* Magazine Editorial Centerpiece */}
      <div className="relative z-10 mx-auto my-auto flex max-w-4xl flex-col items-center py-12 text-center">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={ready ? { opacity: 1, y: 0 } : { opacity: 0, y: 16 }}
          transition={{ duration: 0.8, delay: 0.1 }}
          className="inline-flex items-center gap-3.5"
        >
          <span className="h-px w-8 bg-[#D4B07A]/60" />
          <span className="text-[11px] font-medium uppercase tracking-[0.42em] text-[#E8CFA6]">
            Private Birthday Soirée
          </span>
          <span className="h-px w-8 bg-[#D4B07A]/60" />
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 22 }}
          animate={ready ? { opacity: 1, y: 0 } : { opacity: 0, y: 22 }}
          transition={{ duration: 0.9, delay: 0.25, ease: [0.22, 1, 0.36, 1] }}
          className="mt-6 font-editorial text-5xl font-normal leading-[1.1] tracking-[0.06em] text-[#FAF6F0] sm:text-7xl md:text-8xl"
        >
          {eventConfig.eventName}
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 18 }}
          animate={ready ? { opacity: 1, y: 0 } : { opacity: 0, y: 18 }}
          transition={{ duration: 0.85, delay: 0.45 }}
          className="text-gold-gradient mt-3 py-1 font-editorial text-xl font-medium leading-[1.25] tracking-[0.14em] uppercase sm:text-3xl"
        >
          {eventConfig.tagline}
        </motion.p>

        <motion.p
          initial={{ opacity: 0, y: 16 }}
          animate={ready ? { opacity: 1, y: 0 } : { opacity: 0, y: 16 }}
          transition={{ duration: 0.85, delay: 0.65 }}
          className="mt-6 max-w-lg font-editorial text-xl italic leading-relaxed text-[#FAF6F0]/85 sm:text-2xl"
        >
          “{eventConfig.heroQuote}”
        </motion.p>

        {/* Celebrants Name Line */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={ready ? { opacity: 1 } : { opacity: 0 }}
          transition={{ duration: 0.8, delay: 0.8 }}
          className="mt-7 flex flex-wrap items-center justify-center gap-x-3 gap-y-1 text-xs uppercase tracking-[0.22em] text-[#E8CFA6]/80"
        >
          {eventConfig.celebrants.map((c, i) => (
            <React.Fragment key={c.id}>
              <span>{c.name.split(' ').slice(-2).join(' ')}</span>
              {i < eventConfig.celebrants.length - 1 && (
                <span className="text-[#D4B07A]/45">·</span>
              )}
            </React.Fragment>
          ))}
        </motion.div>

        {/* Grown-up Interactive Ritual: Virtual Champagne Toast */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={ready ? { opacity: 1, y: 0 } : { opacity: 0, y: 16 }}
          transition={{ duration: 0.85, delay: 0.95 }}
          className="mt-10 flex flex-col items-center gap-3 sm:flex-row"
        >
          <button
            type="button"
            onClick={handleToast}
            className={`group inline-flex items-center gap-2.5 rounded-full border px-7 py-3.5 text-xs font-medium uppercase tracking-[0.2em] transition-all duration-300 active:scale-[0.97] ${
              toasted
                ? 'border-[#E8CFA6] bg-[#D4B07A] text-[#2A0712]'
                : 'border-[#E8CFA6]/70 bg-[#FAF6F0]/8 text-[#FAF6F0] backdrop-blur-md hover:border-[#E8CFA6] hover:bg-[#D4B07A] hover:text-[#2A0712]'
            }`}
          >
            {toasted ? (
              <>
                <Check className="h-4 w-4" />
                <span>Đã nâng ly · Cheers! ({toastCount})</span>
              </>
            ) : (
              <>
                <Wine className="h-4 w-4 text-[#E8CFA6] transition-transform group-hover:-rotate-12 group-hover:text-[#2A0712]" />
                <span>Nâng ly chúc mừng ({toastCount})</span>
              </>
            )}
          </button>

          <a
            href="#invite"
            className="inline-flex items-center gap-2 rounded-full border border-[#FAF6F0]/25 px-7 py-3.5 text-xs font-medium uppercase tracking-[0.2em] text-[#FAF6F0]/85 transition-colors hover:border-[#E8CFA6]/70 hover:text-[#E8CFA6]"
          >
            Xem lời mời
          </a>
        </motion.div>
      </div>

      {/* Minimal Footer Strip inside Hero */}
      <div className="relative z-10 mx-auto flex w-full max-w-6xl items-center justify-between border-t border-[#E8CFA6]/15 pt-5 text-[11px] tracking-[0.2em] text-[#E8CFA6]/70 uppercase">
        <span className="hidden sm:inline">{eventConfig.invitation.venueName}</span>
        <a
          href="#polaroids"
          className="mx-auto inline-flex items-center gap-2 transition-colors hover:text-[#FAF6F0] sm:mx-0"
        >
          <span>Khám phá 4 nhân vật</span>
          <ArrowDown className="h-3.5 w-3.5" />
        </a>
        <span className="hidden sm:inline">{eventConfig.invitation.timeDisplay}</span>
      </div>
    </section>
  );
};
