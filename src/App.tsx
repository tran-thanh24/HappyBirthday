import { useEffect, useState } from 'react';
import { AnimatePresence } from 'framer-motion';
import { GalaOpening } from './components/GalaOpening';
import { PremiereHero } from './components/PremiereHero';
import { BloomStage } from './components/BloomStage';
import { GoldenTicket } from './components/GoldenTicket';
import { MusicControl } from './components/MusicControl';
import { PetalFall } from './components/PetalFall';
import { eventConfig } from './config/event.config';
import { soundEngine } from './utils/audio';

export function App() {
  const [opened, setOpened] = useState(false);
  const [musicPlaying, setMusicPlaying] = useState(false);

  useEffect(() => {
    document.body.style.overflow = opened ? '' : 'hidden';
    return () => {
      document.body.style.overflow = '';
    };
  }, [opened]);

  const handleOpened = (musicStarted: boolean) => {
    setOpened(true);
    setMusicPlaying(musicStarted);
  };

  const handleToggleMusic = () => {
    setMusicPlaying(soundEngine.toggleMusic());
  };

  return (
    <div className="min-h-screen w-full overflow-x-hidden bg-[#07070A] text-[#F8F5F0]">
      <AnimatePresence>
        {!opened && <GalaOpening onOpened={handleOpened} />}
      </AnimatePresence>

      <main>
        <PremiereHero ready={opened} />
        <BloomStage />
        <GoldenTicket />
      </main>

      {/* Minimal Obsidian Gala Footer */}
      <footer className="flex flex-col items-center justify-between gap-2 border-t border-white/10 bg-[#07070A] px-6 pt-7 pb-20 text-center text-xs text-[#F5D08A]/75 sm:flex-row sm:px-10 sm:py-7">
        <p className="font-medium tracking-[0.24em] uppercase">
          {eventConfig.eventName} · {eventConfig.tagline}
        </p>
        <p className="text-[11px] tracking-[0.18em] text-[#F8F5F0]/45 uppercase">
          {eventConfig.companyName}
        </p>
      </footer>

      {opened && (
        <>
          <PetalFall />
          <MusicControl isPlaying={musicPlaying} onToggle={handleToggleMusic} />
        </>
      )}
    </div>
  );
}

export default App;
