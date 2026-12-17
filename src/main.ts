import './styles/main.css';
import { INDIAN_SVG_COLLECTION } from './svg/indianCollection';
import { mountIndianSvgsLazy } from './svg/svgLoader';
import { renderProceduralMandala } from './svg/mandalaEngine';
import { initLucideIcons } from './utils/icons';
import { initCountdown } from './utils/countdown';
import { initPetals } from './utils/petals';
import { downloadICS, initCalendarModal, showToast, type WeddingDay } from './utils/calendar';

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
  const slides = Array.from(document.querySelectorAll<HTMLElement>('.celebration-slide'));
  const dots = Array.from(document.querySelectorAll<HTMLButtonElement>('[data-carousel-dot]'));
  if (!track || slides.length === 0) return;

  let activeIndex = 0;

  const setActiveState = (index: number): void => {
    activeIndex = index;
    slides.forEach((slide, i) => {
      slide.classList.toggle('is-active', i === index);
    });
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
    const clamped = Math.max(0, Math.min(slides.length - 1, index));
    slides[clamped].scrollIntoView({ behavior: 'smooth', inline: 'center', block: 'nearest' });
    setActiveState(clamped);
  };

  prevBtn?.addEventListener('click', () => goToSlide(activeIndex - 1));
  nextBtn?.addEventListener('click', () => goToSlide(activeIndex + 1));
  dots.forEach((dot, idx) => dot.addEventListener('click', () => goToSlide(idx)));

  // Keyboard support when carousel track is focused
  track.addEventListener('keydown', (e) => {
    if (e.key === 'ArrowLeft') {
      e.preventDefault();
      goToSlide(activeIndex - 1);
    } else if (e.key === 'ArrowRight') {
      e.preventDefault();
      goToSlide(activeIndex + 1);
    }
  });

  if ('IntersectionObserver' in window) {
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting && entry.intersectionRatio >= 0.55) {
            const idx = slides.indexOf(entry.target as HTMLElement);
            if (idx !== -1) setActiveState(idx);
          }
        }
      },
      { root: track, threshold: 0.55 }
    );
    slides.forEach((slide) => observer.observe(slide));
  }

  setActiveState(0);
}

function initShareButton(): void {
  const shareBtn = document.getElementById('share-invite-btn');
  if (!shareBtn) return;

  shareBtn.addEventListener('click', async () => {
    const shareData = {
      title: 'Tejash & Mauli — Royal Wedding Invitation',
      text: 'You are warmly invited to celebrate the Shubh Vivah of Tejash & Mauli (Feb 1–2, 2027).',
      url: window.location.href,
    };

    try {
      if (navigator.share) {
        await navigator.share(shareData);
      } else if (navigator.clipboard) {
        await navigator.clipboard.writeText(window.location.href);
        showToast('Invitation link copied to clipboard!');
      } else {
        showToast('Copy the page link from your browser bar to share.');
      }
    } catch {
      // User cancelled share sheet
    }
  });
}

function bootstrap(): void {
  mountIndianSvgsLazy(INDIAN_SVG_COLLECTION);
  mountProceduralMandalas();
  initLucideIcons();
  initScrollReveal();
  initCountdown('2027-02-02T18:00:00+05:30');
  initCalendarModal();
  initCelebrationsCarousel();
  initShareButton();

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
