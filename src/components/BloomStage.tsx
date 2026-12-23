import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import confetti from 'canvas-confetti';
import { Heart, Sparkles, RotateCcw, CalendarHeart } from 'lucide-react';
import { eventConfig } from '../config/event.config';
import { soundEngine } from '../utils/audio';

const CHEER_KEY = 'four_of_us_gala_cheers_v1';

function loadCheers(): Record<string, number> {
  try {
    const raw = localStorage.getItem(CHEER_KEY);
    if (raw) return JSON.parse(raw);
  } catch {
    // ignore
  }
  return Object.fromEntries(
    eventConfig.celebrants.map((c, i) => [c.id, 18 + i * 4])
  );
}

const OUTER_PETALS = [0, 30, 60, 90, 120, 150, 180, 210, 240, 270, 300, 330];
const INNER_PETALS = [15, 75, 135, 195, 255, 315];

export const BloomStage: React.FC = () => {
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

    const colors = ['#F5D08A', '#FF2E63', '#FFF7DF', '#C084FC', '#38BDF8'];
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
      colors: [accent, '#F5D08A', '#FF2E63', '#FFF7DF'],
      scalar: 0.8,
      ticks: 150,
    });

    const next = { ...cheers, [personId]: (cheers[personId] || 15) + 1 };
    setCheers(next);
    if (!cheeredIds.includes(personId)) {
      setCheeredIds((prev) => [...prev, personId]);
    }
    try {
      localStorage.setItem(CHEER_KEY, JSON.stringify(next));
    } catch {
      // ignore
    }
  };

  return (
    <section
      id="bloom"
      className="relative overflow-hidden border-t border-white/10 bg-[#0A0A0F] py-20 sm:py-28 px-4 sm:px-8 text-[#F8F5F0]"
    >
      {/* Dynamic Mood Aura synced to active celebrant */}
      <motion.div
        className="pointer-events-none absolute inset-0"
        animate={{
          background: bloomed
            ? `radial-gradient(circle at 50% 45%, ${activePerson.accentColor}24 0%, transparent 65%)`
            : 'radial-gradient(circle at 50% 50%, rgba(255,46,99,0.18) 0%, rgba(245,208,138,0.1) 35%, transparent 68%)',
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
          <p className="text-[10px] font-semibold uppercase tracking-[0.4em] text-[#FF2E63]">
            Chapter II · The Luminous Bloom
          </p>
          <h2 className="mt-3 font-editorial text-4xl font-normal text-[#F8F5F0] sm:text-6xl">
            {bloomed ? (
              <>
                Bốn Gương Mặt <span className="text-liquid-gold">Tỏa Sáng</span>
              </>
            ) : (
              <>
                Đóa Hoa <span className="text-liquid-gold">Bốn Mùa Rực Rỡ</span>
              </>
            )}
          </h2>
          <p className="mt-3 text-sm text-[#F8F5F0]/65 sm:text-base">
            {bloomed
              ? 'Chạm vào từng dải chân dung để mở rộng câu chuyện và gửi lời chúc riêng tới mỗi nhân vật.'
              : 'Chạm vào đóa hoa ánh kim để khai hoa và mở màn xuất hiện của bốn nhân vật chính tháng 01.'}
          </p>
        </motion.div>

        {/* Stage: Sculptural Glass-Gold Bloom OR Expanding Cinema Strips */}
        <div className="mt-12">
          <AnimatePresence mode="wait">
            {!bloomed ? (
              /* SCULPTURAL GLASS-GOLD LOTUS/ROSE BLOOM (Luxury Dior/YSL Film Aesthetic) */
              <motion.div
                key="sculptural-flower"
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 1.45, rotate: 24 }}
                transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
                className="flex flex-col items-center py-6"
              >
                <button
                  type="button"
                  onClick={handleBloom}
                  aria-label="Chạm vào đóa hoa ánh kim để khai hoa 4 nhân vật chính"
                  className="group relative flex h-[300px] w-[300px] items-center justify-center rounded-full focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#F5D08A] sm:h-[360px] sm:w-[360px]"
                >
                  {/* Warm Crimson-Gold Glow behind Sculpture */}
                  <motion.div
                    className="pointer-events-none absolute inset-6 rounded-full blur-3xl"
                    style={{
                      background:
                        'radial-gradient(circle, rgba(255,46,99,0.42) 0%, rgba(245,208,138,0.28) 50%, transparent 74%)',
                    }}
                    animate={{ scale: [0.92, 1.1, 0.92], opacity: [0.7, 1, 0.7] }}
                    transition={{ duration: 3.4, repeat: Infinity }}
                  />

                  {/* Architectural Fine-Line Translucent Glass-Gold Petals SVG */}
                  <motion.svg
                    viewBox="0 0 320 320"
                    className="relative z-10 h-full w-full"
                    whileHover={{ scale: 1.05, rotate: 8 }}
                    transition={{ duration: 0.6 }}
                  >
                    <defs>
                      <linearGradient id="glassPetalGold" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="0%" stopColor="#F5D08A" stopOpacity="0.42" />
                        <stop offset="65%" stopColor="#FF2E63" stopOpacity="0.18" />
                        <stop offset="100%" stopColor="#07070A" stopOpacity="0.05" />
                      </linearGradient>
                      <linearGradient id="glassPetalRuby" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="0%" stopColor="#FF2E63" stopOpacity="0.52" />
                        <stop offset="70%" stopColor="#F5D08A" stopOpacity="0.22" />
                        <stop offset="100%" stopColor="#07070A" stopOpacity="0.08" />
                      </linearGradient>
                      <radialGradient id="flowerCore" cx="50%" cy="50%" r="50%">
                        <stop offset="0%" stopColor="#FFF7DF" />
                        <stop offset="45%" stopColor="#F5D08A" />
                        <stop offset="100%" stopColor="#FF2E63" />
                      </radialGradient>
                    </defs>

                    {/* Outer 12 Fine Sculptural Petals */}
                    {OUTER_PETALS.map((deg) => (
                      <path
                        key={deg}
                        d="M160 22 C188 68 192 118 160 158 C128 118 132 68 160 22 Z"
                        transform={`rotate(${deg} 160 160)`}
                        fill="url(#glassPetalGold)"
                        stroke="#F5D08A"
                        strokeOpacity="0.45"
                        strokeWidth="0.9"
                      />
                    ))}

                    {/* Inner 6 Luminous Ruby-Gold Petals */}
                    {INNER_PETALS.map((deg) => (
                      <path
                        key={deg}
                        d="M160 56 C184 92 184 128 160 158 C136 128 136 92 160 56 Z"
                        transform={`rotate(${deg} 160 160)`}
                        fill="url(#glassPetalRuby)"
                        stroke="#FDE68A"
                        strokeOpacity="0.7"
                        strokeWidth="1"
                      />
                    ))}

                    {/* Center Glowing Jewel Core */}
                    <circle
                      cx="160"
                      cy="160"
                      r="36"
                      fill="#0B0A10"
                      stroke="#F5D08A"
                      strokeWidth="1.2"
                    />
                    <circle
                      cx="160"
                      cy="160"
                      r="26"
                      fill="url(#flowerCore)"
                      fillOpacity="0.22"
                    />
                  </motion.svg>

                  {/* Center Typography inside Jewel Core */}
                  <div className="pointer-events-none absolute z-20 flex flex-col items-center">
                    <span className="text-liquid-gold font-editorial text-2xl font-semibold tracking-[0.15em]">
                      IV
                    </span>
                  </div>
                </button>

                <button
                  type="button"
                  onClick={handleBloom}
                  className="mt-6 inline-flex min-h-[48px] items-center gap-2.5 rounded-full bg-gradient-to-r from-[#F5D08A] via-[#FDE68A] to-[#D49B42] px-8 py-3.5 text-xs font-bold uppercase tracking-[0.22em] text-[#07070A] shadow-[0_0_36px_rgba(245,208,138,0.35)] transition-transform hover:scale-105 active:scale-95"
                >
                  <Sparkles className="h-4 w-4" />
                  Chạm để khai hoa
                </button>
              </motion.div>
            ) : (
              /* BLOOMED EXPANDING CINEMA GALLERY (Desktop Strips + Mobile Full-Bleed Cinema Card) */
              <motion.div
                key="cinema-gallery"
                initial={{ opacity: 0, y: 24 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
              >
                {/* DESKTOP: 4 Expanding Cinema Strips (Expanded = 2-Column Unobstructed Portrait + Story) */}
                <div className="hidden h-[500px] gap-3.5 lg:flex">
                  {celebrants.map((person, idx) => {
                    const isActive = idx === activeIndex;
                    const issue = `0${idx + 1}`;

                    return (
                      <motion.div
                        key={person.id}
                        layout
                        onClick={() => setActiveIndex(idx)}
                        transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
                        className={`relative cursor-pointer overflow-hidden rounded-2xl border bg-[#111118] transition-colors duration-500 ${
                          isActive ? 'flex-[4.2]' : 'flex-[0.72] hover:flex-[0.92]'
                        }`}
                        style={{
                          borderColor: isActive
                            ? person.accentColor
                            : 'rgba(255,255,255,0.12)',
                        }}
                      >
                        {!isActive ? (
                          /* Collapsed Vertical Strip */
                          <>
                            <img
                              src={person.portraitUrl}
                              alt={person.name}
                              decoding="async"
                              className="h-full w-full scale-105 object-cover object-center brightness-[0.45] grayscale-[30%] transition-all duration-500 hover:brightness-[0.6]"
                            />
                            <div
                              className="pointer-events-none absolute inset-0"
                              style={{
                                background:
                                  'linear-gradient(180deg, rgba(7,7,10,0.4) 0%, rgba(7,7,10,0.86) 100%)',
                              }}
                            />
                            <div className="absolute left-1/2 top-4 -translate-x-1/2">
                              <span className="rounded-full bg-white/15 px-2.5 py-1 text-[10px] font-bold tracking-[0.2em] text-[#F8F5F0] backdrop-blur-sm">
                                {issue}
                              </span>
                            </div>
                            <div className="absolute inset-x-0 bottom-6 flex flex-col items-center px-2 text-center">
                              <p
                                className="font-editorial text-xl font-medium tracking-wider text-[#F8F5F0]/90"
                                style={{ writingMode: 'vertical-rl' }}
                              >
                                {person.name}
                              </p>
                            </div>
                          </>
                        ) : (
                          /* Expanded 2-Column Editorial Spread — Zero Text Covering Face! */
                          <div className="grid h-full grid-cols-12">
                            {/* Left: 100% Unobstructed Crisp Portrait */}
                            <div className="relative col-span-5 h-full overflow-hidden bg-[#0A0A0F]">
                              <img
                                src={person.portraitUrl}
                                alt={person.name}
                                decoding="async"
                                className="h-full w-full object-cover object-center"
                              />
                              <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/45 via-transparent to-black/20" />
                              <div className="absolute left-4 top-4 flex items-center gap-2">
                                <span
                                  className="rounded-full px-3 py-1 text-[10px] font-bold tracking-[0.2em] text-[#07070A]"
                                  style={{ backgroundColor: person.accentColor }}
                                >
                                  {issue}
                                </span>
                                <span className="inline-flex items-center gap-1 rounded-full border border-white/20 bg-black/55 px-3 py-1 text-[11px] font-medium text-[#F5D08A] backdrop-blur-md">
                                  <CalendarHeart className="h-3 w-3" />
                                  {person.birthDate}
                                </span>
                              </div>
                            </div>

                            {/* Right: Dedicated Obsidian Editorial Story Panel */}
                            <motion.div
                              initial={{ opacity: 0, x: 16 }}
                              animate={{ opacity: 1, x: 0 }}
                              transition={{ duration: 0.4, delay: 0.1 }}
                              className="col-span-7 flex flex-col justify-between p-7 xl:p-8"
                            >
                              <div>
                                <p
                                  className="text-[11px] font-semibold uppercase tracking-[0.22em]"
                                  style={{ color: person.accentColor }}
                                >
                                  {person.role}
                                </p>
                                <h3 className="mt-2 font-editorial text-4xl font-semibold leading-tight text-[#F8F5F0]">
                                  {person.name}
                                </h3>
                                <p className="mt-3 text-sm leading-relaxed text-[#F8F5F0]/80">
                                  {person.shortIntro}
                                </p>

                                <blockquote
                                  className="mt-5 rounded-xl border-l-2 bg-white/[0.04] px-4 py-3.5"
                                  style={{ borderColor: person.accentColor }}
                                >
                                  <p
                                    className="text-[10px] font-semibold uppercase tracking-[0.2em]"
                                    style={{ color: person.accentColor }}
                                  >
                                    Lời chúc tuổi mới
                                  </p>
                                  <p className="mt-1.5 font-editorial text-lg italic leading-relaxed text-[#FFF7DF]">
                                    “{person.personalWish}”
                                  </p>
                                </blockquote>

                                <p className="mt-4 font-editorial text-sm italic text-[#F8F5F0]/60">
                                  — “{person.quote}”
                                </p>
                              </div>

                              <div className="mt-5 flex items-center justify-between border-t border-white/10 pt-5">
                                <button
                                  type="button"
                                  onClick={(e) =>
                                    handleCheer(e, person.id, person.accentColor)
                                  }
                                  className="inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-xs font-bold uppercase tracking-[0.16em] text-[#07070A] shadow-lg transition-transform hover:scale-105 active:scale-95"
                                  style={{ backgroundColor: person.accentColor }}
                                >
                                  <Heart
                                    className={`h-3.5 w-3.5 ${
                                      cheeredIds.includes(person.id)
                                        ? 'fill-[#07070A]'
                                        : ''
                                    }`}
                                  />
                                  <span>
                                    Chúc mừng ({cheers[person.id] || 0})
                                  </span>
                                </button>

                                <span className="text-[11px] tracking-[0.18em] text-[#F8F5F0]/45 uppercase">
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

                {/* MOBILE & TABLET: Full-Bleed Cinema Card + 4 Glowing Avatar Dock */}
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
                      className="overflow-hidden rounded-3xl border bg-[#111116]"
                      style={{ borderColor: `${activePerson.accentColor}66` }}
                    >
                      <div className="relative aspect-[3/4] w-full overflow-hidden">
                        <img
                          src={activePerson.portraitUrl}
                          alt={activePerson.name}
                          className="h-full w-full object-cover object-top"
                        />
                        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#111116] via-transparent to-black/30" />
                        <span
                          className="absolute left-3.5 top-3.5 rounded-full px-3 py-1 text-[10px] font-bold tracking-[0.2em] text-[#07070A]"
                          style={{ backgroundColor: activePerson.accentColor }}
                        >
                          0{activeIndex + 1} / 04
                        </span>
                        <span className="absolute right-3.5 top-3.5 inline-flex items-center gap-1 rounded-full border border-white/20 bg-black/55 px-3 py-1 text-[11px] font-medium text-[#F5D08A] backdrop-blur-md">
                          <CalendarHeart className="h-3 w-3" />
                          {activePerson.birthDate}
                        </span>
                      </div>

                      <div className="p-5 pt-2">
                        <p
                          className="text-[11px] font-semibold uppercase tracking-[0.18em]"
                          style={{ color: activePerson.accentColor }}
                        >
                          {activePerson.role}
                        </p>
                        <h3 className="mt-1 font-editorial text-3xl font-semibold text-[#F8F5F0]">
                          {activePerson.name}
                        </h3>
                        <p className="mt-2 text-sm leading-relaxed text-[#F8F5F0]/75">
                          {activePerson.shortIntro}
                        </p>
                        <blockquote
                          className="mt-4 rounded-xl border-l-2 bg-white/5 px-4 py-3"
                          style={{ borderColor: activePerson.accentColor }}
                        >
                          <p className="font-editorial text-lg italic leading-relaxed text-[#FFF7DF]">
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
                          className="mt-5 inline-flex min-h-[46px] w-full items-center justify-center gap-2 rounded-full px-5 py-3 text-xs font-bold uppercase tracking-[0.16em] text-[#07070A]"
                          style={{ backgroundColor: activePerson.accentColor }}
                        >
                          <Heart
                            className={`h-4 w-4 ${
                              cheeredIds.includes(activePerson.id)
                                ? 'fill-[#07070A]'
                                : ''
                            }`}
                          />
                          <span>
                            Chúc mừng {activePerson.name.split(' ').slice(-2).join(' ')} (
                            {cheers[activePerson.id] || 0})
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
                          className={`flex flex-col items-center gap-1.5 rounded-2xl border p-2 transition-all ${
                            isCurrent
                              ? 'bg-white/10'
                              : 'border-transparent bg-white/[0.03] opacity-60'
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
                          <span className="w-full truncate text-center text-[10px] font-medium text-[#F8F5F0]">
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
                    className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-5 py-2.5 text-xs font-medium tracking-[0.16em] text-[#F5D08A] uppercase transition-colors hover:border-[#F5D08A]/60 hover:bg-white/10"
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
