/**
 * Web Audio API synthesizer for a gentle, warm Indian ceremonial melody
 * (Tanpura warm drone + Shehnai/Santoor pentatonic notes) when unrolling the royal scroll.
 * Requires no external audio files and respects browser autoplay & mute states.
 */

export interface RoyalAudioController {
  playCeremonialChime: () => Promise<void>;
  toggleMute: () => boolean;
  isMuted: () => boolean;
  stop: () => void;
}

export function initRoyalAudio(toggleBtnId = 'toggle-audio'): RoyalAudioController {
  let ctx: AudioContext | null = null;
  let muted = false;
  let activeTimers: number[] = [];
  let activeNodes: AudioNode[] = [];

  const toggleBtn = document.getElementById(toggleBtnId);

  const syncButtonUi = (): void => {
    if (!toggleBtn) return;
    toggleBtn.setAttribute('aria-pressed', String(!muted));
    toggleBtn.classList.toggle('is-muted', muted);
    toggleBtn.title = muted ? 'Unmute Ceremonial Music' : 'Mute Ceremonial Music';
  };

  const ensureContext = async (): Promise<AudioContext | null> => {
    const AudioCtx =
      window.AudioContext || (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
    if (!AudioCtx) return null;

    if (!ctx) {
      ctx = new AudioCtx();
    }
    if (ctx.state === 'suspended') {
      try {
        await ctx.resume();
      } catch {
        return null;
      }
    }
    return ctx;
  };

  const clearScheduled = (): void => {
    activeTimers.forEach((id) => window.clearTimeout(id));
    activeTimers = [];
  };

  const stopAllNodes = (): void => {
    clearScheduled();
    activeNodes.forEach((node) => {
      try {
        if ('stop' in node && typeof (node as OscillatorNode).stop === 'function') {
          (node as OscillatorNode).stop();
        }
        node.disconnect();
      } catch {
        // Ignore already stopped oscillators
      }
    });
    activeNodes = [];
  };

  // Bhupali / Kalyan-inspired warm frequencies (D4, E4, F#4, A4, B4, D5)
  const schedulePluck = (
    audioCtx: AudioContext,
    freq: number,
    delaySec: number,
    durationSec: number,
    peakGain: number
  ): void => {
    const now = audioCtx.currentTime + delaySec;

    const osc = audioCtx.createOscillator();
    const overtone = audioCtx.createOscillator();
    const filter = audioCtx.createBiquadFilter();
    const gain = audioCtx.createGain();

    osc.type = 'triangle';
    osc.frequency.setValueAtTime(freq, now);

    // Subtle warm harmonic for Santoor / Shehnai timber
    overtone.type = 'sine';
    overtone.frequency.setValueAtTime(freq * 2, now);

    const overtoneGain = audioCtx.createGain();
    overtoneGain.gain.setValueAtTime(0.14, now);

    filter.type = 'lowpass';
    filter.frequency.setValueAtTime(freq * 4.2, now);
    filter.frequency.exponentialRampToValueAtTime(freq * 1.5, now + durationSec);

    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.linearRampToValueAtTime(peakGain, now + 0.045);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + durationSec);

    osc.connect(filter);
    overtone.connect(overtoneGain);
    overtoneGain.connect(filter);
    filter.connect(gain);
    gain.connect(audioCtx.destination);

    osc.start(now);
    overtone.start(now);
    osc.stop(now + durationSec + 0.05);
    overtone.stop(now + durationSec + 0.05);

    activeNodes.push(osc, overtone, overtoneGain, filter, gain);
  };

  const playCeremonialChime = async (): Promise<void> => {
    if (muted) return;
    const audioCtx = await ensureContext();
    if (!audioCtx) return;

    stopAllNodes();

    // Soft warm Tanpura fifth drone (D3 + A3)
    const now = audioCtx.currentTime;
    const droneD = audioCtx.createOscillator();
    const droneA = audioCtx.createOscillator();
    const droneFilter = audioCtx.createBiquadFilter();
    const droneGain = audioCtx.createGain();

    droneD.type = 'sine';
    droneD.frequency.setValueAtTime(146.83, now);
    droneA.type = 'sine';
    droneA.frequency.setValueAtTime(220.0, now);

    droneFilter.type = 'lowpass';
    droneFilter.frequency.setValueAtTime(420, now);

    droneGain.gain.setValueAtTime(0.0001, now);
    droneGain.gain.linearRampToValueAtTime(0.026, now + 1.2);
    droneGain.gain.setValueAtTime(0.026, now + 14.0);
    droneGain.gain.exponentialRampToValueAtTime(0.0001, now + 17.5);

    droneD.connect(droneFilter);
    droneA.connect(droneFilter);
    droneFilter.connect(droneGain);
    droneGain.connect(audioCtx.destination);

    droneD.start(now);
    droneA.start(now);
    droneD.stop(now + 17.8);
    droneA.stop(now + 17.8);
    activeNodes.push(droneD, droneA, droneFilter, droneGain);

    // Gentle auspicious melodic motif (D4, F#4, A4, B4, A4, F#4, E4, D4, A4, D5)
    const motif: Array<[number, number, number]> = [
      [293.66, 0.15, 2.2],
      [369.99, 0.85, 2.1],
      [440.0, 1.55, 2.4],
      [493.88, 2.35, 2.5],
      [440.0, 3.25, 2.2],
      [369.99, 4.05, 2.1],
      [329.63, 4.85, 2.0],
      [293.66, 5.65, 2.8],
      [440.0, 7.2, 2.3],
      [493.88, 8.0, 2.3],
      [587.33, 8.85, 3.2],
      [440.0, 10.1, 2.5],
      [369.99, 11.0, 2.6],
      [293.66, 12.0, 3.6],
    ];

    motif.forEach(([freq, delay, dur]) => {
      schedulePluck(audioCtx, freq, delay, dur, 0.055);
    });
  };

  const toggleMute = (): boolean => {
    muted = !muted;
    if (muted) {
      stopAllNodes();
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

  return {
    playCeremonialChime,
    toggleMute,
    isMuted: () => muted,
    stop: stopAllNodes,
  };
}
