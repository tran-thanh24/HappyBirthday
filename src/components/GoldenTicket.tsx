import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import {
  Calendar,
  Clock,
  MapPin,
  Shirt,
  Navigation,
  CalendarPlus,
  Sparkles,
} from 'lucide-react';
import { eventConfig } from '../config/event.config';
import { downloadIcsFile, getGoogleCalendarUrl } from '../utils/calendar';

function getMiniCountdown(targetMs: number): string {
  const diff = targetMs - Date.now();
  if (diff <= 0) return eventConfig.dateTime.startedMessage;
  const d = Math.floor(diff / 86400000);
  const h = Math.floor((diff / 3600000) % 24);
  const m = Math.floor((diff / 60000) % 60);
  const s = Math.floor((diff / 1000) % 60);
  return `Còn ${d} ngày · ${String(h).padStart(2, '0')}:${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
}

export const GoldenTicket: React.FC = () => {
  const { invitation } = eventConfig;
  const targetMs = new Date(eventConfig.dateTime.startIso).getTime();
  const [countdownText, setCountdownText] = useState(() =>
    getMiniCountdown(targetMs)
  );
  const [calendarOpen, setCalendarOpen] = useState(false);

  useEffect(() => {
    const id = window.setInterval(() => {
      setCountdownText(getMiniCountdown(targetMs));
    }, 1000);
    return () => clearInterval(id);
  }, [targetMs]);

  return (
    <section
      id="ticket"
      className="obsidian-stage relative border-t border-[#10B981]/15 py-16 sm:py-24 px-4 sm:px-8 text-[#13302A]"
    >
      <motion.div
        className="mx-auto max-w-5xl"
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.7 }}
      >
        {/* Bright Pearl White & Blush-Mint VIP Event Ticket */}
        <div className="relative overflow-hidden rounded-3xl border border-[#F472B6]/35 bg-white shadow-[0_24px_70px_rgba(16,185,129,0.14)]">
          {/* Top Theme Shimmer Bar */}
          <div className="btn-theme-gradient h-1.5 w-full" />

          {/* Physical Ticket Cutout Notches on Desktop */}
          <span className="pointer-events-none absolute -left-3.5 top-1/2 hidden h-7 w-7 -translate-y-1/2 rounded-full border border-[#F472B6]/30 bg-[#FFF5F9] md:block" />
          <span className="pointer-events-none absolute -right-3.5 top-1/2 hidden h-7 w-7 -translate-y-1/2 rounded-full border border-[#34D399]/35 bg-[#ECFDF5] md:block" />

          <div className="grid grid-cols-1 md:grid-cols-12">
            {/* Main Ticket Body */}
            <div className="p-6 sm:p-10 md:col-span-9 md:border-r md:border-dashed md:border-[#10B981]/30">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <span className="text-[11px] font-bold uppercase tracking-[0.26em] text-[#BE185D]">
                  VIP Invitation · {invitation.salutation}
                </span>
                <span className="inline-flex items-center gap-1.5 whitespace-nowrap rounded-full bg-[#ECFDF5] px-3.5 py-1 text-[11px] font-bold tabular-nums text-[#047857] ring-1 ring-[#10B981]/30">
                  <Sparkles className="h-3 w-3 shrink-0 text-[#10B981]" />
                  {countdownText}
                </span>
              </div>

              <h2 className="text-liquid-gold mt-3.5 py-1 font-editorial text-2xl font-bold leading-[1.24] tracking-[0.04em] sm:text-4xl">
                {invitation.guestGroup}
              </h2>

              <p className="mt-3 max-w-2xl text-sm leading-[1.75] text-[#3D5B53] sm:text-[15px]">
                {invitation.message}
              </p>

              {/* Details Grid */}
              <div className="mt-7 grid grid-cols-1 gap-3.5 border-y border-[#13302A]/10 py-6 sm:grid-cols-2 sm:gap-4">
                <div className="flex items-start gap-3.5 rounded-2xl bg-[#FFF7FA] p-3.5">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#FCE7F3] text-[#DB2777]">
                    <Calendar className="h-4 w-4" />
                  </div>
                  <div>
                    <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-[#6B867E]">
                      Ngày tổ chức
                    </p>
                    <p className="mt-1 font-editorial text-xl font-bold text-[#13302A]">
                      {invitation.dateDisplay}
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3.5 rounded-2xl bg-[#F0FDF9] p-3.5">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#ECFDF5] text-[#059669]">
                    <Clock className="h-4 w-4" />
                  </div>
                  <div>
                    <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-[#6B867E]">
                      Thời gian
                    </p>
                    <p className="mt-1 font-editorial text-xl font-bold text-[#13302A]">
                      {invitation.timeDisplay}
                    </p>
                    <p className="text-xs text-[#5B756D]">
                      Múi giờ Việt Nam (GMT+7)
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3.5 rounded-2xl bg-[#FFFBF5] p-3.5">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#FFF7ED] text-[#EA580C]">
                    <MapPin className="h-4 w-4" />
                  </div>
                  <div>
                    <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-[#6B867E]">
                      Địa điểm
                    </p>
                    <p className="mt-1 font-editorial text-xl font-bold text-[#13302A]">
                      {invitation.venueName}
                    </p>
                    <p className="mt-0.5 text-xs text-[#5B756D]">
                      {invitation.venueAddress}
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3.5 rounded-2xl bg-[#F5FAFF] p-3.5">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#F0F9FF] text-[#0284C7]">
                    <Shirt className="h-4 w-4" />
                  </div>
                  <div>
                    <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-[#6B867E]">
                      Dress Code
                    </p>
                    <p className="mt-1 font-editorial text-xl font-bold text-[#13302A]">
                      {invitation.dressCode}
                    </p>
                    {invitation.dressCodeColors.length > 0 ? (
                      <div className="mt-2.5 flex items-center gap-2">
                        {invitation.dressCodeColors.map((c) => (
                          <span
                            key={c.name}
                            title={c.name}
                            className="h-5 w-5 rounded-full border border-[#13302A]/15 shadow-xs"
                            style={{ backgroundColor: c.hex }}
                          />
                        ))}
                      </div>
                    ) : (
                      <p className="mt-0.5 text-xs text-[#5B756D]">
                        Cứ mặc trang phục bạn thấy thoải mái và tự tin nhất nhé!
                      </p>
                    )}
                  </div>
                </div>
              </div>

              {/* Ticket Actions */}
              <div className="mt-7 flex flex-wrap items-center gap-3">
                {invitation.googleMapsUrl && (
                  <a
                    href={invitation.googleMapsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[48px] w-full items-center justify-center gap-2 rounded-full border-2 border-[#10B981] px-5 py-3 text-xs font-bold uppercase tracking-[0.18em] text-[#047857] transition-colors hover:bg-[#10B981] hover:text-white sm:w-auto"
                  >
                    <Navigation className="h-3.5 w-3.5" />
                    Xem chỉ đường
                  </a>
                )}

                <div className="relative w-full sm:w-auto">
                  <button
                    type="button"
                    onClick={() => setCalendarOpen((v) => !v)}
                    className="btn-theme-gradient inline-flex min-h-[48px] w-full items-center justify-center gap-2 rounded-full px-7 py-3 text-xs font-bold uppercase tracking-[0.18em] text-white shadow-[0_10px_25px_rgba(236,72,153,0.28)] transition-transform hover:scale-[1.02] sm:w-auto"
                  >
                    <CalendarPlus className="h-4 w-4" />
                    Thêm sự kiện vào lịch
                  </button>
                  {calendarOpen && (
                    <div className="absolute bottom-full left-1/2 z-20 mb-2 w-52 -translate-x-1/2 overflow-hidden rounded-xl border border-[#F472B6]/35 bg-white shadow-xl">
                      <a
                        href={getGoogleCalendarUrl()}
                        target="_blank"
                        rel="noopener noreferrer"
                        onClick={() => setCalendarOpen(false)}
                        className="block px-4 py-3 text-xs font-medium text-[#13302A] hover:bg-[#FFF5F9]"
                      >
                        Google Calendar
                      </a>
                      <button
                        type="button"
                        onClick={() => {
                          downloadIcsFile();
                          setCalendarOpen(false);
                        }}
                        className="block w-full border-t border-pink-100 px-4 py-3 text-left text-xs font-medium text-[#13302A] hover:bg-[#ECFDF5]"
                      >
                        Apple / Outlook (.ics)
                      </button>
                    </div>
                  )}
                </div>
              </div>
            </div>

            {/* Right Fresh Mint-Blush VIP Ticket Stub */}
            <div className="flex flex-row items-center justify-between border-t border-dashed border-[#10B981]/30 bg-gradient-to-b from-[#FFF5F9] to-[#ECFDF5] px-6 py-5 md:col-span-3 md:flex-col md:justify-between md:border-t-0 md:py-10">
              <div className="text-left md:text-center">
                <p className="text-[10px] font-bold uppercase tracking-[0.3em] text-[#DB2777]">
                  Admit One
                </p>
                <p className="text-liquid-gold mt-1 font-editorial text-4xl font-bold tracking-[0.15em]">
                  {eventConfig.envelope.sealText}
                </p>
                <p className="mt-1 text-[10px] font-semibold uppercase tracking-[0.22em] text-[#047857]">
                  08 · 01 · 2027
                </p>
              </div>

              {/* Minimalist Emerald Barcode */}
              <div className="flex flex-col items-end md:items-center">
                <div
                  className="flex h-10 items-stretch gap-[2.5px] opacity-80"
                  aria-hidden="true"
                >
                  {[2, 1, 3, 1, 2, 4, 1, 2, 1, 3, 2, 1, 2, 3, 1, 2].map(
                    (w, idx) => (
                      <span
                        key={idx}
                        className={idx % 3 === 0 ? 'bg-[#EC4899]' : 'bg-[#059669]'}
                        style={{ width: `${w}px` }}
                      />
                    )
                  )}
                </div>
                <span className="mt-2 font-mono text-[9px] font-semibold tracking-[0.24em] text-[#047857]">
                  TOU-2027-0108
                </span>
              </div>
            </div>
          </div>
        </div>
      </motion.div>
    </section>
  );
};
