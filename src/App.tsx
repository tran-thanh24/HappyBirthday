import { useEffect, useState } from 'react';
import { AnimatePresence } from 'framer-motion';
import { EnvelopeReveal } from './components/EnvelopeReveal';
import { SoireeHero } from './components/SoireeHero';
import { SpotlightStage } from './components/SpotlightStage';
import { CompactInviteRsvp } from './components/CompactInviteRsvp';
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
    <div className="min-h-screen w-full overflow-x-hidden bg-[#FFF9F2] text-[#112A22]">
      <AnimatePresence>
        {!opened && <EnvelopeReveal onOpened={handleOpened} />}
      </AnimatePresence>

      <main>
        <SoireeHero ready={opened} />
        <SpotlightStage />
        <CompactInviteRsvp />
      </main>

      {/* Vibrant Emerald Footer */}
      <footer className="velvet-backdrop flex flex-col items-center justify-between gap-2 border-t border-[#FACC15]/20 px-6 pt-7 pb-20 text-center text-xs text-[#FEF08A]/85 sm:flex-row sm:px-10 sm:py-7">
        <p className="font-medium tracking-[0.22em] uppercase">
          {eventConfig.eventName} · {eventConfig.tagline}
        </p>
        <p className="text-[11px] tracking-[0.16em] text-[#FFF9F2]/65 uppercase">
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
