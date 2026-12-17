import './styles/main.css';
import { INDIAN_SVG_COLLECTION } from './svg/indianCollection';
import { mountIndianSvgsLazy } from './svg/svgLoader';
import { renderProceduralMandala } from './svg/mandalaEngine';
import { initLucideIcons } from './utils/icons';
import { initPetals } from './utils/petals';
import { initRoyalAudio } from './utils/royalAudio';
import { initSmartMapButtons } from './utils/smartMaps';
import { downloadICS, initCalendarModal, showToast, type WeddingDay } from './utils/calendar';
import { generateSingleScrollPdf } from './utils/pdfGenerator';

interface ReadingScrollController {
  startReadingScroll: () => void;
  stopReadingScroll: (userInitiated?: boolean) => void;
  toggleReadingScroll: () => void;
  isScrolling: () => boolean;
}

function mountProceduralMandalas(): void {
  const slots = document.querySelectorAll<HTMLElement>('[data-mandala]');
  slots.forEach((slot) => {
    const petals = Number(slot.dataset.mandalaPetals || '12');
    renderProceduralMandala(slot, {
      petals,
      className: 'w-full h-full',
    });
  });
}

function initScrollReveal(): void {
  const revealItems = document.querySelectorAll<HTMLElement>('.reveal-card');
  if ('IntersectionObserver' in window) {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('visible');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.08 }
    );
    revealItems.forEach((el) => observer.observe(el));
  } else {
    revealItems.forEach((el) => el.classList.add('visible'));
  }
}

/**
 * Gentle, unhurried reading auto-scroll tailored to human reading speed (~22 px/sec)
 * with subtle organic breathing so each section feels calm and natural.
 */
function initReadingAutoScroll(): ReadingScrollController {
  const pillBtn = document.getElementById('toggle-autoscroll');
  const pillLabel = document.getElementById('autoscroll-label');

  let rafId = 0;
  let lastTimestamp = 0;
  let subPixelCarry = 0;
  let scrolling = false;
  let unlocked = false;

  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  const syncPill = (): void => {
    document.documentElement.classList.toggle('is-auto-scrolling', scrolling);
    if (!pillBtn) return;
    pillBtn.classList.toggle('hidden', !unlocked);
    pillBtn.classList.toggle('is-active', scrolling);
    pillBtn.setAttribute('aria-pressed', String(scrolling));
    if (pillLabel) {
      pillLabel.textContent = scrolling ? 'Auto Reading' : 'Resume Scroll';
    }
  };

  const stopReadingScroll = (userInitiated = false): void => {
    if (!scrolling && rafId === 0) return;
    scrolling = false;
    lastTimestamp = 0;
    subPixelCarry = 0;
    if (rafId) {
      window.cancelAnimationFrame(rafId);
      rafId = 0;
    }
    syncPill();
    if (userInitiated && unlocked) {
      showToast('Auto-scroll paused for your pace');
    }
  };

  const step = (timestamp: number): void => {
    if (!scrolling) return;

    if (lastTimestamp === 0) {
      lastTimestamp = timestamp;
    }

    // Cap delta to avoid jumps after tab switching
    const dtSec = Math.min(0.08, Math.max(0, (timestamp - lastTimestamp) / 1000));
    lastTimestamp = timestamp;

    // Gentle reading pace (~22 px/sec) with soft sinusoidal breathing
    const wave = 1 + 0.14 * Math.sin(timestamp * 0.0012);
    const basePxPerSec = 32 * wave;
    subPixelCarry += basePxPerSec * dtSec;

    const wholePx = Math.floor(subPixelCarry);
    if (wholePx >= 1) {
      subPixelCarry -= wholePx;
      const maxScroll = Math.max(
        0,
        document.documentElement.scrollHeight - window.innerHeight
      );
      if (window.scrollY < maxScroll - 2) {
        window.scrollBy(0, wholePx);
      } else {
        stopReadingScroll(false);
        return;
      }
    }

    rafId = window.requestAnimationFrame(step);
  };

  const startReadingScroll = (): void => {
    if (prefersReducedMotion) return;
    unlocked = true;
    scrolling = true;
    lastTimestamp = 0;
    subPixelCarry = 0;
    syncPill();
    if (!rafId) {
      rafId = window.requestAnimationFrame(step);
    }
  };

  const toggleReadingScroll = (): void => {
    if (!unlocked) return;
    if (scrolling) {
      stopReadingScroll(true);
    } else {
      scrolling = true;
      lastTimestamp = 0;
      subPixelCarry = 0;
      syncPill();
      rafId = window.requestAnimationFrame(step);
    }
  };

  // Yield smoothly if user manually scrolls via wheel, touch, or arrow keys
  const onUserScrollIntent = (e: Event): void => {
    if (!scrolling) return;
    // Ignore programmatic scrollTo calls; only pause on genuine user input
    if (e.type === 'wheel' || e.type === 'touchstart' || e.type === 'pointerdown') {
      stopReadingScroll(true);
    }
  };

  window.addEventListener('wheel', onUserScrollIntent, { passive: true });
  window.addEventListener('touchstart', onUserScrollIntent, { passive: true });
  window.addEventListener('pointerdown', onUserScrollIntent, { passive: true });
  window.addEventListener('keydown', (e) => {
    if (
      scrolling &&
      ['ArrowUp', 'ArrowDown', 'PageUp', 'PageDown', 'Space', 'Home', 'End'].includes(e.code)
    ) {
      stopReadingScroll(true);
    }
  });

  pillBtn?.addEventListener('click', toggleReadingScroll);
  syncPill();

  return {
    startReadingScroll,
    stopReadingScroll,
    toggleReadingScroll,
    isScrolling: () => scrolling,
  };
}

