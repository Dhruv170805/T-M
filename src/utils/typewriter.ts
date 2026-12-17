/**
 * Zero-layout-shift typewriter animation for ceremonial quotes and shlokas.
 * Uses an invisible ghost copy to reserve exact multi-line height while typing,
 * with a blinking antique-gold caret that fades out on completion.
 */

function runTypewriter(el: HTMLElement, speedMs: number): void {
  if (el.dataset.typewriterDone === 'true') return;
  el.dataset.typewriterDone = 'true';

  const fullHtml = el.innerHTML.trim();
  const plainText = el.textContent?.replace(/\s+/g, ' ').trim() ?? '';
  if (!plainText) return;

  // Preserve exact layout height with an invisible ghost layer
  el.style.position = 'relative';

  const ghost = document.createElement('span');
  ghost.setAttribute('aria-hidden', 'true');
  ghost.className = 'invisible select-none block';
  ghost.innerHTML = fullHtml;

  const live = document.createElement('span');
  live.className = 'absolute inset-0 block';

  const textNode = document.createTextNode('');
  const caret = document.createElement('span');
  caret.setAttribute('aria-hidden', 'true');
  caret.className = 'typewriter-caret';

  live.appendChild(textNode);
  live.appendChild(caret);

  el.replaceChildren(ghost, live);

  let idx = 0;
  const step = (): void => {
    idx += 1;
    textNode.textContent = plainText.slice(0, idx);

    if (idx < plainText.length) {
      const ch = plainText[idx - 1];
      const pause = ch === ',' ? speedMs * 3 : ch === '.' ? speedMs * 5 : speedMs;
      window.setTimeout(step, pause);
    } else {
      window.setTimeout(() => {
        caret.classList.add('is-done');
        // Restore original formatted HTML (with <br>, smart quotes, etc.) seamlessly
        window.setTimeout(() => {
          el.innerHTML = fullHtml;
        }, 250);
      }, 650);
    }
  };

  step();
}

export function initTypewriterText(): void {
  const targets = Array.from(document.querySelectorAll<HTMLElement>('[data-typewriter]'));
  if (!targets.length) return;

  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (prefersReducedMotion) return;

  const observer =
    'IntersectionObserver' in window
      ? new IntersectionObserver(
          (entries, obs) => {
            for (const entry of entries) {
              if (!entry.isIntersecting) continue;
              const el = entry.target as HTMLElement;
              const delay = Number(el.dataset.typewriterDelay || '120');
              const speed = Number(el.dataset.typewriterSpeed || '28');
              obs.unobserve(el);
              window.setTimeout(() => runTypewriter(el, speed), delay);
            }
          },
          { threshold: 0.2 }
        )
      : null;

  for (const el of targets) {
    if (el.closest('[data-hero-card], #scroll-closed-state')) {
      const delay = Number(el.dataset.typewriterDelay || '380');
      const speed = Number(el.dataset.typewriterSpeed || '26');
      window.setTimeout(() => runTypewriter(el, speed), delay);
    } else if (observer) {
      observer.observe(el);
    }
  }
}
