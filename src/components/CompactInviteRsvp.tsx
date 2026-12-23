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
      className="relative bg-gradient-to-b from-[#FDF2F8] to-[#FFF7ED] py-14 sm:py-24 px-4 sm:px-8"
    >
      <motion.div
        className="mx-auto max-w-3xl"
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.7 }}
      >
        {/* Vibrant Electric Sunset Party Pass Card */}
        <div className="overflow-hidden rounded-3xl border-2 border-[#EC4899]/25 bg-white shadow-[0_24px_65px_rgba(190,24,93,0.16)]">
          {/* Electric Magenta-Orange-Violet Header Banner */}
          <div className="velvet-backdrop px-6 py-8 text-center text-white sm:px-10 sm:py-10">
            <span className="inline-flex items-center gap-1.5 whitespace-nowrap rounded-full bg-[#FACC15] px-4 py-1.5 text-[11px] font-bold tabular-nums text-[#1E1028] shadow-md">
              <Sparkles className="h-3.5 w-3.5 shrink-0" />
              {countdownText}
            </span>

            <p className="mt-5 text-xs font-bold uppercase tracking-[0.28em] text-[#FEF08A]">
              {invitation.salutation}
            </p>

            <h2 className="mt-2 font-editorial text-[26px] font-bold leading-[1.2] tracking-[0.06em] text-white sm:text-4xl">
              {invitation.guestGroup}
            </h2>

            <p className="mx-auto mt-3 max-w-lg text-sm leading-relaxed text-white/90">
              {invitation.message}
            </p>
          </div>

          {/* Crisp Details Body */}
          <div className="px-5 py-8 sm:px-10 sm:py-10">
            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 sm:gap-6">
              <div className="flex items-start gap-3.5 rounded-2xl bg-[#FDF2F8] p-4">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#EC4899] text-white shadow-sm">
                  <Calendar className="h-4 w-4" />
                </div>
                <div>
                  <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-[#BE185D]">
                    Ngày tổ chức
                  </p>
                  <p className="mt-1 font-editorial text-xl font-bold leading-snug text-[#1E1028]">
                    {invitation.dateDisplay}
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3.5 rounded-2xl bg-[#FFF7ED] p-4">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#F97316] text-white shadow-sm">
                  <Clock className="h-4 w-4" />
                </div>
                <div>
                  <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-[#EA580C]">
                    Thời gian
                  </p>
                  <p className="mt-1 font-editorial text-xl font-bold text-[#1E1028]">
                    {invitation.timeDisplay}
                  </p>
                  <p className="mt-0.5 text-xs text-[#6B4E7A]">
                    Múi giờ Việt Nam (GMT+7)
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3.5 rounded-2xl bg-[#F5F3FF] p-4">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#7C3AED] text-white shadow-sm">
                  <MapPin className="h-4 w-4" />
                </div>
                <div>
                  <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-[#6D28D9]">
                    Địa điểm
                  </p>
                  <p className="mt-1 font-editorial text-xl font-bold text-[#1E1028]">
                    {invitation.venueName}
                  </p>
                  <p className="mt-0.5 text-xs leading-relaxed text-[#5B4568]">
                    {invitation.venueAddress}
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3.5 rounded-2xl bg-[#FEFCE8] p-4">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#EAB308] text-[#1E1028] shadow-sm">
                  <Shirt className="h-4 w-4" />
                </div>
                <div>
                  <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-[#A16207]">
                    Dress Code
                  </p>
                  <p className="mt-1 text-xs font-semibold leading-snug text-[#1E1028]">
                    {invitation.dressCode}
                  </p>
                  <div className="mt-2.5 flex items-center gap-2">
                    {invitation.dressCodeColors.map((c) => (
                      <span
                        key={c.name}
                        title={c.name}
                        className="h-5 w-5 rounded-full border border-black/10 shadow-xs"
                        style={{ backgroundColor: c.hex }}
                      />
                    ))}
                  </div>
                </div>
              </div>
            </div>

            {/* Clean Action Buttons */}
            <div className="mt-7 flex flex-wrap items-center justify-center gap-3">
              {invitation.googleMapsUrl && (
                <a
                  href={invitation.googleMapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[48px] w-full items-center justify-center gap-2 rounded-full border-2 border-[#BE185D] px-5 py-3 text-xs font-bold uppercase tracking-[0.16em] text-[#BE185D] transition-colors hover:bg-[#BE185D] hover:text-white sm:w-auto"
                >
                  <Navigation className="h-3.5 w-3.5" />
                  Xem chỉ đường
                </a>
              )}

              <div className="relative w-full sm:w-auto">
                <button
                  type="button"
                  onClick={() => setCalendarOpen((v) => !v)}
                  className="inline-flex min-h-[48px] w-full items-center justify-center gap-2 rounded-full bg-gradient-to-r from-[#EC4899] via-[#F97316] to-[#EAB308] px-7 py-3 text-xs font-bold uppercase tracking-[0.18em] text-white shadow-[0_10px_25px_rgba(236,72,153,0.4)] transition-transform hover:scale-[1.02] sm:w-auto"
                >
                  <CalendarPlus className="h-4 w-4" />
                  Thêm sự kiện vào lịch
                </button>
                {calendarOpen && (
                  <div className="absolute bottom-full left-1/2 z-20 mb-2 w-52 -translate-x-1/2 overflow-hidden rounded-xl border border-pink-200 bg-white shadow-xl">
                    <a
                      href={getGoogleCalendarUrl()}
                      target="_blank"
                      rel="noopener noreferrer"
                      onClick={() => setCalendarOpen(false)}
                      className="block px-4 py-3 text-xs font-medium text-[#1E1028] hover:bg-pink-50"
                    >
                      Google Calendar
                    </a>
                    <button
                      type="button"
                      onClick={() => {
                        downloadIcsFile();
                        setCalendarOpen(false);
                      }}
                      className="block w-full border-t border-pink-100 px-4 py-3 text-left text-xs font-medium text-[#1E1028] hover:bg-pink-50"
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
