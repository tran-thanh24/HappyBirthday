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
      className="obsidian-stage relative border-t border-white/10 py-20 sm:py-28 px-4 sm:px-8 text-[#F8F5F0]"
    >
      <motion.div
        className="mx-auto max-w-4xl"
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.7 }}
      >
        {/* Metallic Black & Liquid Gold VIP Gala Ticket */}
        <div className="relative overflow-hidden rounded-3xl border border-[#F5D08A]/45 bg-gradient-to-br from-[#16151F] via-[#0E0D14] to-[#171219] shadow-[0_30px_90px_rgba(0,0,0,0.75)]">
          {/* Top Metallic Shimmer Line */}
          <div className="h-1 w-full bg-gradient-to-r from-[#FF2E63] via-[#F5D08A] to-[#FF2E63]" />

          {/* Physical Ticket Cutout Notches on Desktop */}
          <span className="pointer-events-none absolute -left-3.5 top-1/2 hidden h-7 w-7 -translate-y-1/2 rounded-full border border-[#F5D08A]/35 bg-[#07070A] md:block" />
          <span className="pointer-events-none absolute -right-3.5 top-1/2 hidden h-7 w-7 -translate-y-1/2 rounded-full border border-[#F5D08A]/35 bg-[#07070A] md:block" />

          <div className="grid grid-cols-1 md:grid-cols-12">
            {/* Main Ticket Body */}
            <div className="p-6 sm:p-10 md:col-span-9 md:border-r md:border-dashed md:border-[#F5D08A]/30">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <span className="text-[10px] font-semibold uppercase tracking-[0.34em] text-[#FF2E63]">
                  VIP Invitation · {invitation.salutation}
                </span>
                <span className="inline-flex items-center gap-1.5 whitespace-nowrap rounded-full border border-[#F5D08A]/40 bg-[#F5D08A]/12 px-3.5 py-1 text-[11px] font-medium tabular-nums text-[#F5D08A]">
                  <Sparkles className="h-3 w-3 shrink-0" />
                  {countdownText}
                </span>
              </div>

              <h2 className="text-liquid-gold mt-4 py-1 font-editorial text-3xl font-semibold leading-[1.2] tracking-[0.06em] sm:text-4xl">
                {invitation.guestGroup}
              </h2>

              <p className="mt-2.5 max-w-xl text-sm leading-relaxed text-[#F8F5F0]/75">
                {invitation.message}
              </p>

              {/* Details Grid */}
              <div className="mt-8 grid grid-cols-1 gap-4 border-y border-white/10 py-6 sm:grid-cols-2 sm:gap-6">
                <div className="flex items-start gap-3.5">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-[#F5D08A]/30 bg-[#F5D08A]/10 text-[#F5D08A]">
                    <Calendar className="h-4 w-4" />
                  </div>
                  <div>
                    <p className="text-[10px] font-semibold uppercase tracking-[0.22em] text-[#F8F5F0]/50">
                      Ngày tổ chức
                    </p>
                    <p className="mt-1 font-editorial text-xl font-medium text-[#F8F5F0]">
                      {invitation.dateDisplay}
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3.5">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-[#FF2E63]/35 bg-[#FF2E63]/12 text-[#FF2E63]">
                    <Clock className="h-4 w-4" />
                  </div>
                  <div>
                    <p className="text-[10px] font-semibold uppercase tracking-[0.22em] text-[#F8F5F0]/50">
                      Thời gian
                    </p>
                    <p className="mt-1 font-editorial text-xl font-medium text-[#F8F5F0]">
                      {invitation.timeDisplay}
                    </p>
                    <p className="text-xs text-[#F8F5F0]/55">
                      Múi giờ Việt Nam (GMT+7)
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3.5">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-[#C084FC]/35 bg-[#C084FC]/12 text-[#C084FC]">
                    <MapPin className="h-4 w-4" />
                  </div>
                  <div>
                    <p className="text-[10px] font-semibold uppercase tracking-[0.22em] text-[#F8F5F0]/50">
                      Địa điểm
                    </p>
                    <p className="mt-1 font-editorial text-xl font-medium text-[#F8F5F0]">
                      {invitation.venueName}
                    </p>
                    <p className="mt-0.5 text-xs text-[#F8F5F0]/60">
                      {invitation.venueAddress}
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3.5">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-[#38BDF8]/35 bg-[#38BDF8]/12 text-[#38BDF8]">
                    <Shirt className="h-4 w-4" />
                  </div>
                  <div>
                    <p className="text-[10px] font-semibold uppercase tracking-[0.22em] text-[#F8F5F0]/50">
                      Dress Code
                    </p>
                    <p className="mt-1 text-xs font-medium text-[#F8F5F0]/90">
                      {invitation.dressCode}
                    </p>
                    <div className="mt-2.5 flex items-center gap-2">
                      {invitation.dressCodeColors.map((c) => (
                        <span
                          key={c.name}
                          title={c.name}
                          className="h-4 w-4 rounded-full border border-white/30"
                          style={{ backgroundColor: c.hex }}
                        />
                      ))}
                    </div>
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
                    className="inline-flex min-h-[48px] w-full items-center justify-center gap-2 rounded-full border border-[#F5D08A]/50 px-5 py-3 text-xs font-semibold uppercase tracking-[0.18em] text-[#F5D08A] transition-colors hover:bg-[#F5D08A] hover:text-[#07070A] sm:w-auto"
                  >
                    <Navigation className="h-3.5 w-3.5" />
                    Xem chỉ đường
                  </a>
                )}

                <div className="relative w-full sm:w-auto">
                  <button
                    type="button"
                    onClick={() => setCalendarOpen((v) => !v)}
                    className="inline-flex min-h-[48px] w-full items-center justify-center gap-2 rounded-full bg-gradient-to-r from-[#F5D08A] via-[#FDE68A] to-[#D49B42] px-7 py-3 text-xs font-bold uppercase tracking-[0.18em] text-[#07070A] shadow-[0_0_28px_rgba(245,208,138,0.3)] transition-transform hover:scale-[1.02] sm:w-auto"
                  >
                    <CalendarPlus className="h-4 w-4" />
                    Thêm sự kiện vào lịch
                  </button>
                  {calendarOpen && (
                    <div className="absolute bottom-full left-1/2 z-20 mb-2 w-52 -translate-x-1/2 overflow-hidden rounded-xl border border-[#F5D08A]/35 bg-[#14131B] shadow-2xl">
                      <a
                        href={getGoogleCalendarUrl()}
                        target="_blank"
                        rel="noopener noreferrer"
                        onClick={() => setCalendarOpen(false)}
                        className="block px-4 py-3 text-xs font-medium text-[#F8F5F0] hover:bg-white/10"
                      >
                        Google Calendar
                      </a>
                      <button
                        type="button"
                        onClick={() => {
                          downloadIcsFile();
                          setCalendarOpen(false);
                        }}
                        className="block w-full border-t border-white/10 px-4 py-3 text-left text-xs font-medium text-[#F8F5F0] hover:bg-white/10"
                      >
                        Apple / Outlook (.ics)
                      </button>
                    </div>
                  )}
                </div>
              </div>
            </div>

            {/* Right VIP Ticket Stub */}
            <div className="flex flex-row items-center justify-between border-t border-dashed border-[#F5D08A]/30 bg-black/30 px-6 py-5 md:col-span-3 md:flex-col md:justify-between md:border-t-0 md:py-10">
              <div className="text-left md:text-center">
                <p className="text-[10px] font-semibold uppercase tracking-[0.3em] text-[#FF2E63]">
                  Admit One
                </p>
                <p className="text-liquid-gold mt-1 font-editorial text-4xl font-semibold tracking-[0.15em]">
                  IV
                </p>
                <p className="mt-1 text-[10px] uppercase tracking-[0.22em] text-[#F8F5F0]/60">
                  15 · 01 · 2027
                </p>
              </div>

              {/* Minimalist Gold Decorative Barcode */}
              <div className="flex flex-col items-end md:items-center">
                <div
                  className="flex h-10 items-stretch gap-[2.5px] opacity-70"
                  aria-hidden="true"
                >
                  {[2, 1, 3, 1, 2, 4, 1, 2, 1, 3, 2, 1, 2, 3, 1, 2].map(
                    (w, idx) => (
                      <span
                        key={idx}
                        className="bg-[#F5D08A]"
                        style={{ width: `${w}px` }}
                      />
                    )
                  )}
                </div>
                <span className="mt-2 font-mono text-[9px] tracking-[0.26em] text-[#F5D08A]/65">
                  FOU-2027-0115
                </span>
              </div>
            </div>
          </div>
        </div>
      </motion.div>
    </section>
  );
};
