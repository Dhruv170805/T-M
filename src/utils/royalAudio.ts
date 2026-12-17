/**
 * Ceremonial audio player for Tejas & Mouli's Royal Wedding Invitation.
 * Uses the bundled `royal-wedding-chime.wav` asset with a Web Audio API synthesizer fallback.
 */

export interface RoyalAudioController {
  playCeremonialChime: () => Promise<void>;
  playTapTone: () => void;
  toggleMute: () => boolean;
  isMuted: () => boolean;
  stop: () => void;
}

export function initRoyalAudio(toggleBtnId = 'toggle-audio'): RoyalAudioController {
  let muted = false;
  let audioEl: HTMLAudioElement | null = null;
  let fallbackCtx: AudioContext | null = null;
  let fallbackNodes: AudioNode[] = [];

  const toggleBtn = document.getElementById(toggleBtnId);

  const syncButtonUi = (): void => {
    if (!toggleBtn) return;
    toggleBtn.setAttribute('aria-pressed', String(!muted));
    toggleBtn.classList.toggle('is-muted', muted);
    toggleBtn.title = muted ? 'Unmute Ceremonial Music' : 'Mute Ceremonial Music';
  };

  const getAudioElement = (): HTMLAudioElement => {
    if (!audioEl) {
      audioEl = new Audio('./royal-wedding-chime.wav');
      audioEl.loop = true;
      audioEl.volume = 0.55;
      audioEl.playbackRate = 0.88;
      audioEl.preservesPitch = true;
      audioEl.preload = 'auto';
    }
    return audioEl;
  };

  const playWebAudioFallback = async (): Promise<void> => {
    const AudioCtx =
      window.AudioContext ||
      (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
    if (!AudioCtx) return;

    if (!fallbackCtx) fallbackCtx = new AudioCtx();
    if (fallbackCtx.state === 'suspended') {
      await fallbackCtx.resume();
    }

    const now = fallbackCtx.currentTime;
    const notes = [293.66, 369.99, 440.0, 493.88, 587.33, 440.0, 369.99, 293.66];
    notes.forEach((freq, idx) => {
      if (!fallbackCtx) return;
      const start = now + idx * 0.75;
      const osc = fallbackCtx.createOscillator();
      const gain = fallbackCtx.createGain();
      osc.type = 'triangle';
      osc.frequency.setValueAtTime(freq, start);
      gain.gain.setValueAtTime(0.0001, start);
      gain.gain.linearRampToValueAtTime(0.05, start + 0.05);
      gain.gain.exponentialRampToValueAtTime(0.0001, start + 1.4);
      osc.connect(gain);
      gain.connect(fallbackCtx.destination);
      osc.start(start);
      osc.stop(start + 1.45);
      fallbackNodes.push(osc, gain);
    });
  };

  const playCeremonialChime = async (): Promise<void> => {
    if (muted) return;
    const el = getAudioElement();
    try {
      el.currentTime = 0;
      await el.play();
    } catch {
      await playWebAudioFallback();
    }
  };

  const stop = (): void => {
    if (audioEl) {
      audioEl.pause();
      audioEl.currentTime = 0;
    }
    fallbackNodes.forEach((n) => {
      try {
        if ('stop' in n && typeof (n as OscillatorNode).stop === 'function') {
          (n as OscillatorNode).stop();
        }
        n.disconnect();
      } catch {
        // Ignore already stopped nodes
      }
    });
    fallbackNodes = [];
  };

  const toggleMute = (): boolean => {
    muted = !muted;
    if (muted) {
      stop();
    } else {
      void playCeremonialChime();
    }
    syncButtonUi();
    return muted;
  };

  toggleBtn?.addEventListener('click', () => {
    toggleMute();
  });

  syncButtonUi();

  const playTapTone = (): void => {
    if (muted) return;
    const AudioCtx =
      window.AudioContext ||
      (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
    if (!AudioCtx) return;

    try {
      if (!fallbackCtx) fallbackCtx = new AudioCtx();
      if (fallbackCtx.state === 'suspended') {
        void fallbackCtx.resume();
      }

      const now = fallbackCtx.currentTime;
      const osc = fallbackCtx.createOscillator();
      const gain = fallbackCtx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(880, now);
      osc.frequency.exponentialRampToValueAtTime(1318.5, now + 0.06);
      gain.gain.setValueAtTime(0.0001, now);
      gain.gain.linearRampToValueAtTime(0.045, now + 0.012);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.14);
      osc.connect(gain);
      gain.connect(fallbackCtx.destination);
      osc.start(now);
      osc.stop(now + 0.15);
    } catch {
      // Ignore audio context restrictions
    }
  };

  return {
    playCeremonialChime,
    playTapTone,
    toggleMute,
    isMuted: () => muted,
    stop,
  };
}
