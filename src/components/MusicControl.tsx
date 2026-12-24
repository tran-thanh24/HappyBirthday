import React from 'react';
import { Volume2, VolumeX } from 'lucide-react';
import { eventConfig } from '../config/event.config';

interface MusicControlProps {
  isPlaying: boolean;
  onToggle: () => void;
}

export const MusicControl: React.FC<MusicControlProps> = ({
  isPlaying,
  onToggle,
}) => {
  return (
    <button
      type="button"
      onClick={onToggle}
      aria-label={isPlaying ? 'Tắt nhạc nền' : 'Bật nhạc nền'}
      title={
        isPlaying
          ? `Đang phát: ${eventConfig.audio.trackTitle} — Nhấn để tắt`
          : 'Bật nhạc nền'
      }
      className="fixed bottom-5 right-5 z-40 inline-flex items-center gap-2.5 rounded-full border border-[#F472B6]/45 bg-white/92 px-4 py-2.5 text-xs font-semibold text-[#13302A] shadow-[0_10px_28px_rgba(236,72,153,0.2)] backdrop-blur-md transition-all duration-200 hover:border-[#10B981] hover:bg-[#ECFDF5] active:scale-95"
    >
      {isPlaying ? (
        <>
          <div
            className="flex h-3.5 items-end gap-[2.5px]"
            aria-hidden="true"
          >
            <span className="animate-eq-1 h-full w-[2.5px] origin-bottom rounded-full bg-[#EC4899]" />
            <span className="animate-eq-2 h-full w-[2.5px] origin-bottom rounded-full bg-[#10B981]" />
            <span className="animate-eq-3 h-full w-[2.5px] origin-bottom rounded-full bg-[#EC4899]" />
          </div>
          <span className="hidden sm:inline text-[#047857]">Đang phát</span>
          <Volume2 className="h-3.5 w-3.5 text-[#EC4899]" />
        </>
      ) : (
        <>
          <VolumeX className="h-3.5 w-3.5 text-[#64748B]" />
          <span className="hidden sm:inline text-[#334155]">Bật nhạc</span>
        </>
      )}
    </button>
  );
};
