import React from 'react';
import { motion } from 'framer-motion';
import { ArrowUp, Heart } from 'lucide-react';
import { eventConfig } from '../config/event.config';

export const ThankYouSection: React.FC = () => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <section
      id="thank-you"
      className="section-alt-surface relative border-t border-black/8 py-16 sm:py-24 px-4 sm:px-8 text-[#13302A]"
    >
      <motion.div
        initial={{ opacity: 0, y: 22 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.25 }}
        transition={{ duration: 0.7 }}
        className="mx-auto max-w-3xl rounded-3xl border border-[#F472B6]/30 bg-white/85 px-6 py-10 text-center shadow-[0_20px_55px_rgba(236,72,153,0.1)] backdrop-blur-md sm:px-12 sm:py-14"
      >
        <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-gradient-to-br from-[#FCE7F3] to-[#D1FAE5] text-[#EC4899] shadow-xs">
          <Heart className="h-5 w-5 fill-[#EC4899]" />
        </div>

        <p className="mt-5 text-[10px] font-bold uppercase tracking-[0.34em] text-[#059669]">
          Lời Cảm Ơn
        </p>
        <h2 className="mt-2 font-editorial text-3xl font-bold text-[#13302A] sm:text-5xl">
          Cảm Ơn Bạn Đã Chung Vui
        </h2>

        <div className="mx-auto my-5 flex items-center justify-center gap-3">
          <span className="h-px w-12 bg-gradient-to-r from-transparent to-[#F472B6]" />
          <span className="h-2 w-2 rotate-45 bg-[#10B981]" />
          <span className="h-px w-12 bg-gradient-to-l from-transparent to-[#34D399]" />
        </div>

        <p className="mx-auto max-w-xl text-sm leading-[1.85] text-[#3D5B53] sm:text-base">
          Sự hiện diện, những nụ cười rạng rỡ và lời chúc chân thành của bạn
          chính là món quà ý nghĩa nhất dành cho bốn nhân vật chính — Công
          Thành, An Ngân, Hương Giang và Văn Bằng — trong dịp sinh nhật đặc biệt
          này. Cảm ơn bạn đã luôn đồng hành, sẻ chia và cùng nhau tạo nên một
          tập thể thật ấm áp.
        </p>

        <p className="mt-4 font-editorial text-xl italic font-medium text-[#BE185D] sm:text-2xl">
          “Hẹn gặp bạn trong một buổi tối thật trọn vẹn và đáng nhớ!”
        </p>

        <div className="mt-7 flex flex-col items-center gap-4">
          <p className="text-xs font-bold uppercase tracking-[0.26em] text-[#047857]">
            Trân trọng · {eventConfig.eventName}
          </p>

          <button
            type="button"
            onClick={scrollToTop}
            className="inline-flex items-center gap-2 rounded-full border border-[#10B981]/40 bg-[#ECFDF5] px-5 py-2.5 text-xs font-semibold uppercase tracking-[0.16em] text-[#047857] transition-colors hover:bg-[#10B981] hover:text-white"
          >
            <ArrowUp className="h-3.5 w-3.5" />
            Lên đầu trang
          </button>
        </div>
      </motion.div>
    </section>
  );
};
