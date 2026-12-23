import { useEffect, useState } from 'react';
import { AnimatePresence } from 'framer-motion';
import { EnvelopeReveal } from './components/EnvelopeReveal';
import { SoireeHero } from './components/SoireeHero';
import { PolaroidGallery } from './components/PolaroidGallery';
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
    <div className="min-h-screen w-full overflow-x-hidden bg-[#FAF6F0] text-[#241418]">
      <AnimatePresence>
        {!opened && <EnvelopeReveal onOpened={handleOpened} />}
      </AnimatePresence>

      <main>
        <SoireeHero ready={opened} />
        <PolaroidGallery />
        <CompactInviteRsvp />
      </main>

      {/* Minimal Editorial Footer (extra bottom space on mobile so floating music pill never overlaps) */}
      <footer className="velvet-backdrop flex flex-col items-center justify-between gap-2 border-t border-[#E8CFA6]/20 px-6 pt-7 pb-20 text-center text-xs text-[#E8CFA6]/75 sm:flex-row sm:px-10 sm:py-7">
        <p className="tracking-[0.22em] uppercase">
          {eventConfig.eventName} · {eventConfig.tagline}
        </p>
        <p className="text-[11px] tracking-[0.16em] text-[#FAF6F0]/55 uppercase">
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
