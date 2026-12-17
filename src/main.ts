import './styles/main.css';
import { INDIAN_SVG_COLLECTION, type IndianSvgKey } from './svg/indianCollection';
import { mountInlineSvg } from './svg/svgLoader';
import { renderProceduralMandala } from './svg/mandalaEngine';
import { initLucideIcons } from './utils/icons';
import { initCountdown } from './utils/countdown';
import { initPetals } from './utils/petals';
import { downloadICS, initCalendarModal, type WeddingDay } from './utils/calendar';

function mountIndianSvgCollection(): void {
  const slots = document.querySelectorAll<HTMLElement>('[data-indian-svg]');
  slots.forEach((slot) => {
    const key = slot.dataset.indianSvg as IndianSvgKey | undefined;
    if (!key || !(key in INDIAN_SVG_COLLECTION)) return;
    const svgClass = slot.dataset.svgClass || 'w-full h-full';
    mountInlineSvg(INDIAN_SVG_COLLECTION[key], slot, svgClass);
  });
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
      { threshold: 0.1 }
    );
    revealItems.forEach((el) => observer.observe(el));
  } else {
    revealItems.forEach((el) => el.classList.add('visible'));
  }
}

function initUnrollingScroll(onOpen: () => void): void {
  const unrollBtn = document.getElementById('unroll-scroll-btn');
  const closedState = document.getElementById('scroll-closed-state');
  const unrollPanel = document.getElementById('scroll-unroll-panel');
  if (!unrollBtn || !unrollPanel) return;

  let isOpened = false;
  unrollBtn.addEventListener('click', () => {
    if (isOpened) return;
    isOpened = true;
    unrollPanel.classList.add('is-open');
    unrollPanel.setAttribute('aria-hidden', 'false');
    if (closedState) {
      closedState.classList.add('hidden');
    }
    onOpen();
  });
}

function initCelebrationsCarousel(): void {
  const track = document.getElementById('celebrations-track');
  const prevBtn = document.getElementById('carousel-prev');
  const nextBtn = document.getElementById('carousel-next');
  const dots = Array.from(document.querySelectorAll<HTMLButtonElement>('[data-carousel-dot]'));
  if (!track || dots.length === 0) return;

  const setActiveDot = (index: number): void => {
    dots.forEach((dot, i) => {
      const active = i === index;
      dot.classList.toggle('bg-maroon', active);
      dot.classList.toggle('w-6', active);
      dot.classList.toggle('bg-gold/45', !active);
      dot.classList.toggle('w-2.5', !active);
      dot.setAttribute('aria-current', active ? 'true' : 'false');
    });
  };

  const goToSlide = (index: number): void => {
    const clamped = Math.max(0, Math.min(dots.length - 1, index));
    track.scrollTo({ left: clamped * track.clientWidth, behavior: 'smooth' });
    setActiveDot(clamped);
  };

  prevBtn?.addEventListener('click', () => {
    const current = Math.round(track.scrollLeft / Math.max(1, track.clientWidth));
    goToSlide(current - 1);
  });

  nextBtn?.addEventListener('click', () => {
    const current = Math.round(track.scrollLeft / Math.max(1, track.clientWidth));
    goToSlide(current + 1);
  });

  dots.forEach((dot, idx) => {
    dot.addEventListener('click', () => goToSlide(idx));
  });

  let scrollTimer: number | undefined;
  track.addEventListener('scroll', () => {
    window.clearTimeout(scrollTimer);
    scrollTimer = window.setTimeout(() => {
      const current = Math.round(track.scrollLeft / Math.max(1, track.clientWidth));
      setActiveDot(current);
    }, 60);
  });
}

function bootstrap(): void {
  mountIndianSvgCollection();
  mountProceduralMandalas();
  initLucideIcons();
  initScrollReveal();
  initCountdown('2027-02-02T18:00:00+05:30');
  initCalendarModal();
  initCelebrationsCarousel();

  const { spawnBurst } = initPetals('petals-canvas', 'toggle-petals');
  initUnrollingScroll(spawnBurst);

  document.querySelectorAll<HTMLButtonElement>('[data-calendar-day]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const day = btn.dataset.calendarDay as WeddingDay | undefined;
      if (day) downloadICS(day);
    });
  });
}

document.addEventListener('DOMContentLoaded', bootstrap);