/**
 * Kings'-era Royal Farman / Scroll unrolling choreography:
 * Starts ceremonial audio, smoothly unfurls the full scroll, triggers rose/marigold petals,
 * and begins gentle reading auto-scroll once the invitation opens.
 */
function initRoyalScroll(onOpen: () => void, onBeginReadingScroll: () => void): void {
  const unrollBtn = document.getElementById('unroll-scroll-btn');
  const closedState = document.getElementById('scroll-closed-state');
  const unrollPanel = document.getElementById('scroll-unroll-panel');
  const scrollShell = document.getElementById('royal-scroll-shell');
  const bottomRod = document.getElementById('bottom-scroll-rod');

  if (!unrollBtn || !unrollPanel) return;

  let isOpened = false;

  unrollBtn.addEventListener('click', () => {
    if (isOpened) return;
    isOpened = true;

    scrollShell?.classList.add('is-unrolled');
    bottomRod?.classList.add('rod-rolling');
    closedState?.classList.add('is-closing');

    // Trigger ceremonial music + floral burst immediately on tap
    onOpen();

    window.setTimeout(() => {
      if (closedState) {
        closedState.classList.add('hidden');
      }
      unrollPanel.classList.add('is-open');
      unrollPanel.setAttribute('aria-hidden', 'false');

      mountIndianSvgsLazy(INDIAN_SVG_COLLECTION, unrollPanel);
      const innerCards = unrollPanel.querySelectorAll<HTMLElement>('.reveal-card');
      innerCards.forEach((card, idx) => {
        window.setTimeout(() => card.classList.add('visible'), 180 + idx * 140);
      });

      // Gently glide to the start of the unrolled scroll, then start calm reading auto-scroll
      window.setTimeout(() => {
        const coupleAnchor = document.getElementById('unrolled-start');
        coupleAnchor?.scrollIntoView({ behavior: 'smooth', block: 'start' });

        window.setTimeout(() => {
          onBeginReadingScroll();
        }, 1200);
      }, 360);
    }, 240);
  });
}

function initInteractivePeacocks(onFlourish: () => void): void {
  const peacocks = document.querySelectorAll<HTMLElement>('[data-peacock-interactive]');
  peacocks.forEach((peacock) => {
    const trigger = (): void => {
      peacock.classList.remove('is-flourishing');
      void peacock.offsetWidth;
      peacock.classList.add('is-flourishing');
      onFlourish();
      window.setTimeout(() => peacock.classList.remove('is-flourishing'), 900);
    };
    peacock.addEventListener('click', trigger);
    peacock.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        trigger();
      }
    });
  });
}

function initPdfGenerator(onBeforePrint: () => void): void {
  const pdfBtn = document.getElementById('download-pdf-btn') as HTMLButtonElement | null;
  if (!pdfBtn) return;

  let generating = false;

  pdfBtn.addEventListener('click', async () => {
    if (generating) return;
    generating = true;
    pdfBtn.disabled = true;
    pdfBtn.classList.add('opacity-70', 'cursor-wait');

    try {
      await generateSingleScrollPdf(() => {
        onBeforePrint();

        const closedState = document.getElementById('scroll-closed-state');
        const unrollPanel = document.getElementById('scroll-unroll-panel');
        const scrollShell = document.getElementById('royal-scroll-shell');

        scrollShell?.classList.add('is-unrolled');
        closedState?.classList.add('hidden');
        if (unrollPanel) {
          unrollPanel.classList.add('is-open');
          unrollPanel.setAttribute('aria-hidden', 'false');
          mountIndianSvgsLazy(INDIAN_SVG_COLLECTION, unrollPanel);
        }

        document.querySelectorAll<HTMLElement>('.reveal-card').forEach((card) => {
          card.classList.add('visible');
        });
      });
    } finally {
      generating = false;
      pdfBtn.disabled = false;
      pdfBtn.classList.remove('opacity-70', 'cursor-wait');
    }
  });
}

function bootstrap(): void {
  mountIndianSvgsLazy(INDIAN_SVG_COLLECTION);
  mountProceduralMandalas();
  initLucideIcons();
  initScrollReveal();
  initCalendarModal();
  initSmartMapButtons();

  const audio = initRoyalAudio('toggle-audio');
  const readingScroll = initReadingAutoScroll();
  const { spawnBurst } = initPetals('petals-canvas', 'toggle-petals');

  initPdfGenerator(() => {
    readingScroll.stopReadingScroll(false);
  });

  initRoyalScroll(() => {
    spawnBurst();
    void audio.playCeremonialChime();
  }, readingScroll.startReadingScroll);

  initInteractivePeacocks(() => {
    spawnBurst();
    void audio.playCeremonialChime();
  });

  document.querySelectorAll<HTMLButtonElement>('[data-calendar-day]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const day = btn.dataset.calendarDay as WeddingDay | undefined;
      if (day) downloadICS(day);
    });
  });
}

document.addEventListener('DOMContentLoaded', bootstrap);
