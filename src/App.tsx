import { useEffect, useState } from 'react';
import { AnimatePresence } from 'framer-motion';
import { GalaOpening } from './components/GalaOpening';
import { PremiereHero, type ThemeId } from './components/PremiereHero';
import { BloomStage } from './components/BloomStage';
import { GoldenTicket } from './components/GoldenTicket';
import { ThankYouSection } from './components/ThankYouSection';
import { MusicControl } from './components/MusicControl';
import { PetalFall } from './components/PetalFall';
import { eventConfig } from './config/event.config';
import { soundEngine } from './utils/audio';

export function App() {
  const [opened, setOpened] = useState(false);
  const [musicPlaying, setMusicPlaying] = useState(false);
  const [theme, setTheme] = useState<ThemeId>('mint-rose');

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
  }, [theme]);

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
    <div
      data-theme={theme}
      className="min-h-screen w-full overflow-x-hidden bg-[var(--bg-page)] text-[var(--accent-ink)] transition-colors duration-500"
    >
      <AnimatePresence>
        {!opened && <GalaOpening onOpened={handleOpened} />}
      </AnimatePresence>

      <main>
        <PremiereHero
          ready={opened}
          theme={theme}
          onChangeTheme={setTheme}
        />
        <BloomStage />
        <GoldenTicket />
        <ThankYouSection />
      </main>

      {/* Clean Editorial Footer */}
      <footer className="flex flex-col items-center justify-between gap-2 border-t border-black/8 bg-white/90 px-6 pt-7 pb-20 text-center text-xs text-[#047857] sm:flex-row sm:px-10 sm:py-7">
        <p className="font-semibold tracking-[0.22em] uppercase">
          {eventConfig.eventName} · {eventConfig.tagline}
        </p>
        <p className="text-[11px] font-medium tracking-[0.16em] text-[#BE185D]/80 uppercase">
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
