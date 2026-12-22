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
      className="fixed bottom-5 right-5 z-40 inline-flex items-center gap-2.5 rounded-full border border-[#E8CFA6]/65 bg-[#3A0B18]/90 px-4 py-2.5 text-xs font-medium text-[#FAF6F0] shadow-[0_10px_28px_rgba(33,6,14,0.45)] backdrop-blur-md transition-all duration-300 hover:border-[#E8CFA6] hover:bg-[#64172B] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E8CFA6] active:scale-95"
    >
      {isPlaying ? (
        <>
          <div
            className="flex h-3.5 items-end gap-[2.5px]"
            aria-hidden="true"
          >
            <span className="animate-eq-1 h-full w-[2.5px] origin-bottom rounded-full bg-[#E8CFA6]" />
            <span className="animate-eq-2 h-full w-[2.5px] origin-bottom rounded-full bg-[#E8CFA6]" />
            <span className="animate-eq-3 h-full w-[2.5px] origin-bottom rounded-full bg-[#E8CFA6]" />
          </div>
          <span className="hidden sm:inline">Nhạc nền</span>
          <Volume2 className="h-3.5 w-3.5 text-[#E8CFA6]" />
        </>
      ) : (
        <>
          <VolumeX className="h-3.5 w-3.5 text-[#E8CFA6]/75" />
          <span className="hidden sm:inline text-[#FAF6F0]/80">Bật nhạc</span>
        </>
      )}
    </button>
  );
};
