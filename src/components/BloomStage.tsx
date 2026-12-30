import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import confetti from 'canvas-confetti';
import { Heart, Sparkles, RotateCcw, CalendarHeart, Crown } from 'lucide-react';
import { eventConfig } from '../config/event.config';
import { soundEngine } from '../utils/audio';

const PRINCE_IDS = new Set(['cong-thanh', 'van-bang']);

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
      className="section-alt-surface relative overflow-hidden border-t border-black/8 py-16 sm:py-24 px-4 sm:px-8 text-[#13302A]"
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
          <span className="inline-flex items-center gap-1.5 rounded-full bg-white/90 px-4 py-1 text-[10px] font-bold uppercase tracking-[0.26em] text-[#BE185D] shadow-xs ring-1 ring-black/5">
            <Crown className="h-3.5 w-3.5 text-[#EC4899]" />
            2 Hoàng Tử · 2 Công Chúa · Tháng 1
          </span>
          <h2 className="mt-3 font-editorial text-4xl font-bold text-[#13302A] sm:text-6xl">
            {bloomed ? (
              <>
                Hai Hoàng Tử &amp; <span className="text-liquid-gold">Hai Công Chúa</span>
              </>
            ) : (
              <>
                Bó Hoa Hồng <span className="text-liquid-gold">Tháng 1</span>
              </>
            )}
          </h2>
          <p className="mt-3 text-sm text-[#4A6860] sm:text-base">
            {bloomed
              ? 'Chạm vào từng nhân vật để đọc câu chuyện và gửi lời chúc riêng tới 2 Hoàng Tử & 2 Công Chúa của tháng 1.'
              : 'Chạm vào bó hoa hồng lớn để bó hoa bung nở, mở màn giới thiệu 2 Hoàng Tử và 2 Công Chúa của bữa tiệc.'}
          </p>
        </motion.div>

        {/* Stage: Sculptural Blush-Mint Crystal Bloom OR Expanding Cinema Strips */}
        <div className="mt-12">
          <AnimatePresence mode="wait">
            {!bloomed ? (
              /* REAL LUSH WRAPPED ROSE BOUQUET WITH BLOOM INTERACTION */
              <motion.div
                key="sculptural-flower"
                initial={{ opacity: 0, scale: 0.92 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 1.22 }}
                transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
                className="flex flex-col items-center py-2"
              >
                <button
                  type="button"
                  onClick={handleBloom}
                  aria-label="Chạm vào bó hoa hồng lớn để hoa bung nở ra 3 nhân vật chính"
                  className="group relative flex flex-col items-center focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#EC4899]"
                >
                  {/* Luminous Pastel Pink-Mint Aura */}
                  <motion.div
                    className="pointer-events-none absolute -inset-4 rounded-full blur-3xl"
                    style={{
                      background:
                        'radial-gradient(circle, rgba(244,114,182,0.45) 0%, rgba(52,211,153,0.32) 55%, transparent 76%)',
                    }}
                    animate={{ scale: [0.95, 1.08, 0.95], opacity: [0.75, 1, 0.75] }}
                    transition={{ duration: 3.4, repeat: Infinity }}
                  />

                  {/* Sculpted Arch Portrait Frame holding the Real Wrapped Rose Bouquet */}
                  <motion.div
                    whileHover={{ scale: 1.03, y: -6 }}
                    whileTap={{ scale: 0.97 }}
                    transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
                    className="relative z-10 w-[290px] overflow-hidden rounded-t-[150px] rounded-b-[32px] border-[5px] border-white bg-white shadow-[0_24px_60px_rgba(236,72,153,0.24)] ring-1 ring-[#F472B6]/35 sm:w-[340px] sm:rounded-t-[175px]"
                  >
                    <div className="relative aspect-[3/4] w-full overflow-hidden">
                      <img
                        src={`${import.meta.env.BASE_URL}images/rose-bouquet.jpg`}
                        alt="Bó hoa hồng sinh nhật Tháng 1"
                        decoding="async"
                        className="h-full w-full object-cover object-center transition-transform duration-700 group-hover:scale-108"
                      />
                      {/* Soft luminous bottom gradient */}
                      <div
                        className="pointer-events-none absolute inset-0"
                        style={{
                          background:
                            'linear-gradient(180deg, rgba(255,255,255,0.06) 0%, transparent 50%, rgba(19,48,42,0.52) 100%)',
                        }}
                      />

                      {/* Floating Crown + III Medallion on the bouquet */}
                      <div className="absolute left-1/2 top-5 -translate-x-1/2">
                        <span className="inline-flex items-center gap-1.5 rounded-full bg-white/90 px-3.5 py-1 text-[11px] font-bold tracking-[0.2em] text-[#BE185D] shadow-md backdrop-blur-sm">
                          <Crown className="h-3.5 w-3.5 text-[#EC4899]" />
                          {eventConfig.eventName} · {eventConfig.envelope.sealText}
                        </span>
                      </div>

                      {/* Bottom Interactive Prompt inside Bouquet */}
                      <div className="absolute inset-x-4 bottom-4 flex flex-col items-center text-center text-white">
                        <p className="font-editorial text-2xl font-bold drop-shadow-sm">
                          Chạm Để Hoa Nở
                        </p>
                        <p className="mt-0.5 text-[11px] font-medium text-white/90">
                          Mở màn 2 Hoàng Tử &amp; 2 Công Chúa
                        </p>
                      </div>
                    </div>
                  </motion.div>

                  <span className="btn-theme-gradient mt-6 inline-flex min-h-[48px] items-center gap-2.5 rounded-full px-8 py-3.5 text-xs font-bold uppercase tracking-[0.22em] text-white shadow-[0_12px_30px_rgba(236,72,153,0.34)] transition-transform group-hover:scale-105">
                    <Sparkles className="h-4 w-4" />
                    Bấm để bó hoa bung nở!
                  </span>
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
                            {person.portraitUrl ? (
                              <img
                                src={person.portraitUrl}
                                alt={person.name}
                                decoding="async"
                                className="h-full w-full scale-105 object-cover object-center brightness-[0.72] transition-all duration-500 hover:brightness-90"
                              />
                            ) : (
                              <div
                                className="flex h-full w-full items-center justify-center"
                                style={{
                                  background: `linear-gradient(180deg, ${person.accentSoft} 0%, ${person.accentColor} 100%)`,
                                }}
                              />
                            )}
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
                            {/* Left: 100% Unobstructed Crisp Portrait or Elegant Monogram */}
                            <div
                              className="relative col-span-5 h-full overflow-hidden"
                              style={{ backgroundColor: person.accentSoft }}
                            >
                              {person.portraitUrl ? (
                                <img
                                  src={person.portraitUrl}
                                  alt={person.name}
                                  decoding="async"
                                  className="h-full w-full object-cover object-center"
                                />
                              ) : (
                                <div className="flex h-full w-full flex-col items-center justify-center px-6 text-center">
                                  <div
                                    className="flex h-28 w-28 items-center justify-center rounded-full border-2 bg-white/90 shadow-md"
                                    style={{ borderColor: person.accentColor }}
                                  >
                                    <span
                                      className="font-editorial text-5xl font-bold tracking-wider"
                                      style={{ color: person.accentColor }}
                                    >
                                      {person.monogram}
                                    </span>
                                  </div>
                                  <p
                                    className="mt-4 text-xs font-bold uppercase tracking-[0.22em]"
                                    style={{ color: person.accentColor }}
                                  >
                                    {person.role}
                                  </p>
                                </div>
                              )}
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
                                  {issue} / 0{celebrants.length}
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
                      <div
                        className="relative aspect-[3/4] w-full overflow-hidden"
                        style={{ backgroundColor: activePerson.accentSoft }}
                      >
                        {activePerson.portraitUrl ? (
                          <img
                            src={activePerson.portraitUrl}
                            alt={activePerson.name}
                            className="h-full w-full object-cover object-center"
                          />
                        ) : (
                          <div className="flex h-full w-full flex-col items-center justify-center px-6 text-center">
                            <div
                              className="flex h-28 w-28 items-center justify-center rounded-full border-2 bg-white/90 shadow-md"
                              style={{ borderColor: activePerson.accentColor }}
                            >
                              <span
                                className="font-editorial text-5xl font-bold tracking-wider"
                                style={{ color: activePerson.accentColor }}
                              >
                                {activePerson.monogram}
                              </span>
                            </div>
                            <p
                              className="mt-4 text-xs font-bold uppercase tracking-[0.22em]"
                              style={{ color: activePerson.accentColor }}
                            >
                              {activePerson.role}
                            </p>
                          </div>
                        )}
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
                          {c.portraitUrl ? (
                            <img
                              src={c.portraitUrl}
                              alt={c.name}
                              className="h-11 w-11 rounded-full object-cover object-top"
                            />
                          ) : (
                            <div
                              className="flex h-11 w-11 items-center justify-center rounded-full font-editorial text-base font-bold"
                              style={{
                                backgroundColor: c.accentSoft,
                                color: c.accentColor,
                              }}
                            >
                              {c.monogram}
                            </div>
                          )}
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
                    Xem lại bó hoa bung nở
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
