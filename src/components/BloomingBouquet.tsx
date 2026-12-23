import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import confetti from 'canvas-confetti';
import {
  Sparkles,
  Heart,
  CalendarHeart,
  RotateCcw,
  Flower2,
} from 'lucide-react';
import { eventConfig } from '../config/event.config';
import { soundEngine } from '../utils/audio';

const CHEER_KEY = 'four_of_us_bouquet_cheers_v1';

function loadCheers(): Record<string, number> {
  try {
    const raw = localStorage.getItem(CHEER_KEY);
    if (raw) return JSON.parse(raw);
  } catch {
    // ignore
  }
  return Object.fromEntries(
    eventConfig.celebrants.map((c, i) => [c.id, 15 + i * 3])
  );
}

const PETAL_ANGLES = [0, 45, 90, 135, 180, 225, 270, 315];

export const BloomingBouquet: React.FC = () => {
  const celebrants = eventConfig.celebrants;
  const [bloomed, setBloomed] = useState(false);
  const [activeIndex, setActiveIndex] = useState(0);
  const [cheers, setCheers] = useState<Record<string, number>>(loadCheers);
  const [cheeredIds, setCheeredIds] = useState<string[]>([]);

  const activePerson = celebrants[activeIndex];

  const handleBloom = () => {
    if (bloomed) return;
    setBloomed(true);
    setActiveIndex(0);
    soundEngine.playAllCandlesLit();

    const colors = ['#EC4899', '#F97316', '#FACC15', '#7C3AED', '#0EA5E9'];
    confetti({
      particleCount: 80,
      spread: 100,
      origin: { y: 0.55 },
      colors,
      scalar: 0.95,
      ticks: 210,
    });
    window.setTimeout(() => {
      confetti({
        particleCount: 45,
        angle: 60,
        spread: 55,
        origin: { x: 0.18, y: 0.6 },
        colors,
      });
      confetti({
        particleCount: 45,
        angle: 120,
        spread: 55,
        origin: { x: 0.82, y: 0.6 },
        colors,
      });
    }, 260);
  };

  const handleReset = () => {
    setBloomed(false);
  };

  const handleCheer = (e: React.MouseEvent<HTMLButtonElement>) => {
    soundEngine.playGlassClink();
    const rect = e.currentTarget.getBoundingClientRect();
    confetti({
      particleCount: 30,
      spread: 65,
      origin: {
        x: (rect.left + rect.width / 2) / window.innerWidth,
        y: (rect.top + rect.height / 2) / window.innerHeight,
      },
      colors: [activePerson.accentColor, '#FACC15', '#EC4899', '#F97316'],
      scalar: 0.82,
      ticks: 150,
    });

    const next = {
      ...cheers,
      [activePerson.id]: (cheers[activePerson.id] || 10) + 1,
    };
    setCheers(next);
    if (!cheeredIds.includes(activePerson.id)) {
      setCheeredIds((prev) => [...prev, activePerson.id]);
    }
    try {
      localStorage.setItem(CHEER_KEY, JSON.stringify(next));
    } catch {
      // ignore
    }
  };

  return (
    <section
      id="spotlight"
      className="paper-texture relative overflow-hidden py-16 sm:py-24 px-4 sm:px-8"
    >
      {/* Dynamic Colorful Floral Glow */}
      <motion.div
        className="pointer-events-none absolute inset-0"
        animate={{
          background: bloomed
            ? `radial-gradient(circle at 50% 35%, ${activePerson.accentColor}26 0%, rgba(236,72,153,0.12) 40%, transparent 72%)`
            : 'radial-gradient(circle at 50% 42%, rgba(236,72,153,0.2) 0%, rgba(249,115,22,0.12) 42%, transparent 70%)',
        }}
        transition={{ duration: 0.65 }}
      />

      <div className="relative mx-auto max-w-5xl">
        {/* Heading */}
        <motion.div
          className="mx-auto max-w-2xl text-center"
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.6 }}
        >
          <span className="inline-flex items-center gap-1.5 rounded-full bg-gradient-to-r from-[#EC4899] via-[#F97316] to-[#7C3AED] px-4 py-1.5 text-[10px] font-bold uppercase tracking-[0.26em] text-white shadow-md">
            <Flower2 className="h-3.5 w-3.5" />
            Bó Hoa Sinh Nhật · Four of Us
          </span>
          <h2 className="mt-3 font-editorial text-4xl font-bold text-[#1E1028] sm:text-5xl">
            {bloomed
              ? 'Bốn Đóa Hoa Rực Rỡ Nhất'
              : 'Chạm Để Bó Hoa Nở Rộ'}
          </h2>
          <p className="mt-2 text-sm text-[#5B4568] sm:text-base">
            {bloomed
              ? 'Chạm vào từng bông hoa đang nở để đọc câu chuyện và gửi lời chúc mừng riêng tới mỗi nhân vật chính!'
              : 'Một bó hoa đặc biệt ẩn chứa bốn gương mặt rạng rỡ của tháng 01. Chạm vào bó hoa để chứng kiến khoảnh khắc bung nở.'}
          </p>
        </motion.div>

        {/* Interactive Bouquet Stage */}
        <div className="mt-10 flex flex-col items-center">
          <AnimatePresence mode="wait">
            {!bloomed ? (
              /* CLOSED BOUQUET STATE */
              <motion.div
                key="closed-bouquet"
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 1.15 }}
                transition={{ duration: 0.45 }}
                className="flex flex-col items-center"
              >
                <motion.button
                  type="button"
                  onClick={handleBloom}
                  whileHover={{ scale: 1.04, y: -4 }}
                  whileTap={{ scale: 0.96 }}
                  aria-label="Chạm vào bó hoa để hoa nở ra 4 nhân vật chính"
                  className="group relative flex flex-col items-center focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#EC4899]"
                >
                  {/* Pulsing aura behind bouquet */}
                  <motion.div
                    className="pointer-events-none absolute top-4 h-56 w-56 rounded-full blur-3xl"
                    style={{
                      background:
                        'radial-gradient(circle, rgba(236,72,153,0.45) 0%, rgba(249,115,22,0.32) 50%, transparent 75%)',
                    }}
                    animate={{ scale: [0.95, 1.12, 0.95], opacity: [0.7, 1, 0.7] }}
                    transition={{ duration: 2.6, repeat: Infinity }}
                  />

                  {/* Sculpted Closed Bouquet SVG with 4 Colorful Buds */}
                  <svg
                    viewBox="0 0 320 330"
                    className="relative z-10 h-[280px] w-[280px] drop-shadow-[0_22px_35px_rgba(190,24,93,0.28)] sm:h-[310px] sm:w-[310px]"
                  >
                    <defs>
                      <linearGradient id="wrapFront" x1="0" y1="0" x2="1" y2="1">
                        <stop offset="0%" stopColor="#EC4899" />
                        <stop offset="52%" stopColor="#BE185D" />
                        <stop offset="100%" stopColor="#7C3AED" />
                      </linearGradient>
                      <linearGradient id="wrapInner" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="0%" stopColor="#FEF08A" />
                        <stop offset="100%" stopColor="#FDBA74" />
                      </linearGradient>
                      <linearGradient id="ribbonGold" x1="0" y1="0" x2="1" y2="0">
                        <stop offset="0%" stopColor="#F59E0B" />
                        <stop offset="50%" stopColor="#FEF08A" />
                        <stop offset="100%" stopColor="#F97316" />
                      </linearGradient>
                    </defs>

                    {/* Back Paper Cone */}
                    <path
                      d="M74 148 L160 300 L246 148 Q160 118 74 148 Z"
                      fill="url(#wrapInner)"
                    />

                    {/* Lush Emerald Leaves fanning out */}
                    <ellipse cx="95" cy="128" rx="34" ry="15" transform="rotate(-38 95 128)" fill="#10B981" />
                    <ellipse cx="225" cy="128" rx="34" ry="15" transform="rotate(38 225 128)" fill="#059669" />
                    <ellipse cx="160" cy="84" rx="18" ry="38" fill="#10B981" />

                    {/* 4 Closed Flower Buds (Violet, Pink, Orange, Sky Blue) */}
                    {/* Bud 1 - Violet */}
                    <g transform="translate(115 112)">
                      <circle cx="0" cy="0" r="34" fill="#7C3AED" />
                      <circle cx="-6" cy="-6" r="24" fill="#A78BFA" />
                      <circle cx="4" cy="4" r="14" fill="#DDD6FE" />
                    </g>
                    {/* Bud 2 - Hot Pink */}
                    <g transform="translate(160 96)">
                      <circle cx="0" cy="0" r="38" fill="#EC4899" />
                      <circle cx="-5" cy="-7" r="27" fill="#F472B6" />
                      <circle cx="5" cy="3" r="16" fill="#FBCFE8" />
                    </g>
                    {/* Bud 3 - Sunset Orange */}
                    <g transform="translate(206 114)">
                      <circle cx="0" cy="0" r="34" fill="#F97316" />
                      <circle cx="-5" cy="-6" r="24" fill="#FB923C" />
                      <circle cx="4" cy="4" r="14" fill="#FED7AA" />
                    </g>
                    {/* Bud 4 - Sky Blue / Gold center */}
                    <g transform="translate(160 144)">
                      <circle cx="0" cy="0" r="34" fill="#0EA5E9" />
                      <circle cx="-4" cy="-6" r="23" fill="#38BDF8" />
                      <circle cx="4" cy="4" r="13" fill="#FEF08A" />
                    </g>

                    {/* Front Silk Bouquet Wrap */}
                    <path
                      d="M78 158 Q160 194 242 158 L174 306 Q160 318 146 306 Z"
                      fill="url(#wrapFront)"
                    />
                    {/* Fold highlight */}
                    <path
                      d="M104 170 L158 304 L146 306 L78 158 Z"
                      fill="#FFFFFF"
                      fillOpacity="0.14"
                    />

                    {/* Vibrant Golden Ribbon & Bow */}
                    <rect x="128" y="232" width="64" height="14" rx="7" fill="url(#ribbonGold)" />
                    <ellipse cx="144" cy="242" rx="22" ry="12" transform="rotate(-24 144 242)" fill="url(#ribbonGold)" />
                    <ellipse cx="176" cy="242" rx="22" ry="12" transform="rotate(24 176 242)" fill="url(#ribbonGold)" />
                    <circle cx="160" cy="240" r="8" fill="#FEF08A" stroke="#F97316" strokeWidth="2" />
                  </svg>

                  <span className="mt-4 inline-flex min-h-[48px] items-center gap-2 rounded-full bg-gradient-to-r from-[#EC4899] via-[#F97316] to-[#EAB308] px-8 py-3.5 text-xs font-bold uppercase tracking-[0.2em] text-white shadow-[0_12px_30px_rgba(236,72,153,0.45)] transition-transform group-hover:scale-105">
                    <Sparkles className="h-4 w-4" />
                    Chạm để hoa nở!
                  </span>
                </motion.button>
              </motion.div>
            ) : (
              /* BLOOMED 4-FLOWER BOUQUET STATE */
              <motion.div
                key="bloomed-bouquet"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="w-full"
              >
                {/* 4 Blooming Flowers arranged in a lush bouquet crown */}
                <div className="relative mx-auto max-w-4xl">
                  <div className="grid grid-cols-2 gap-4 sm:gap-6 md:grid-cols-4">
                    {celebrants.map((person, idx) => {
                      const isActive = idx === activeIndex;
                      const shortName = person.name.split(' ').slice(-2).join(' ');

                      return (
                        <motion.button
                          key={person.id}
                          type="button"
                          onClick={() => setActiveIndex(idx)}
                          initial={{ scale: 0.25, y: 60, opacity: 0, rotate: -18 }}
                          animate={{
                            scale: isActive ? 1.05 : 0.96,
                            y: idx === 1 || idx === 2 ? -8 : 8,
                            opacity: 1,
                            rotate: 0,
                          }}
                          whileHover={{ scale: 1.08 }}
                          whileTap={{ scale: 0.96 }}
                          transition={{
                            duration: 0.72,
                            delay: idx * 0.1,
                            type: 'spring',
                            stiffness: 160,
                            damping: 16,
                          }}
                          className="group relative flex flex-col items-center focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#EC4899]"
                        >
                          {/* Blooming 8-Petal Flower SVG + Portrait at Center */}
                          <div className="relative flex h-[156px] w-[156px] items-center justify-center sm:h-[186px] sm:w-[186px]">
                            {/* Radiant Halo when Selected */}
                            {isActive && (
                              <motion.span
                                layoutId="flower-active-glow"
                                className="pointer-events-none absolute -inset-2 rounded-full blur-xl"
                                style={{
                                  backgroundColor: `${person.accentColor}55`,
                                }}
                              />
                            )}

                            {/* 8 Blooming Petals */}
                            <motion.svg
                              viewBox="0 0 200 200"
                              className="absolute inset-0 h-full w-full drop-shadow-[0_10px_20px_rgba(30,16,40,0.18)]"
                              initial={{ rotate: -45, scale: 0.4 }}
                              animate={{
                                rotate: isActive ? 12 : 0,
                                scale: 1,
                              }}
                              transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
                            >
                              {PETAL_ANGLES.map((angle, pIdx) => (
                                <ellipse
                                  key={angle}
                                  cx="100"
                                  cy="40"
                                  rx="28"
                                  ry="44"
                                  transform={`rotate(${angle} 100 100)`}
                                  fill={person.accentColor}
                                  fillOpacity={pIdx % 2 === 0 ? 0.95 : 0.72}
                                />
                              ))}
                              {/* Inner golden ring */}
                              <circle
                                cx="100"
                                cy="100"
                                r="56"
                                fill="#FEF08A"
                              />
                            </motion.svg>

                            {/* Celebrant Portrait in the Flower Heart */}
                            <div
                              className="relative z-10 h-[96px] w-[96px] overflow-hidden rounded-full border-[3px] border-white shadow-lg sm:h-[112px] sm:w-[112px]"
                              style={{
                                boxShadow: isActive
                                  ? `0 0 0 3px ${person.accentColor}`
                                  : undefined,
                              }}
                            >
                              <img
                                src={person.portraitUrl}
                                alt={`Chân dung ${person.name}`}
                                decoding="async"
                                className="h-full w-full object-cover object-top"
                              />
                            </div>
                          </div>

                          {/* Flower Name Pill */}
                          <div
                            className={`mt-2 rounded-full px-3.5 py-1 text-center transition-all ${
                              isActive
                                ? 'text-white shadow-md'
                                : 'bg-white/90 text-[#1E1028] shadow-xs'
                            }`}
                            style={{
                              backgroundColor: isActive
                                ? person.accentColor
                                : undefined,
                            }}
                          >
                            <p className="text-xs font-bold sm:text-sm">
                              {shortName}
                            </p>
                            <p
                              className={`text-[10px] font-medium ${
                                isActive ? 'text-white/90' : 'text-[#6B4E7A]'
                              }`}
                            >
                              {person.birthDate}
                            </p>
                          </div>
                        </motion.button>
                      );
                    })}
                  </div>

                  {/* Decorative Bouquet Ribbon Stem Base underneath the 4 blooming flowers */}
                  <div className="mt-4 flex flex-col items-center">
                    <div className="flex items-center gap-3">
                      <span className="h-1 w-14 rounded-full bg-gradient-to-r from-transparent to-[#10B981]" />
                      <span className="inline-flex items-center gap-1.5 rounded-full bg-gradient-to-r from-[#EC4899] to-[#F97316] px-4 py-1 text-[11px] font-bold text-white shadow-sm">
                        <Flower2 className="h-3.5 w-3.5" />
                        Bó Hoa Tháng 01 Đã Nở Rộ
                      </span>
                      <span className="h-1 w-14 rounded-full bg-gradient-to-l from-transparent to-[#10B981]" />
                    </div>
                  </div>
                </div>

                {/* Selected Celebrant's Vibrant Story & Wish Card */}
                <AnimatePresence mode="wait">
                  <motion.div
                    key={activePerson.id}
                    initial={{ opacity: 0, y: 20, scale: 0.98 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: -12, scale: 0.98 }}
                    transition={{ duration: 0.38, ease: [0.22, 1, 0.36, 1] }}
                    className="mx-auto mt-8 max-w-4xl overflow-hidden rounded-3xl border-2 bg-white shadow-[0_24px_60px_rgba(190,24,93,0.14)]"
                    style={{ borderColor: `${activePerson.accentColor}55` }}
                  >
                    <div
                      className="h-2 w-full"
                      style={{
                        background: `linear-gradient(90deg, ${activePerson.accentColor}, #FACC15, #EC4899)`,
                      }}
                    />

                    <div className="grid grid-cols-1 items-center md:grid-cols-12">
                      {/* Larger Portrait */}
                      <div className="p-5 pb-2 md:col-span-5 md:p-7">
                        <div className="relative mx-auto aspect-[3/4] w-full max-w-[280px] overflow-hidden rounded-2xl shadow-lg md:max-w-none">
                          <img
                            src={activePerson.portraitUrl}
                            alt={activePerson.name}
                            className="h-full w-full object-cover object-top"
                          />
                          <span
                            className="absolute bottom-3 left-3 inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-xs font-bold text-white shadow-md"
                            style={{ backgroundColor: activePerson.accentColor }}
                          >
                            <CalendarHeart className="h-3.5 w-3.5" />
                            {activePerson.birthDate}
                          </span>
                        </div>
                      </div>

                      {/* Story + Wish + Cheer */}
                      <div className="flex flex-col justify-between p-6 pt-3 md:col-span-7 md:p-8 md:pl-2">
                        <div>
                          <span
                            className="inline-block rounded-full px-3 py-1 text-[11px] font-bold uppercase tracking-[0.14em]"
                            style={{
                              backgroundColor: activePerson.accentSoft,
                              color: activePerson.accentColor,
                            }}
                          >
                            {activePerson.role}
                          </span>

                          <h3 className="mt-3 font-editorial text-3xl font-bold leading-tight text-[#1E1028] sm:text-5xl">
                            {activePerson.name}
                          </h3>

                          <p className="mt-3 text-sm leading-relaxed text-[#4C3959] sm:text-base">
                            {activePerson.shortIntro}
                          </p>

                          <blockquote
                            className="mt-4 rounded-2xl border-l-4 p-4"
                            style={{
                              borderColor: activePerson.accentColor,
                              backgroundColor: activePerson.accentSoft,
                            }}
                          >
                            <p
                              className="text-[10px] font-bold uppercase tracking-[0.2em]"
                              style={{ color: activePerson.accentColor }}
                            >
                              Lời chúc tuổi mới
                            </p>
                            <p className="mt-1 font-editorial text-xl italic leading-relaxed text-[#1E1028]">
                              “{activePerson.personalWish}”
                            </p>
                          </blockquote>
                        </div>

                        <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-pink-100 pt-5">
                          <button
                            type="button"
                            onClick={handleCheer}
                            className="group inline-flex min-h-[46px] items-center gap-2 rounded-full px-5 py-2.5 text-xs font-bold uppercase tracking-[0.14em] text-white shadow-md transition-transform hover:scale-[1.03] active:scale-95"
                            style={{
                              background: `linear-gradient(135deg, ${activePerson.accentColor}, #F97316)`,
                            }}
                          >
                            <Heart
                              className={`h-4 w-4 ${
                                cheeredIds.includes(activePerson.id)
                                  ? 'fill-white'
                                  : ''
                              }`}
                            />
                            <span>
                              Thả tim chúc mừng ({cheers[activePerson.id] || 0})
                            </span>
                          </button>

                          <button
                            type="button"
                            onClick={handleReset}
                            className="inline-flex items-center gap-1.5 rounded-full border border-pink-200 bg-pink-50/70 px-4 py-2 text-xs font-semibold text-[#BE185D] transition-colors hover:bg-pink-100"
                          >
                            <RotateCcw className="h-3.5 w-3.5" />
                            Nở lại bó hoa
                          </button>
                        </div>
                      </div>
                    </div>
                  </motion.div>
                </AnimatePresence>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
};
