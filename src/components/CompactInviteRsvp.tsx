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

export const CompactInviteRsvp: React.FC = () => {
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
      id="invite"
      className="relative bg-[#F2E8DC] py-14 sm:py-28 px-4 sm:px-8"
    >
      <motion.div
        className="mx-auto max-w-3xl"
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.7 }}
      >
        {/* Tactile Luxury Cotton Paper Invitation Card */}
        <div className="paper-texture rounded-2xl border border-[#D4B07A]/60 p-3 shadow-[0_24px_65px_rgba(58,11,24,0.12)] sm:rounded-3xl sm:p-7">
          <div className="relative rounded-xl border border-[#64172B]/20 px-4 py-8 sm:rounded-2xl sm:px-12 sm:py-14">
            {/* Corner ornaments */}
            <span className="pointer-events-none absolute left-3.5 top-3.5 h-5 w-5 border-l-2 border-t-2 border-[#D4B07A]" />
            <span className="pointer-events-none absolute right-3.5 top-3.5 h-5 w-5 border-r-2 border-t-2 border-[#D4B07A]" />
            <span className="pointer-events-none absolute bottom-3.5 left-3.5 h-5 w-5 border-b-2 border-l-2 border-[#D4B07A]" />
            <span className="pointer-events-none absolute bottom-3.5 right-3.5 h-5 w-5 border-b-2 border-r-2 border-[#D4B07A]" />

            {/* Header */}
            <div className="flex flex-col items-center text-center">
              <span className="inline-flex items-center gap-1.5 whitespace-nowrap rounded-full bg-[#64172B] px-4 py-1.5 text-[11px] font-medium tabular-nums text-[#E8CFA6] shadow-xs">
                <Sparkles className="h-3.5 w-3.5 shrink-0" />
                {countdownText}
              </span>

              <p className="mt-7 font-editorial text-2xl italic text-[#64172B] sm:text-3xl">
                {invitation.salutation}
              </p>

              <h2 className="mt-2.5 font-editorial text-[22px] font-semibold leading-[1.25] tracking-[0.06em] text-[#241418] sm:text-4xl sm:tracking-[0.1em]">
                {invitation.guestGroup}
              </h2>

              <div className="my-4 h-px w-14 bg-[#D4B07A] sm:my-5 sm:w-16" />

              <p className="max-w-lg text-sm leading-relaxed text-[#4F3B40] sm:text-base">
                {invitation.message}
              </p>
            </div>

            {/* Event Details Grid */}
            <div className="mt-8 grid grid-cols-1 gap-5 border-y border-[#D4B07A]/40 py-6 sm:mt-10 sm:grid-cols-2 sm:gap-8 sm:py-8">
              <div className="flex items-start gap-3.5">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#64172B]/8 text-[#64172B]">
                  <Calendar className="h-4 w-4" />
                </div>
                <div>
                  <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#8B6B52]">
                    Ngày tổ chức
                  </p>
                  <p className="mt-1 font-editorial text-xl font-semibold leading-snug text-[#241418]">
                    {invitation.dateDisplay}
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3.5">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#64172B]/8 text-[#64172B]">
                  <Clock className="h-4 w-4" />
                </div>
                <div>
                  <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#8B6B52]">
                    Thời gian
                  </p>
                  <p className="mt-1 font-editorial text-xl font-semibold text-[#241418]">
                    {invitation.timeDisplay}
                  </p>
                  <p className="mt-0.5 text-xs text-[#6B5358]">
                    Múi giờ Việt Nam (GMT+7)
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3.5">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#64172B]/8 text-[#64172B]">
                  <MapPin className="h-4 w-4" />
                </div>
                <div>
                  <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#8B6B52]">
                    Địa điểm
                  </p>
                  <p className="mt-1 font-editorial text-xl font-semibold text-[#241418]">
                    {invitation.venueName}
                  </p>
                  <p className="mt-0.5 text-xs leading-relaxed text-[#5A4348]">
                    {invitation.venueAddress}
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3.5">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#64172B]/8 text-[#64172B]">
                  <Shirt className="h-4 w-4" />
                </div>
                <div>
                  <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#8B6B52]">
                    Dress Code
                  </p>
                  <p className="mt-1 text-sm font-medium leading-snug text-[#241418]">
                    {invitation.dressCode}
                  </p>
                  <div className="mt-2.5 flex items-center gap-2">
                    {invitation.dressCodeColors.map((c) => (
                      <span
                        key={c.name}
                        title={c.name}
                        className="h-5 w-5 rounded-full border border-[#241418]/15 shadow-xs"
                        style={{ backgroundColor: c.hex }}
                      />
                    ))}
                  </div>
                </div>
              </div>
            </div>

            {/* Clean Footer Actions */}
            <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
              {invitation.googleMapsUrl && (
                <a
                  href={invitation.googleMapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-full border border-[#64172B]/30 bg-white px-5 py-3 text-xs font-medium uppercase tracking-[0.16em] text-[#64172B] transition-colors hover:bg-[#64172B] hover:text-[#FAF6F0]"
                >
                  <Navigation className="h-3.5 w-3.5" />
                  Xem chỉ đường
                </a>
              )}

              <div className="relative w-full sm:w-auto">
                <button
                  type="button"
                  onClick={() => setCalendarOpen((v) => !v)}
                  className="inline-flex min-h-[48px] w-full items-center justify-center gap-2 rounded-full bg-[#64172B] px-6 py-3 text-xs font-medium uppercase tracking-[0.18em] text-[#FAF6F0] shadow-md transition-colors hover:bg-[#4B0F20] sm:w-auto"
                >
                  <CalendarPlus className="h-4 w-4 text-[#E8CFA6]" />
                  Thêm sự kiện vào lịch
                </button>
                {calendarOpen && (
                  <div className="absolute bottom-full left-1/2 z-20 mb-2 w-52 -translate-x-1/2 overflow-hidden rounded-xl border border-[#D4B07A]/60 bg-white shadow-xl">
                    <a
                      href={getGoogleCalendarUrl()}
                      target="_blank"
                      rel="noopener noreferrer"
                      onClick={() => setCalendarOpen(false)}
                      className="block px-4 py-3 text-xs font-medium text-[#241418] hover:bg-[#FAF6F0]"
                    >
                      Google Calendar
                    </a>
                    <button
                      type="button"
                      onClick={() => {
                        downloadIcsFile();
                        setCalendarOpen(false);
                      }}
                      className="block w-full border-t border-[#F2E8DC] px-4 py-3 text-left text-xs font-medium text-[#241418] hover:bg-[#FAF6F0]"
                    >
                      Apple / Outlook (.ics)
                    </button>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </motion.div>
    </section>
  );
};
