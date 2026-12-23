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
      className="fixed bottom-5 right-5 z-40 inline-flex items-center gap-2.5 rounded-full border-2 border-[#FEF08A]/80 bg-gradient-to-r from-[#BE185D] to-[#EA580C] px-4 py-2.5 text-xs font-semibold text-white shadow-[0_10px_28px_rgba(190,24,93,0.45)] backdrop-blur-md transition-transform duration-200 hover:scale-105 active:scale-95"
    >
      {isPlaying ? (
        <>
          <div
            className="flex h-3.5 items-end gap-[2.5px]"
            aria-hidden="true"
          >
            <span className="animate-eq-1 h-full w-[2.5px] origin-bottom rounded-full bg-[#FEF08A]" />
            <span className="animate-eq-2 h-full w-[2.5px] origin-bottom rounded-full bg-[#FEF08A]" />
            <span className="animate-eq-3 h-full w-[2.5px] origin-bottom rounded-full bg-[#FEF08A]" />
          </div>
          <span className="hidden sm:inline">Nhạc nền</span>
          <Volume2 className="h-3.5 w-3.5 text-[#FEF08A]" />
        </>
      ) : (
        <>
          <VolumeX className="h-3.5 w-3.5 text-[#FEF08A]" />
          <span className="hidden sm:inline text-white">Bật nhạc</span>
        </>
      )}
    </button>
  );
};
