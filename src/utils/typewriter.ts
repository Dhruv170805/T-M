/**
 * Exact-position sequential writing animation.
 * Every character is already laid out in its final DOM position (preserving <br>,
 * centered alignment, and colored/italic <span>s) with opacity: 0, then revealed
 * in sequence with a zero-width antique-gold caret so text never shifts or jumps.
 */

function prepareCharSpans(el: HTMLElement): HTMLSpanElement[] {
  const existing = el.querySelectorAll<HTMLSpanElement>('.tw-char');
  if (existing.length > 0) {
    return Array.from(existing);
  }

  const chars: HTMLSpanElement[] = [];
  const walker = document.createTreeWalker(el, NodeFilter.SHOW_TEXT);
  const textNodes: Text[] = [];

  let current = walker.nextNode();
  while (current) {
    if (current.nodeValue && current.nodeValue.length > 0) {
      textNodes.push(current as Text);
    }
    current = walker.nextNode();
  }

  for (const node of textNodes) {
    const text = node.nodeValue ?? '';
    // Skip pure-whitespace indentation nodes between tags
    if (/^\s+$/.test(text) && text.includes('\n')) {
      continue;
    }

    const frag = document.createDocumentFragment();
    for (const ch of Array.from(text)) {
      const span = document.createElement('span');
      span.className = 'tw-char';
      span.textContent = ch;
      frag.appendChild(span);
      chars.push(span);
    }
    node.parentNode?.replaceChild(frag, node);
  }

  return chars;
}

function runTypewriter(el: HTMLElement, speedMs: number): Promise<void> {
  if (el.dataset.typewriterDone === 'true') {
    return Promise.resolve();
  }
  el.dataset.typewriterDone = 'true';

  const chars = prepareCharSpans(el);
  if (chars.length === 0) {
    return Promise.resolve();
  }

  const caret = document.createElement('span');
  caret.setAttribute('aria-hidden', 'true');
  caret.className = 'typewriter-caret';

  return new Promise<void>((resolve) => {
    let idx = 0;

    const step = (): void => {
      const span = chars[idx];
      span.classList.add('is-shown');
      span.after(caret);
      idx += 1;

      if (idx < chars.length) {
        const ch = span.textContent ?? '';
        const pause = ch === ',' ? speedMs * 1.8 : ch === '.' ? speedMs * 2.5 : speedMs;
        window.setTimeout(step, pause);
      } else {
        window.setTimeout(() => {
          caret.classList.add('is-done');
          window.setTimeout(() => {
            caret.remove();
            resolve();
          }, 140);
        }, 140);
      }
    };

    step();
  });
}

export function initTypewriterText(): void {
  const targets = Array.from(document.querySelectorAll<HTMLElement>('[data-typewriter]'));
  if (!targets.length) return;

  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (prefersReducedMotion) return;

  const heroSequence: HTMLElement[] = [];
  const scrollTargets: HTMLElement[] = [];

  for (const el of targets) {
    prepareCharSpans(el);
    if (el.closest('[data-hero-card], #scroll-closed-state')) {
      heroSequence.push(el);
    } else {
      scrollTargets.push(el);
    }
  }

  // Run first-screen elements strictly one after another in exact sequence
  const runHeroQueue = async (): Promise<void> => {
    await new Promise<void>((r) => window.setTimeout(r, 80));
    for (const el of heroSequence) {
      if (el.closest('#scroll-closed-state.is-closing, #scroll-closed-state.hidden')) {
        break;
      }
      const speed = Number(el.dataset.typewriterSpeed || '14');
      await runTypewriter(el, speed);
    }
  };

  void runHeroQueue();

  // Trigger unrolled sections sequentially per card/section as they scroll into view
  if ('IntersectionObserver' in window && scrollTargets.length > 0) {
    const cardQueues = new Map<Element | null, Promise<void>>();
    const observer = new IntersectionObserver(
      (entries, obs) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .map((e) => e.target as HTMLElement);

        for (const el of visible) {
          obs.unobserve(el);
          const groupKey = el.closest('section, article, footer');
          const prev = cardQueues.get(groupKey) ?? Promise.resolve();
          const speed = Number(el.dataset.typewriterSpeed || '12');
          cardQueues.set(
            groupKey,
            prev.then(() => runTypewriter(el, speed))
          );
        }
      },
      { threshold: 0.12 }
    );

    for (const el of scrollTargets) {
      observer.observe(el);
    }
  }
}
