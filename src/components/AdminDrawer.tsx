import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Download, Users, MessageSquareHeart, RefreshCw } from 'lucide-react';
import {
  fetchRsvps,
  fetchWishes,
  isSupabaseConfigured,
} from '../lib/supabase';
import type { RsvpEntry, WishEntry } from '../types';

interface AdminDrawerProps {
  open: boolean;
  onClose: () => void;
}

export const AdminDrawer: React.FC<AdminDrawerProps> = ({ open, onClose }) => {
  const [tab, setTab] = useState<'rsvp' | 'wishes'>('rsvp');
  const [rsvps, setRsvps] = useState<RsvpEntry[]>([]);
  const [wishes, setWishes] = useState<WishEntry[]>([]);
  const [loading, setLoading] = useState(false);

  const loadData = async () => {
    setLoading(true);
    const [rsvpRes, wishRes] = await Promise.all([fetchRsvps(), fetchWishes()]);
    setRsvps(rsvpRes.data);
    setWishes(wishRes.data);
    setLoading(false);
  };

  useEffect(() => {
    if (open) {
      void loadData();
    }
  }, [open]);

  const attendingList = rsvps.filter((r) => r.attending);
  const totalGuests = attendingList.reduce((acc, r) => acc + r.guest_count, 0);

  const exportCsv = () => {
    const isRsvp = tab === 'rsvp';
    const headers = isRsvp
      ? ['Họ và tên', 'Phòng ban', 'Tham dự', 'Số người', 'Ghi chú', 'Thời gian']
      : ['Người gửi', 'Gửi tới', 'Lời chúc', 'Thời gian'];

    const rows = isRsvp
      ? rsvps.map((r) => [
          r.full_name,
          r.department,
          r.attending ? 'Có' : 'Không',
          String(r.guest_count),
          r.note,
          r.created_at,
        ])
      : wishes.map((w) => [
          w.sender_name,
          w.recipient_label,
          w.message,
          w.created_at,
        ]);

    const csv =
      '\uFEFF' +
      [headers, ...rows]
        .map((row) =>
          row.map((cell) => `"${String(cell || '').replace(/"/g, '""')}"`).join(',')
        )
        .join('\n');

    const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = isRsvp ? 'four-of-us-rsvps.csv' : 'four-of-us-wishes.csv';
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          className="fixed inset-0 z-50 flex justify-end bg-[#1D050C]/70 backdrop-blur-xs"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          role="dialog"
          aria-modal="true"
          aria-label="Trang quản trị Ban Tổ Chức"
        >
          <motion.div
            className="paper-texture flex h-full w-full max-w-2xl flex-col shadow-2xl"
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
            onClick={(e) => e.stopPropagation()}
          >
            {/* Header */}
            <div className="flex items-center justify-between border-b border-[#D4B07A]/45 bg-[#3A0B18] px-6 py-5 text-[#FAF6F0]">
              <div>
                <p className="text-[10px] uppercase tracking-[0.28em] text-[#E8CFA6]">
                  Ban Tổ Chức ·{' '}
                  {isSupabaseConfigured ? 'Supabase Live' : 'Dữ liệu cục bộ'}
                </p>
                <h2 className="mt-1 font-editorial text-2xl font-medium">
                  Theo Dõi RSVP & Sổ Lưu Bút
                </h2>
              </div>
              <button
                type="button"
                onClick={onClose}
                aria-label="Đóng bảng quản trị"
                className="flex h-9 w-9 items-center justify-center rounded-full border border-[#E8CFA6]/35 text-[#FAF6F0] hover:bg-[#FAF6F0]/15"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            {/* Summary KPIs */}
            <div className="grid grid-cols-3 gap-3 border-b border-[#D4B07A]/35 bg-white/60 px-6 py-4">
              <div className="rounded-xl border border-[#D4B07A]/40 bg-white p-3 text-center">
                <p className="text-[11px] uppercase tracking-wider text-[#6B5358]">
                  Phản hồi RSVP
                </p>
                <p className="mt-1 font-editorial text-2xl font-semibold text-[#64172B]">
                  {rsvps.length}
                </p>
              </div>
              <div className="rounded-xl border border-[#D4B07A]/40 bg-white p-3 text-center">
                <p className="text-[11px] uppercase tracking-wider text-[#6B5358]">
                  Tổng khách dự
                </p>
                <p className="mt-1 font-editorial text-2xl font-semibold text-[#64172B]">
                  {totalGuests}
                </p>
              </div>
              <div className="rounded-xl border border-[#D4B07A]/40 bg-white p-3 text-center">
                <p className="text-[11px] uppercase tracking-wider text-[#6B5358]">
                  Lời chúc
                </p>
                <p className="mt-1 font-editorial text-2xl font-semibold text-[#64172B]">
                  {wishes.length}
                </p>
              </div>
            </div>

            {/* Toolbar */}
            <div className="flex flex-wrap items-center justify-between gap-3 px-6 py-3.5">
              <div className="flex gap-2">
                <button
                  type="button"
                  onClick={() => setTab('rsvp')}
                  className={`inline-flex items-center gap-1.5 rounded-full px-4 py-1.5 text-xs font-medium ${
                    tab === 'rsvp'
                      ? 'bg-[#64172B] text-[#FAF6F0]'
                      : 'border border-[#D4B07A]/60 bg-white text-[#5A4348]'
                  }`}
                >
                  <Users className="h-3.5 w-3.5" />
                  RSVP ({rsvps.length})
                </button>
                <button
                  type="button"
                  onClick={() => setTab('wishes')}
                  className={`inline-flex items-center gap-1.5 rounded-full px-4 py-1.5 text-xs font-medium ${
                    tab === 'wishes'
                      ? 'bg-[#64172B] text-[#FAF6F0]'
                      : 'border border-[#D4B07A]/60 bg-white text-[#5A4348]'
                  }`}
                >
                  <MessageSquareHeart className="h-3.5 w-3.5" />
                  Lời chúc ({wishes.length})
                </button>
              </div>

              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={loadData}
                  className="inline-flex items-center gap-1.5 rounded-full border border-[#D4B07A]/60 bg-white px-3 py-1.5 text-xs text-[#5A4348] hover:border-[#64172B]"
                >
                  <RefreshCw className={`h-3.5 w-3.5 ${loading ? 'animate-spin' : ''}`} />
                  Làm mới
                </button>
                <button
                  type="button"
                  onClick={exportCsv}
                  className="inline-flex items-center gap-1.5 rounded-full bg-[#64172B] px-3.5 py-1.5 text-xs text-[#FAF6F0] hover:bg-[#4D1020]"
                >
                  <Download className="h-3.5 w-3.5" />
                  Xuất CSV
                </button>
              </div>
            </div>

            {/* List */}
            <div className="flex-1 overflow-y-auto px-6 pb-8">
              {tab === 'rsvp' ? (
                rsvps.length === 0 ? (
                  <p className="py-12 text-center text-sm text-[#7A6267]">
                    Chưa có phản hồi RSVP nào.
                  </p>
                ) : (
                  <div className="space-y-3">
                    {rsvps.map((item) => (
                      <div
                        key={item.id}
                        className="rounded-xl border border-[#D4B07A]/40 bg-white p-4"
                      >
                        <div className="flex items-center justify-between gap-2">
                          <div>
                            <p className="font-semibold text-[#241418]">
                              {item.full_name}
                            </p>
                            <p className="text-xs text-[#6B5358]">
                              {item.department}
                            </p>
                          </div>
                          <span
                            className={`rounded-full px-3 py-1 text-xs font-medium ${
                              item.attending
                                ? 'bg-emerald-50 text-emerald-800'
                                : 'bg-stone-100 text-stone-600'
                            }`}
                          >
                            {item.attending
                              ? `Tham dự · ${item.guest_count} khách`
                              : 'Không tham dự'}
                          </span>
                        </div>
                        {item.note && (
                          <p className="mt-2 text-xs italic text-[#5A4348]">
                            Ghi chú: {item.note}
                          </p>
                        )}
                      </div>
                    ))}
                  </div>
                )
              ) : (
                <div className="space-y-3">
                  {wishes.map((w) => (
                    <div
                      key={w.id}
                      className="rounded-xl border border-[#D4B07A]/40 bg-white p-4"
                    >
                      <div className="flex items-center justify-between gap-2">
                        <p className="font-semibold text-[#241418]">
                          {w.sender_name}
                        </p>
                        <span className="rounded-full bg-[#64172B]/10 px-2.5 py-0.5 text-[11px] text-[#64172B]">
                          {w.recipient_label}
                        </span>
                      </div>
                      <p className="mt-2 text-xs leading-relaxed text-[#4F3B40]">
                        {w.message}
                      </p>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
