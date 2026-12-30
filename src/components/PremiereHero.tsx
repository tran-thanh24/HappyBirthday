import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import confetti from 'canvas-confetti';
import { Wine, ArrowDown, Check, Sparkles, Palette } from 'lucide-react';
import { eventConfig } from '../config/event.config';
import { soundEngine } from '../utils/audio';

export type ThemeId = 'mint-rose' | 'coastal-sky' | 'lavender-gold';

const THEMES: { id: ThemeId; label: string; dot1: string; dot2: string }[] = [
  { id: 'mint-rose', label: 'Hồng Mint', dot1: '#EC4899', dot2: '#10B981' },
  { id: 'coastal-sky', label: 'Biển Xanh', dot1: '#0284C7', dot2: '#F97316' },
  { id: 'lavender-gold', label: 'Oải Hương', dot1: '#7C3AED', dot2: '#EAB308' },
];

interface PremiereHeroProps {
  ready: boolean;
  theme: ThemeId;
  onChangeTheme: (next: ThemeId) => void;
}

export const PremiereHero: React.FC<PremiereHeroProps> = ({
  ready,
  theme,
  onChangeTheme,
}) => {
  const [toasted, setToasted] = useState(false);
  const [pulseKey, setPulseKey] = useState(0);

  const handleToast = (e: React.MouseEvent<HTMLButtonElement>) => {
    soundEngine.playGlassClink();
    setPulseKey((k) => k + 1);
    setToasted(true);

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
      <header className="relative z-10 mx-auto flex w-full max-w-6xl flex-wrap items-center justify-between gap-3 border-b border-[#13302A]/10 pb-4 sm:pb-5">
        <div className="flex items-center gap-2.5 sm:gap-3">
          <span className="btn-theme-gradient flex h-8 w-8 items-center justify-center rounded-full font-editorial text-sm font-bold text-white shadow-sm">
            {eventConfig.envelope.sealText}
          </span>
          <span className="text-[11px] font-bold uppercase tracking-[0.26em] text-[#13302A]">
            {eventConfig.eventName}
          </span>
        </div>

        {/* Interactive 3-Style Theme Switcher */}
        <div
          className="inline-flex items-center gap-1 rounded-full border border-black/10 bg-white/85 p-1 shadow-xs backdrop-blur-md"
          role="group"
          aria-label="Chọn phong cách màu sắc"
        >
          <Palette className="ml-2 mr-1 hidden h-3.5 w-3.5 text-[#5B756D] sm:block" />
          {THEMES.map((t) => {
            const active = theme === t.id;
            return (
              <button
                key={t.id}
                type="button"
                onClick={() => onChangeTheme(t.id)}
                className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-[10px] font-semibold transition-all sm:px-3 sm:text-[11px] ${
                  active
                    ? 'bg-[#13302A] text-white shadow-xs'
                    : 'text-[#35524B] hover:bg-black/5'
                }`}
              >
                <span
                  className="h-2.5 w-2.5 rounded-full"
                  style={{
                    background: `linear-gradient(135deg, ${t.dot1}, ${t.dot2})`,
                  }}
                />
                <span>{t.label}</span>
              </button>
            );
          })}
        </div>

        <span className="hidden rounded-full border border-black/10 bg-white/80 px-3 py-1 text-[10px] font-bold tracking-[0.2em] text-[#13302A] md:inline-block sm:text-[11px]">
          08 · 01 · 2027
        </span>
      </header>

      {/* Airy Editorial Centerpiece */}
      <div className="relative z-10 mx-auto my-auto flex max-w-3xl flex-col items-center py-6 text-center sm:py-10">
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          animate={ready ? { opacity: 1, y: 0 } : { opacity: 0, y: 14 }}
          transition={{ duration: 0.7, delay: 0.1 }}
          className="inline-flex items-center gap-2 rounded-full border border-[#F472B6]/40 bg-white/85 px-4 py-1.5 shadow-xs backdrop-blur-sm"
        >
          <Sparkles className="h-3.5 w-3.5 text-[#EC4899]" />
          <span className="text-[10px] font-bold uppercase tracking-[0.28em] text-[#047857] sm:text-[11px]">
            Birthday Party Edition · Tháng 1
          </span>
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 22 }}
          animate={ready ? { opacity: 1, y: 0 } : { opacity: 0, y: 22 }}
          transition={{ duration: 0.85, delay: 0.22, ease: [0.22, 1, 0.36, 1] }}
          className="mt-4 font-editorial text-[48px] font-bold leading-[1.06] tracking-[0.04em] text-[#13302A] sm:mt-5 sm:text-7xl md:text-[5.5rem]"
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
                className="relative flex h-12 w-12 items-center justify-center overflow-hidden rounded-full border-2 border-white shadow-md ring-2 transition-transform duration-300 hover:z-10 hover:scale-110 sm:h-14 sm:w-14"
                style={{
                  ['--tw-ring-color' as string]: c.accentColor,
                  backgroundColor: c.accentSoft,
                }}
              >
                {c.portraitUrl ? (
                  <img
                    src={c.portraitUrl}
                    alt={c.name}
                    className="h-full w-full object-cover object-top"
                  />
                ) : (
                  <span
                    className="font-editorial text-lg font-bold tracking-wider"
                    style={{ color: c.accentColor }}
                  >
                    {c.monogram}
                  </span>
                )}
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
            className="btn-theme-gradient group inline-flex min-h-[48px] items-center justify-center gap-2.5 rounded-full px-7 py-3.5 text-xs font-bold uppercase tracking-[0.18em] text-white shadow-[0_12px_28px_rgba(236,72,153,0.28)] transition-transform duration-200 hover:scale-[1.03] active:scale-[0.97]"
          >
            {toasted ? (
              <>
                <Check className="h-4 w-4 shrink-0" />
                <span>Đã nâng ly · Cheers!</span>
              </>
            ) : (
              <>
                <Wine className="h-4 w-4 shrink-0 transition-transform group-hover:-rotate-12" />
                <span>Nâng ly chúc mừng</span>
              </>
            )}
          </button>

          <a
            href="#bloom"
            className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-full border-2 border-[#13302A]/20 bg-white/90 px-7 py-3.5 text-xs font-bold uppercase tracking-[0.18em] text-[#13302A] shadow-xs transition-colors hover:bg-[#13302A] hover:text-white"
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
