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
      className="fixed bottom-5 right-5 z-40 inline-flex items-center gap-2.5 rounded-full border border-[#FACC15]/70 bg-[#053B2E]/92 px-4 py-2.5 text-xs font-medium text-[#FFF9F2] shadow-[0_10px_28px_rgba(3,38,30,0.45)] backdrop-blur-md transition-all duration-300 hover:border-[#FF5E3A] hover:bg-[#FF5E3A] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FACC15] active:scale-95"
    >
      {isPlaying ? (
        <>
          <div
            className="flex h-3.5 items-end gap-[2.5px]"
            aria-hidden="true"
          >
            <span className="animate-eq-1 h-full w-[2.5px] origin-bottom rounded-full bg-[#FACC15]" />
            <span className="animate-eq-2 h-full w-[2.5px] origin-bottom rounded-full bg-[#FACC15]" />
            <span className="animate-eq-3 h-full w-[2.5px] origin-bottom rounded-full bg-[#FACC15]" />
          </div>
          <span className="hidden sm:inline">Nhạc nền</span>
          <Volume2 className="h-3.5 w-3.5 text-[#FACC15]" />
        </>
      ) : (
        <>
          <VolumeX className="h-3.5 w-3.5 text-[#FACC15]/80" />
          <span className="hidden sm:inline text-[#FFF9F2]/85">Bật nhạc</span>
        </>
      )}
    </button>
  );
};
