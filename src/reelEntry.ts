import './styles/main.css';
import { initRoyalAudio } from './utils/royalAudio';
import { initReelMode } from './reel/reelPlayer';

function bootstrapReel(): void {
  const audio = initRoyalAudio();
  const reel = initReelMode({
    onToggleAudio: () => {
      audio.toggleMute();
      if (!audio.isMuted()) {
        void audio.playCeremonialChime();
      }
    },
    isAudioPlaying: () => !audio.isMuted(),
    classicUrl: './index.html',
  });

  const params = new URLSearchParams(window.location.search);
  if (params.get('export') === '1') {
    document.body.classList.add('reel-export-mode');
    reel.open(false);
  } else {
    reel.open(true);
  }
}

document.addEventListener('DOMContentLoaded', bootstrapReel);
