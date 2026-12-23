import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { RotateCw } from 'lucide-react';
import { eventConfig } from '../config/event.config';

export const PolaroidGallery: React.FC = () => {
  const [flippedIds, setFlippedIds] = useState<string[]>([]);

  const toggleFlip = (id: string) => {
    setFlippedIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  return (
    <section
      id="polaroids"
      className="paper-texture relative py-14 sm:py-28 px-4 sm:px-8"
    >
      <div className="mx-auto max-w-6xl">
        {/* Editorial Heading */}
        <motion.div
          className="mx-auto max-w-xl text-center"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.65 }}
        >
          <p className="text-[11px] font-medium uppercase tracking-[0.38em] text-[#64172B]/80">
            The Celebrants
          </p>
          <h2 className="mt-2.5 font-editorial text-4xl font-medium text-[#241418] sm:text-5xl">
            Bốn Nhân Vật Chính
          </h2>
          <div className="mx-auto my-5 h-px w-16 bg-[#D4B07A]" />
          <p className="text-sm text-[#5A4348]">
            Chạm vào từng khung ảnh để lật mặt sau và đọc đôi dòng giới thiệu
            cùng lời chúc dành riêng cho mỗi người.
          </p>
        </motion.div>

        {/* 4 Refined Editorial 3D Flip Portrait Cards */}
        <div className="mt-10 grid grid-cols-1 gap-6 sm:mt-14 sm:grid-cols-2 sm:gap-7 lg:grid-cols-4">
          {eventConfig.celebrants.map((person, idx) => {
            const isFlipped = flippedIds.includes(person.id);
            const issueNumber = `0${idx + 1}`;

            return (
              <motion.div
                key={person.id}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                whileHover={{ y: -6 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{
                  duration: 0.65,
                  delay: idx * 0.08,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className="perspective-1400 relative mx-auto h-[435px] w-full max-w-[330px] cursor-pointer sm:h-[465px] sm:max-w-none"
                onClick={() => toggleFlip(person.id)}
                role="button"
                tabIndex={0}
                aria-pressed={isFlipped}
                aria-label={`Lật thẻ chân dung của ${person.name}`}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    toggleFlip(person.id);
                  }
                }}
              >
                <motion.div
                  className="preserve-3d relative h-full w-full"
                  animate={{ rotateY: isFlipped ? 180 : 0 }}
                  transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
                >
                  {/* FRONT: Clean Luxury Editorial Print */}
                  <div
                    className="backface-hidden absolute inset-0 flex flex-col rounded-xl border border-[#D4B07A]/45 bg-white p-3.5 pb-4 shadow-[0_18px_45px_rgba(58,11,24,0.09)]"
                    style={{ transform: 'translateZ(1px)' }}
                  >
                    <div
                      className="relative min-h-0 flex-1 overflow-hidden rounded-lg"
                      style={{
                        background: person.portraitUrl
                          ? '#2A0913'
                          : `radial-gradient(circle at 50% 35%, ${person.accentColor} 0%, #3A0B18 68%, #22060E 100%)`,
                      }}
                    >
                      {person.portraitUrl ? (
                        <img
                          src={person.portraitUrl}
                          alt={`Chân dung ${person.name}`}
                          decoding="async"
                          className="block h-full w-full object-cover object-top transition-transform duration-700 hover:scale-105"
                        />
                      ) : (
                        <div className="flex h-full w-full flex-col items-center justify-center px-5 pt-6 text-center">
                          <div className="flex h-22 w-22 items-center justify-center rounded-full border border-[#E8CFA6]/55 bg-[#FAF6F0]/6 backdrop-blur-xs">
                            <span className="text-gold-gradient py-1 font-editorial text-4xl font-semibold leading-none tracking-[0.1em]">
                              {person.monogram}
                            </span>
                          </div>
                          <div className="mt-5 h-px w-10 bg-[#E8CFA6]/45" />
                          <p className="mt-3 max-w-[190px] text-[11px] font-normal leading-relaxed tracking-[0.06em] text-[#E8CFA6]/90">
                            {person.role}
                          </p>
                        </div>
                      )}
                      {/* Subtle inner hairline frame */}
                      <div className="pointer-events-none absolute inset-2.5 rounded-md border border-[#FAF6F0]/25" />

                      {/* Issue number & birth date */}
                      <div className="absolute left-3.5 right-3.5 top-3.5 flex items-center justify-between gap-2 text-[10px] font-medium tracking-[0.14em] text-[#FAF6F0]">
                        <span className="whitespace-nowrap rounded-full bg-[#240710]/65 px-2.5 py-0.5 backdrop-blur-sm">
                          {issueNumber}
                        </span>
                        <span
                          className="whitespace-nowrap rounded-full px-2.5 py-0.5 backdrop-blur-sm"
                          style={{ backgroundColor: `${person.accentColor}E6` }}
                        >
                          {person.birthDate}
                        </span>
                      </div>
                    </div>

                    {/* Uniform Aligned Caption */}
                    <div className="mt-3.5 px-1">
                      <h3 className="truncate font-editorial text-[22px] font-semibold leading-[1.25] text-[#241418]">
                        {person.name}
                      </h3>
                      <div className="mt-1 flex items-center justify-between gap-2">
                        <p
                          className="truncate text-[11px] font-medium tracking-[0.04em]"
                          style={{ color: person.accentColor }}
                        >
                          {person.department}
                        </p>
                        <span className="inline-flex shrink-0 items-center gap-1 text-[10px] font-medium uppercase tracking-[0.14em] text-[#8C7378]">
                          <RotateCw className="h-3 w-3" />
                          Lật
                        </span>
                      </div>
                    </div>
                  </div>

                  {/* BACK: Refined Editorial Note Card */}
                  <div
                    className="backface-hidden paper-texture absolute inset-0 flex flex-col justify-between overflow-hidden rounded-xl border p-5 shadow-[0_18px_45px_rgba(58,11,24,0.12)]"
                    style={{
                      transform: 'rotateY(180deg) translateZ(1px)',
                      borderColor: `${person.accentColor}55`,
                    }}
                  >
                    <div className="flex flex-col">
                      <div className="flex items-center justify-between border-b border-[#D4B07A]/35 pb-2.5">
                        <span
                          className="text-[11px] font-semibold uppercase tracking-[0.16em]"
                          style={{ color: person.accentColor }}
                        >
                          {issueNumber} · {person.birthDate}
                        </span>
                        <span className="font-editorial text-base font-semibold tracking-wider text-[#B58B52]">
                          {person.monogram}
                        </span>
                      </div>

                      <h3 className="mt-3.5 font-editorial text-[23px] font-semibold leading-[1.22] text-[#241418]">
                        {person.name}
                      </h3>
                      <p className="mt-0.5 text-[11px] leading-snug text-[#6B5358]">
                        {person.role}
                      </p>

                      <p className="mt-3 text-[12.5px] leading-[1.6] text-[#4F3B40]">
                        {person.shortIntro}
                      </p>

                      <blockquote
                        className="mt-3.5 rounded-lg border-l-2 px-3.5 py-3"
                        style={{
                          borderColor: person.accentColor,
                          backgroundColor: person.accentSoft,
                        }}
                      >
                        <p className="font-editorial text-[15.5px] italic leading-[1.5] text-[#241418]">
                          “{person.personalWish}”
                        </p>
                      </blockquote>
                    </div>

                    <div className="flex items-center justify-between gap-2 border-t border-[#D4B07A]/30 pt-3">
                      <p className="line-clamp-2 font-editorial text-[13.5px] italic leading-snug text-[#7A6267]">
                        “{person.quote}”
                      </p>
                    </div>
                  </div>
                </motion.div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
