import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import confetti from 'canvas-confetti';
import { Heart, Sparkles, RotateCcw, CalendarHeart, Crown } from 'lucide-react';
import { eventConfig } from '../config/event.config';
import { soundEngine } from '../utils/audio';

const PRINCE_IDS = new Set(['cong-thanh', 'tuan-minh']);

function getRoyalTitle(id: string): string {
  return PRINCE_IDS.has(id) ? 'Hoàng Tử' : 'Công Chúa';
}

export const BloomStage: React.FC = () => {
  const celebrants = eventConfig.celebrants;
  const [bloomed, setBloomed] = useState(false);
  const [activeIndex, setActiveIndex] = useState(0);
  const [cheeredIds, setCheeredIds] = useState<string[]>([]);

  const activePerson = celebrants[activeIndex];

  const handleBloom = () => {
    if (bloomed) return;
    setBloomed(true);
    setActiveIndex(0);
    soundEngine.playAllCandlesLit();

    const colors = ['#F472B6', '#34D399', '#FBBF24', '#EC4899', '#38BDF8'];
    confetti({
      particleCount: 85,
      spread: 105,
      origin: { y: 0.52 },
      colors,
      scalar: 0.9,
      ticks: 220,
    });
  };

  const handleCheer = (
    e: React.MouseEvent<HTMLButtonElement>,
    personId: string,
    accent: string
  ) => {
    e.stopPropagation();
    soundEngine.playGlassClink();
    const rect = e.currentTarget.getBoundingClientRect();
    confetti({
      particleCount: 30,
      spread: 65,
      origin: {
        x: (rect.left + rect.width / 2) / window.innerWidth,
        y: (rect.top + rect.height / 2) / window.innerHeight,
      },
      colors: [accent, '#F472B6', '#34D399', '#FBBF24'],
      scalar: 0.82,
      ticks: 150,
    });

    if (!cheeredIds.includes(personId)) {
      setCheeredIds((prev) => [...prev, personId]);
    }
  };

  return (
    <section
      id="bloom"
      className="relative overflow-hidden border-t border-[#EC4899]/15 bg-gradient-to-b from-[#FFFFFF] via-[#FFF5F9] to-[#ECFDF5] py-16 sm:py-24 px-4 sm:px-8 text-[#13302A]"
    >
      {/* Dynamic Soft Pastel Mood Aura */}
      <motion.div
        className="pointer-events-none absolute inset-0"
        animate={{
          background: bloomed
            ? `radial-gradient(circle at 50% 45%, ${activePerson.accentColor}1A 0%, transparent 65%)`
            : 'radial-gradient(circle at 50% 50%, rgba(244,114,182,0.2) 0%, rgba(52,211,153,0.16) 42%, transparent 72%)',
        }}
        transition={{ duration: 0.7 }}
      />

      <div className="relative mx-auto max-w-6xl">
        {/* Editorial Header */}
        <motion.div
          className="mx-auto max-w-2xl text-center"
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.65 }}
        >
          <span className="inline-flex items-center gap-1.5 rounded-full bg-[#FCE7F3] px-4 py-1 text-[10px] font-bold uppercase tracking-[0.26em] text-[#BE185D]">
            <Crown className="h-3.5 w-3.5 text-[#EC4899]" />
            2 Hoàng Tử · 2 Công Chúa · Tháng 01
          </span>
          <h2 className="mt-3 font-editorial text-4xl font-bold text-[#13302A] sm:text-6xl">
            {bloomed ? (
              <>
                Hai Hoàng Tử &amp; <span className="text-liquid-gold">Hai Công Chúa</span>
              </>
            ) : (
              <>
                Đóa Hoa Hồng <span className="text-liquid-gold">Tháng Giêng</span>
              </>
            )}
          </h2>
          <p className="mt-3 text-sm text-[#4A6860] sm:text-base">
            {bloomed
              ? 'Chạm vào từng nhân vật để đọc câu chuyện và gửi lời chúc riêng tới 2 Hoàng Tử & 2 Công Chúa của tháng 01.'
              : 'Chạm vào đóa hoa hồng để hoa bung nở, mở màn giới thiệu 2 Hoàng Tử và 2 Công Chúa của bữa tiệc.'}
          </p>
        </motion.div>

        {/* Stage: Sculptural Blush-Mint Crystal Bloom OR Expanding Cinema Strips */}
        <div className="mt-12">
          <AnimatePresence mode="wait">
            {!bloomed ? (
              /* SCULPTURAL BLUSH PINK & FRESH MINT CRYSTAL FLOWER */
              <motion.div
                key="sculptural-flower"
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 1.45, rotate: 24 }}
                transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
                className="flex flex-col items-center py-4"
              >
                <button
                  type="button"
                  onClick={handleBloom}
                  aria-label="Chạm vào đóa hoa để khai hoa 4 nhân vật chính"
                  className="group relative flex h-[300px] w-[300px] items-center justify-center rounded-full focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#EC4899] sm:h-[360px] sm:w-[360px]"
                >
                  {/* Luminous Pastel Pink-Mint Aura */}
                  <motion.div
                    className="pointer-events-none absolute inset-6 rounded-full blur-3xl"
                    style={{
                      background:
                        'radial-gradient(circle, rgba(244,114,182,0.45) 0%, rgba(52,211,153,0.35) 52%, transparent 74%)',
                    }}
                    animate={{ scale: [0.92, 1.1, 0.92], opacity: [0.75, 1, 0.75] }}
                    transition={{ duration: 3.2, repeat: Infinity }}
                  />

                  {/* Sculpted Layered Blush Rose + Fresh Mint Rose Leaves SVG */}
                  <motion.svg
                    viewBox="0 0 320 320"
                    className="relative z-10 h-full w-full drop-shadow-[0_18px_32px_rgba(236,72,153,0.22)]"
                    whileHover={{ scale: 1.05, rotate: 4 }}
                    transition={{ duration: 0.6 }}
                  >
                    <defs>
                      <linearGradient id="roseLeafMint" x1="0" y1="0" x2="1" y2="1">
                        <stop offset="0%" stopColor="#34D399" />
                        <stop offset="100%" stopColor="#059669" />
                      </linearGradient>
                      <radialGradient id="roseOuter" cx="45%" cy="35%" r="65%">
                        <stop offset="0%" stopColor="#FBCFE8" />
                        <stop offset="65%" stopColor="#F472B6" />
                        <stop offset="100%" stopColor="#DB2777" />
                      </radialGradient>
                      <radialGradient id="roseMid" cx="40%" cy="30%" r="70%">
                        <stop offset="0%" stopColor="#FFF0F6" />
                        <stop offset="55%" stopColor="#F9A8D4" />
                        <stop offset="100%" stopColor="#EC4899" />
                      </radialGradient>
                      <radialGradient id="roseHeart" cx="45%" cy="40%" r="60%">
                        <stop offset="0%" stopColor="#FFF5F9" />
                        <stop offset="50%" stopColor="#F472B6" />
                        <stop offset="100%" stopColor="#BE185D" />
                      </radialGradient>
                    </defs>

                    {/* 4 Fresh Mint Rose Leaves behind the bloom */}
                    <path
                      d="M160 160 C110 120 68 84 48 92 C58 134 98 168 160 160 Z"
                      fill="url(#roseLeafMint)"
                      fillOpacity="0.88"
                    />
                    <path
                      d="M160 160 C210 120 252 84 272 92 C262 134 222 168 160 160 Z"
                      fill="url(#roseLeafMint)"
                      fillOpacity="0.82"
                    />
                    <path
                      d="M160 160 C114 202 74 238 82 262 C122 252 154 214 160 160 Z"
                      fill="url(#roseLeafMint)"
                      fillOpacity="0.8"
                    />
                    <path
                      d="M160 160 C206 202 246 238 238 262 C198 252 166 214 160 160 Z"
                      fill="url(#roseLeafMint)"
                      fillOpacity="0.86"
                    />

                    {/* Outer 5 Broad Overlapping Rose Petals */}
                    {[0, 72, 144, 216, 288].map((deg) => (
                      <path
                        key={`outer-${deg}`}
                        d="M160 160 C108 138 92 78 132 52 C152 39 178 42 194 56 C228 86 212 142 160 160 Z"
                        transform={`rotate(${deg} 160 160)`}
                        fill="url(#roseOuter)"
                        stroke="#FFF5F9"
                        strokeOpacity="0.7"
                        strokeWidth="1.2"
                      />
                    ))}

                    {/* Middle 5 Sculpted Rose Petals (offset 36deg) */}
                    {[36, 108, 180, 252, 324].map((deg) => (
                      <path
                        key={`mid-${deg}`}
                        d="M160 160 C122 144 110 98 140 78 C156 68 176 70 188 82 C212 104 198 146 160 160 Z"
                        transform={`rotate(${deg} 160 160)`}
                        fill="url(#roseMid)"
                        stroke="#FFFFFF"
                        strokeOpacity="0.82"
                        strokeWidth="1.2"
                      />
                    ))}

                    {/* Inner 4 Cupped Rose Heart Petals */}
                    {[15, 105, 195, 285].map((deg) => (
                      <path
                        key={`inner-${deg}`}
                        d="M160 160 C134 148 128 116 148 102 C160 94 174 96 182 106 C196 122 186 150 160 160 Z"
                        transform={`rotate(${deg} 160 160)`}
                        fill="url(#roseHeart)"
                        stroke="#FFF5F9"
                        strokeOpacity="0.85"
                        strokeWidth="1.1"
                      />
                    ))}

                    {/* Center Pearl Medallion inside the Rose */}
                    <circle
                      cx="160"
                      cy="160"
                      r="34"
                      fill="#FFFFFF"
                      fillOpacity="0.94"
                      stroke="#EC4899"
                      strokeWidth="1.5"
                    />
                  </motion.svg>

                  {/* Center Crown + IV Monogram */}
                  <div className="pointer-events-none absolute z-20 flex flex-col items-center">
                    <Crown className="mb-0.5 h-4 w-4 text-[#EC4899]" />
                    <span className="text-liquid-gold font-editorial text-2xl font-bold leading-none tracking-[0.14em]">
                      IV
                    </span>
                  </div>
                </button>

                <button
                  type="button"
                  onClick={handleBloom}
                  className="mt-6 inline-flex min-h-[48px] items-center gap-2.5 rounded-full bg-gradient-to-r from-[#EC4899] via-[#F472B6] to-[#10B981] px-8 py-3.5 text-xs font-bold uppercase tracking-[0.22em] text-white shadow-[0_12px_30px_rgba(236,72,153,0.35)] transition-transform hover:scale-105 active:scale-95"
                >
                  <Sparkles className="h-4 w-4" />
                  Chạm để khai hoa
                </button>
              </motion.div>
            ) : (
              /* BLOOMED EXPANDING CINEMA GALLERY (Bright Pearl Cards, Unobstructed Portraits) */
              <motion.div
                key="cinema-gallery"
                initial={{ opacity: 0, y: 24 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
              >
                {/* DESKTOP: 4 Expanding Strips (min-h ensures button & text NEVER clip) */}
                <div className="hidden min-h-[540px] items-stretch gap-3.5 lg:flex">
                  {celebrants.map((person, idx) => {
                    const isActive = idx === activeIndex;
                    const issue = `0${idx + 1}`;

                    return (
                      <motion.div
                        key={person.id}
                        layout
                        onClick={() => setActiveIndex(idx)}
                        transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
                        className={`relative cursor-pointer overflow-hidden rounded-3xl border-2 bg-white shadow-[0_18px_50px_rgba(19,48,42,0.08)] transition-colors duration-500 ${
                          isActive ? 'flex-[4.2]' : 'flex-[0.72] hover:flex-[0.92]'
                        }`}
                        style={{
                          borderColor: isActive
                            ? person.accentColor
                            : 'rgba(19,48,42,0.08)',
                        }}
                      >
                        {!isActive ? (
                          /* Collapsed Vertical Strip */
                          <>
                            <img
                              src={person.portraitUrl}
                              alt={person.name}
                              decoding="async"
                              className="h-full w-full scale-105 object-cover object-center brightness-[0.72] transition-all duration-500 hover:brightness-90"
                            />
                            <div
                              className="pointer-events-none absolute inset-0"
                              style={{
                                background:
                                  'linear-gradient(180deg, rgba(19,48,42,0.22) 0%, rgba(19,48,42,0.75) 100%)',
                              }}
                            />
                            <div className="absolute left-1/2 top-4 -translate-x-1/2">
                              <span className="rounded-full bg-white/90 px-2.5 py-1 text-[10px] font-bold tracking-[0.2em] text-[#13302A] shadow-xs">
                                {issue}
                              </span>
                            </div>
                            <div className="absolute inset-x-0 bottom-6 flex flex-col items-center px-2 text-center">
                              <p
                                className="font-editorial text-xl font-semibold tracking-wider text-white drop-shadow-sm"
                                style={{ writingMode: 'vertical-rl' }}
                              >
                                {person.name}
                              </p>
                            </div>
                          </>
                        ) : (
                          /* Expanded 2-Column Editorial Spread */
                          <div className="grid h-full grid-cols-12">
                            {/* Left: 100% Unobstructed Crisp Portrait */}
                            <div className="relative col-span-5 h-full overflow-hidden bg-[#FFF5F9]">
                              <img
                                src={person.portraitUrl}
                                alt={person.name}
                                decoding="async"
                                className="h-full w-full object-cover object-center"
                              />
                              <div className="absolute left-4 top-4 flex flex-wrap items-center gap-2">
                                <span
                                  className="inline-flex items-center gap-1 rounded-full px-3 py-1 text-[10px] font-bold uppercase tracking-[0.16em] text-white shadow-sm"
                                  style={{ backgroundColor: person.accentColor }}
                                >
                                  <Crown className="h-3 w-3" />
                                  {getRoyalTitle(person.id)}
                                </span>
                                <span className="inline-flex items-center gap-1 rounded-full bg-white/90 px-3 py-1 text-[11px] font-semibold text-[#13302A] shadow-sm backdrop-blur-sm">
                                  <CalendarHeart
                                    className="h-3 w-3"
                                    style={{ color: person.accentColor }}
                                  />
                                  {person.birthDate}
                                </span>
                              </div>
                            </div>

                            {/* Right: Bright Crisp Story Panel */}
                            <motion.div
                              initial={{ opacity: 0, x: 16 }}
                              animate={{ opacity: 1, x: 0 }}
                              transition={{ duration: 0.4, delay: 0.1 }}
                              className="col-span-7 flex flex-col justify-between bg-white p-6 xl:p-7"
                            >
                              <div>
                                <span
                                  className="inline-block rounded-full px-3 py-1 text-[11px] font-bold uppercase tracking-[0.16em]"
                                  style={{
                                    backgroundColor: person.accentSoft,
                                    color: person.accentColor,
                                  }}
                                >
                                  {person.role}
                                </span>
                                <h3 className="mt-2.5 font-editorial text-3xl font-bold leading-tight text-[#13302A] xl:text-4xl">
                                  {person.name}
                                </h3>
                                <p className="mt-2.5 text-sm leading-relaxed text-[#3D5B53]">
                                  {person.shortIntro}
                                </p>

                                <blockquote
                                  className="mt-4 rounded-2xl border-l-4 px-4 py-3"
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
                                  <p className="mt-1 font-editorial text-[17px] italic leading-relaxed text-[#13302A]">
                                    “{person.personalWish}”
                                  </p>
                                </blockquote>

                                <p className="mt-3.5 font-editorial text-sm italic text-[#5B756D]">
                                  — “{person.quote}”
                                </p>
                              </div>

                              <div className="mt-4 flex items-center justify-between border-t border-[#13302A]/10 pt-4">
                                <button
                                  type="button"
                                  onClick={(e) =>
                                    handleCheer(e, person.id, person.accentColor)
                                  }
                                  className="inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-xs font-bold uppercase tracking-[0.16em] text-white shadow-md transition-transform hover:scale-105 active:scale-95"
                                  style={{ backgroundColor: person.accentColor }}
                                >
                                  <Heart
                                    className={`h-3.5 w-3.5 ${
                                      cheeredIds.includes(person.id)
                                        ? 'fill-white'
                                        : ''
                                    }`}
                                  />
                                  <span>
                                    {cheeredIds.includes(person.id)
                                      ? 'Đã gửi lời chúc!'
                                      : 'Thả tim chúc mừng'}
                                  </span>
                                </button>

                                <span className="text-[11px] font-semibold tracking-[0.18em] text-[#6B867E] uppercase">
                                  {issue} / 04
                                </span>
                              </div>
                            </motion.div>
                          </div>
                        )}
                      </motion.div>
                    );
                  })}
                </div>

                {/* MOBILE & TABLET: Bright Full-Bleed Card + 4 Avatar Selector Dock */}
                <div className="lg:hidden">
                  <AnimatePresence mode="wait">
                    <motion.div
                      key={activePerson.id}
                      initial={{ opacity: 0, x: 24 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0, x: -24 }}
                      transition={{ duration: 0.35 }}
                      drag="x"
                      dragConstraints={{ left: 0, right: 0 }}
                      dragElastic={0.2}
                      onDragEnd={(_, info) => {
                        if (info.offset.x < -50) {
                          setActiveIndex((activeIndex + 1) % celebrants.length);
                        }
                        if (info.offset.x > 50) {
                          setActiveIndex(
                            (activeIndex - 1 + celebrants.length) %
                              celebrants.length
                          );
                        }
                      }}
                      className="overflow-hidden rounded-3xl border-2 bg-white shadow-[0_18px_50px_rgba(19,48,42,0.1)]"
                      style={{ borderColor: `${activePerson.accentColor}66` }}
                    >
                      <div className="relative aspect-[3/4] w-full overflow-hidden bg-[#FFF5F9]">
                        <img
                          src={activePerson.portraitUrl}
                          alt={activePerson.name}
                          className="h-full w-full object-cover object-center"
                        />
                        <span
                          className="absolute left-3.5 top-3.5 inline-flex items-center gap-1 rounded-full px-3 py-1 text-[10px] font-bold uppercase tracking-[0.16em] text-white shadow-sm"
                          style={{ backgroundColor: activePerson.accentColor }}
                        >
                          <Crown className="h-3 w-3" />
                          {getRoyalTitle(activePerson.id)}
                        </span>
                        <span className="absolute right-3.5 top-3.5 inline-flex items-center gap-1 rounded-full bg-white/90 px-3 py-1 text-[11px] font-semibold text-[#13302A] shadow-sm backdrop-blur-sm">
                          <CalendarHeart
                            className="h-3 w-3"
                            style={{ color: activePerson.accentColor }}
                          />
                          {activePerson.birthDate}
                        </span>
                      </div>

                      <div className="p-5">
                        <span
                          className="inline-block rounded-full px-3 py-1 text-[10px] font-bold uppercase tracking-[0.16em]"
                          style={{
                            backgroundColor: activePerson.accentSoft,
                            color: activePerson.accentColor,
                          }}
                        >
                          {activePerson.role}
                        </span>
                        <h3 className="mt-2 font-editorial text-3xl font-bold text-[#13302A]">
                          {activePerson.name}
                        </h3>
                        <p className="mt-2 text-sm leading-relaxed text-[#3D5B53]">
                          {activePerson.shortIntro}
                        </p>
                        <blockquote
                          className="mt-4 rounded-2xl border-l-4 px-4 py-3"
                          style={{
                            borderColor: activePerson.accentColor,
                            backgroundColor: activePerson.accentSoft,
                          }}
                        >
                          <p className="font-editorial text-lg italic leading-relaxed text-[#13302A]">
                            “{activePerson.personalWish}”
                          </p>
                        </blockquote>

                        <button
                          type="button"
                          onClick={(e) =>
                            handleCheer(
                              e,
                              activePerson.id,
                              activePerson.accentColor
                            )
                          }
                          className="mt-5 inline-flex min-h-[46px] w-full items-center justify-center gap-2 rounded-full px-5 py-3 text-xs font-bold uppercase tracking-[0.16em] text-white shadow-md"
                          style={{ backgroundColor: activePerson.accentColor }}
                        >
                          <Heart
                            className={`h-4 w-4 ${
                              cheeredIds.includes(activePerson.id)
                                ? 'fill-white'
                                : ''
                            }`}
                          />
                          <span>
                            {cheeredIds.includes(activePerson.id)
                              ? `Đã chúc mừng ${activePerson.name.split(' ').slice(-2).join(' ')}!`
                              : `Thả tim chúc mừng ${activePerson.name.split(' ').slice(-2).join(' ')}`}
                          </span>
                        </button>
                      </div>
                    </motion.div>
                  </AnimatePresence>

                  {/* 4-Avatar Selector Dock on Mobile */}
                  <div className="mt-4 grid grid-cols-4 gap-2">
                    {celebrants.map((c, idx) => {
                      const isCurrent = idx === activeIndex;
                      return (
                        <button
                          key={c.id}
                          type="button"
                          onClick={() => setActiveIndex(idx)}
                          className={`flex flex-col items-center gap-1.5 rounded-2xl border-2 p-2 transition-all ${
                            isCurrent
                              ? 'bg-white shadow-md'
                              : 'border-transparent bg-white/60 opacity-70'
                          }`}
                          style={{
                            borderColor: isCurrent
                              ? c.accentColor
                              : 'transparent',
                          }}
                        >
                          <img
                            src={c.portraitUrl}
                            alt={c.name}
                            className="h-11 w-11 rounded-full object-cover object-top"
                          />
                          <span className="w-full truncate text-center text-[10px] font-semibold text-[#13302A]">
                            {c.name.split(' ').slice(-1)[0]}
                          </span>
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Replay Sculptural Bloom Button */}
                <div className="mt-7 flex justify-center">
                  <button
                    type="button"
                    onClick={() => setBloomed(false)}
                    className="inline-flex items-center gap-2 rounded-full border border-[#EC4899]/35 bg-white/90 px-5 py-2.5 text-xs font-semibold tracking-[0.14em] text-[#BE185D] uppercase shadow-xs transition-colors hover:bg-[#FCE7F3]"
                  >
                    <RotateCcw className="h-3.5 w-3.5" />
                    Xem lại hiệu ứng khai hoa
                  </button>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
};
