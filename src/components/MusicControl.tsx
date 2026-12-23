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
      className="fixed bottom-5 right-5 z-40 inline-flex items-center gap-2.5 rounded-full border border-[#F5D08A]/55 bg-[#0D0D12]/90 px-4 py-2.5 text-xs font-medium text-[#F8F5F0] shadow-[0_12px_32px_rgba(0,0,0,0.65)] backdrop-blur-md transition-all duration-200 hover:border-[#FF2E63] hover:bg-[#171520] active:scale-95"
    >
      {isPlaying ? (
        <>
          <div
            className="flex h-3.5 items-end gap-[2.5px]"
            aria-hidden="true"
          >
            <span className="animate-eq-1 h-full w-[2.5px] origin-bottom rounded-full bg-[#F5D08A]" />
            <span className="animate-eq-2 h-full w-[2.5px] origin-bottom rounded-full bg-[#FF2E63]" />
            <span className="animate-eq-3 h-full w-[2.5px] origin-bottom rounded-full bg-[#F5D08A]" />
          </div>
          <span className="hidden sm:inline text-[#F5D08A]">Đang phát</span>
          <Volume2 className="h-3.5 w-3.5 text-[#F5D08A]" />
        </>
      ) : (
        <>
          <VolumeX className="h-3.5 w-3.5 text-[#F8F5F0]/65" />
          <span className="hidden sm:inline text-[#F8F5F0]/80">Bật nhạc</span>
        </>
      )}
    </button>
  );
};
