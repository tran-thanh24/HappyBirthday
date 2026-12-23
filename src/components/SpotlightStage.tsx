import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import confetti from 'canvas-confetti';
import {
  ChevronLeft,
  ChevronRight,
  Heart,
  Sparkles,
  CalendarHeart,
} from 'lucide-react';
import { eventConfig } from '../config/event.config';
import { soundEngine } from '../utils/audio';

const CHEER_STORAGE_KEY = 'four_of_us_cheers_v2';

function loadCheers(): Record<string, number> {
  try {
    const raw = localStorage.getItem(CHEER_STORAGE_KEY);
    if (raw) return JSON.parse(raw);
  } catch {
    // ignore storage errors
  }
  return Object.fromEntries(
    eventConfig.celebrants.map((c, idx) => [c.id, 14 + idx * 3])
  );
}

export const SpotlightStage: React.FC = () => {
  const celebrants = eventConfig.celebrants;
  const [activeIndex, setActiveIndex] = useState(0);
  const [direction, setDirection] = useState(1);
  const [cheers, setCheers] = useState<Record<string, number>>(loadCheers);
  const [cheeredIds, setCheeredIds] = useState<string[]>([]);

  const person = celebrants[activeIndex];
  const issueLabel = `0${activeIndex + 1} / 0${celebrants.length}`;

  const goTo = (nextIndex: number) => {
    const wrapped = (nextIndex + celebrants.length) % celebrants.length;
    setDirection(wrapped > activeIndex ? 1 : -1);
    setActiveIndex(wrapped);
  };

  const handleCheer = (e: React.MouseEvent<HTMLButtonElement>) => {
    soundEngine.playGlassClink();

    const rect = e.currentTarget.getBoundingClientRect();
    const x = (rect.left + rect.width / 2) / window.innerWidth;
    const y = (rect.top + rect.height / 2) / window.innerHeight;

    confetti({
      particleCount: 28,
      spread: 60,
      origin: { x, y },
      colors: [person.accentColor, '#FACC15', '#FF5E3A', '#FFF9F2'],
      scalar: 0.78,
      gravity: 0.85,
      ticks: 140,
    });

    const nextCheers = {
      ...cheers,
      [person.id]: (cheers[person.id] || 10) + 1,
    };
    setCheers(nextCheers);
    if (!cheeredIds.includes(person.id)) {
      setCheeredIds((prev) => [...prev, person.id]);
    }
    try {
      localStorage.setItem(CHEER_STORAGE_KEY, JSON.stringify(nextCheers));
    } catch {
      // ignore
    }
  };

  return (
    <section
      id="spotlight"
      className="paper-texture relative overflow-hidden py-16 sm:py-24 px-4 sm:px-8"
    >
      {/* Dynamic Ambient Spotlight Glow shifting with active celebrant */}
      <motion.div
        className="pointer-events-none absolute inset-0"
        animate={{
          background: `radial-gradient(circle at 50% 42%, ${person.accentColor}26 0%, rgba(250,204,21,0.08) 38%, transparent 70%)`,
        }}
        transition={{ duration: 0.65 }}
      />

      <div className="relative mx-auto max-w-5xl">
        {/* Heading */}
        <motion.div
          className="mx-auto max-w-xl text-center"
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.6 }}
        >
          <span className="inline-flex items-center gap-1.5 rounded-full bg-[#064E3B] px-3.5 py-1 text-[10px] font-semibold uppercase tracking-[0.26em] text-[#FACC15]">
            <Sparkles className="h-3 w-3" />
            Spotlight Stage · 4 Ngôi Sao
          </span>
          <h2 className="mt-3 font-editorial text-4xl font-semibold text-[#112A22] sm:text-5xl">
            Bốn Nhân Vật Chính
          </h2>
          <p className="mt-2 text-sm text-[#3F5D52]">
            Chọn hoặc vuốt để chiếu đèn sân khấu tới từng nhân vật và gửi lời
            chúc mừng riêng.
          </p>
        </motion.div>

        {/* Main Interactive Spotlight Card */}
        <div className="relative mt-10">
          <div
            className="relative overflow-hidden rounded-3xl border-2 bg-white shadow-[0_24px_70px_rgba(6,78,59,0.12)] transition-colors duration-500"
            style={{ borderColor: `${person.accentColor}45` }}
          >
            {/* Dynamic Top Color Bar */}
            <motion.div
              className="h-2 w-full"
              animate={{
                background: `linear-gradient(90deg, ${person.accentColor}, #FACC15, #FF5E3A)`,
              }}
              transition={{ duration: 0.5 }}
            />

            <AnimatePresence mode="wait" custom={direction}>
              <motion.div
                key={person.id}
                custom={direction}
                initial={{ opacity: 0, x: direction > 0 ? 36 : -36 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: direction > 0 ? -36 : 36 }}
                transition={{ duration: 0.42, ease: [0.22, 1, 0.36, 1] }}
                drag="x"
                dragConstraints={{ left: 0, right: 0 }}
                dragElastic={0.22}
                onDragEnd={(_, info) => {
                  if (info.offset.x < -55) goTo(activeIndex + 1);
                  if (info.offset.x > 55) goTo(activeIndex - 1);
                }}
                className="grid grid-cols-1 items-center lg:grid-cols-12"
              >
                {/* Left: Illuminated Portrait Stage */}
                <div className="relative p-5 pb-2 sm:p-8 lg:col-span-5 lg:pr-4">
                  <div className="relative mx-auto aspect-[3/4] w-full max-w-[320px] overflow-hidden rounded-2xl shadow-xl lg:max-w-none">
                    {/* Spotlight color halo ring */}
                    <div
                      className="pointer-events-none absolute -inset-1 rounded-2xl opacity-75"
                      style={{
                        boxShadow: `inset 0 0 0 3px ${person.accentColor}`,
                      }}
                    />
                    <img
                      src={person.portraitUrl}
                      alt={`Chân dung ${person.name}`}
                      decoding="async"
                      className="block h-full w-full object-cover object-top"
                    />
                    {/* Subtle bottom vignette for crisp badge readability */}
                    <div className="pointer-events-none absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-black/60 to-transparent" />

                    {/* Top-left issue number */}
                    <span className="absolute left-3 top-3 rounded-full bg-[#053B2E]/85 px-3 py-1 text-[10px] font-semibold tracking-[0.2em] text-[#FACC15] backdrop-blur-sm">
                      {issueLabel}
                    </span>

                    {/* Bottom birth date pill */}
                    <span
                      className="absolute bottom-3 left-3 inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-xs font-semibold text-white shadow-md"
                      style={{ backgroundColor: person.accentColor }}
                    >
                      <CalendarHeart className="h-3.5 w-3.5" />
                      Sinh nhật · {person.birthDate}
                    </span>
                  </div>
                </div>

                {/* Right: Editorial Story, Wish & Live Cheer */}
                <div className="flex flex-col justify-between p-6 pt-4 sm:p-8 lg:col-span-7 lg:py-10 lg:pr-10">
                  <div>
                    <div className="flex flex-wrap items-center gap-2">
                      <span
                        className="rounded-full px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.14em]"
                        style={{
                          backgroundColor: person.accentSoft,
                          color: person.accentColor,
                        }}
                      >
                        {person.department}
                      </span>
                      <span className="text-xs font-medium text-[#5A746A]">
                        · {person.role}
                      </span>
                    </div>

                    <h3 className="mt-3 font-editorial text-4xl font-semibold leading-[1.15] text-[#112A22] sm:text-5xl">
                      {person.name}
                    </h3>

                    <p className="mt-3.5 text-sm leading-relaxed text-[#38534A] sm:text-base">
                      {person.shortIntro}
                    </p>

                    {/* Highlighted Personal Wish Card */}
                    <blockquote
                      className="mt-5 rounded-2xl border-l-4 p-4 sm:p-5"
                      style={{
                        borderColor: person.accentColor,
                        backgroundColor: person.accentSoft,
                      }}
                    >
                      <p
                        className="text-[10px] font-bold uppercase tracking-[0.2em]"
                        style={{ color: person.accentColor }}
                      >
                        Lời chúc tuổi mới
                      </p>
                      <p className="mt-1.5 font-editorial text-xl italic leading-relaxed text-[#112A22]">
                        “{person.personalWish}”
                      </p>
                    </blockquote>

                    <p className="mt-4 font-editorial text-base italic text-[#5A746A]">
                      — “{person.quote}”
                    </p>
                  </div>

                  {/* Interactive Per-Person Cheer + Next/Prev */}
                  <div className="mt-7 flex flex-wrap items-center justify-between gap-3 border-t border-[#064E3B]/10 pt-5">
                    <button
                      type="button"
                      onClick={handleCheer}
                      className="group inline-flex min-h-[46px] items-center gap-2 rounded-full px-5 py-2.5 text-xs font-semibold uppercase tracking-[0.14em] text-white shadow-md transition-transform active:scale-95"
                      style={{
                        background: `linear-gradient(135deg, ${person.accentColor}, #FF5E3A)`,
                      }}
                    >
                      <Heart
                        className={`h-4 w-4 transition-transform group-hover:scale-110 ${
                          cheeredIds.includes(person.id) ? 'fill-white' : ''
                        }`}
                      />
                      <span>
                        Chúc mừng {person.name.split(' ').slice(-2).join(' ')} (
                        {cheers[person.id] || 0})
                      </span>
                    </button>

                    <div className="flex items-center gap-2">
                      <button
                        type="button"
                        onClick={() => goTo(activeIndex - 1)}
                        aria-label="Nhân vật trước"
                        className="flex h-11 w-11 items-center justify-center rounded-full border border-[#064E3B]/20 bg-[#FFF9F2] text-[#064E3B] transition-colors hover:bg-[#064E3B] hover:text-[#FACC15]"
                      >
                        <ChevronLeft className="h-5 w-5" />
                      </button>
                      <button
                        type="button"
                        onClick={() => goTo(activeIndex + 1)}
                        aria-label="Nhân vật tiếp theo"
                        className="flex h-11 w-11 items-center justify-center rounded-full border border-[#064E3B]/20 bg-[#FFF9F2] text-[#064E3B] transition-colors hover:bg-[#064E3B] hover:text-[#FACC15]"
                      >
                        <ChevronRight className="h-5 w-5" />
                      </button>
                    </div>
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Bottom 4-Star Interactive Dock */}
          <div className="mt-6 grid grid-cols-2 gap-2.5 sm:grid-cols-4 sm:gap-3.5">
            {celebrants.map((c, idx) => {
              const isActive = idx === activeIndex;
              const shortName = c.name.split(' ').slice(-2).join(' ');
              return (
                <button
                  key={c.id}
                  type="button"
                  onClick={() => goTo(idx)}
                  className={`flex items-center gap-3 rounded-2xl border-2 p-2.5 text-left transition-all sm:p-3 ${
                    isActive
                      ? 'bg-white shadow-lg'
                      : 'border-transparent bg-white/70 opacity-75 hover:opacity-100'
                  }`}
                  style={{
                    borderColor: isActive ? c.accentColor : 'transparent',
                  }}
                >
                  <img
                    src={c.portraitUrl}
                    alt={c.name}
                    className="h-11 w-11 shrink-0 rounded-xl object-cover object-top ring-2"
                    style={{
                      ['--tw-ring-color' as string]: isActive
                        ? c.accentColor
                        : 'transparent',
                    }}
                  />
                  <div className="min-w-0">
                    <p className="truncate text-xs font-semibold text-[#112A22] sm:text-sm">
                      {shortName}
                    </p>
                    <p
                      className="truncate text-[10px] font-medium"
                      style={{ color: c.accentColor }}
                    >
                      {c.birthDate}
                    </p>
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};
