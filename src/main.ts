import './styles/main.css';
import { INDIAN_SVG_COLLECTION } from './svg/indianCollection';
import { mountIndianSvgsLazy } from './svg/svgLoader';
import { renderProceduralMandala } from './svg/mandalaEngine';
import { initLucideIcons } from './utils/icons';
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
      { threshold: 0.08 }
    );
    revealItems.forEach((el) => observer.observe(el));
  } else {
    revealItems.forEach((el) => el.classList.add('visible'));
  }
}

/**
 * Kings'-era Royal Farman / Scroll unrolling choreography:
 * Smoothly unfurls the entire wedding invitation in place from the antique-gold rods,
 * triggers a celebratory floral shower, hydrates lazy SVGs, and gently glides the view downward.
 */
function initRoyalScroll(onOpen: () => void): void {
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

      onOpen();

      window.setTimeout(() => {
        const coupleAnchor = document.getElementById('unrolled-start');
        coupleAnchor?.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }, 360);
    }, 240);
  });
}

function initShareButton(): void {
  const shareBtn = document.getElementById('share-invite-btn');
  if (!shareBtn) return;

  shareBtn.addEventListener('click', async () => {
    const shareData = {
      title: 'Tejas & Mouli — Royal Wedding Invitation',
      text: 'You are warmly invited to celebrate the Shubh Vivah of Tejas & Mouli (Feb 1–2, 2027).',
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

function bootstrap(): void {
  mountIndianSvgsLazy(INDIAN_SVG_COLLECTION);
  mountProceduralMandalas();
  initLucideIcons();
  initScrollReveal();
  initCalendarModal();
  initShareButton();

  const { spawnBurst } = initPetals('petals-canvas', 'toggle-petals');
  initRoyalScroll(spawnBurst);
  initInteractivePeacocks(spawnBurst);

  document.querySelectorAll<HTMLButtonElement>('[data-calendar-day]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const day = btn.dataset.calendarDay as WeddingDay | undefined;
      if (day) downloadICS(day);
    });
  });
}

document.addEventListener('DOMContentLoaded', bootstrap);
