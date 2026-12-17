/**
 * Fast sequential writing for the first screen + One-Way real-time
 * scroll-synced typing for unrolled cards (stays visible when scrolling up).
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

function runHeroTypewriter(el: HTMLElement, speedMs: number): Promise<void> {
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
        const pause = ch === ',' ? speedMs * 1.35 : ch === '.' ? speedMs * 1.65 : speedMs;
        window.setTimeout(step, pause);
      } else {
        caret.classList.add('is-done');
        window.setTimeout(() => {
          caret.remove();
          resolve();
        }, 70);
      }
    };

    step();
  });
}

interface ScrollCardGroup {
  card: HTMLElement;
  chars: HTMLSpanElement[];
  maxShown: number;
  caret: HTMLSpanElement;
  completed: boolean;
}

export function initTypewriterText(): void {
  const targets = Array.from(document.querySelectorAll<HTMLElement>('[data-typewriter]'));
  if (!targets.length) return;

  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (prefersReducedMotion) return;

  const heroSequence: HTMLElement[] = [];
  const cardMap = new Map<HTMLElement, HTMLSpanElement[]>();

  for (const el of targets) {
    const chars = prepareCharSpans(el);
    if (el.closest('[data-hero-card], #scroll-closed-state')) {
      heroSequence.push(el);
    } else {
      const card = el.closest<HTMLElement>('section, article, footer');
      if (card) {
        const list = cardMap.get(card) ?? [];
        list.push(...chars);
        cardMap.set(card, list);
      }
    }
  }

  // 1. Fast first-screen sequential writing (~1s total, never blocks guest)
  const runHeroQueue = async (): Promise<void> => {
    await new Promise<void>((r) => window.setTimeout(r, 40));
    for (const el of heroSequence) {
      if (el.closest('#scroll-closed-state.is-closing, #scroll-closed-state.hidden')) {
        break;
      }
      const rawSpeed = Number(el.dataset.typewriterSpeed || '8');
      const fastSpeed = Math.max(5, Math.min(9, Math.round(rawSpeed * 0.55)));
      await runHeroTypewriter(el, fastSpeed);
    }
  };
  void runHeroQueue();

  // 2. One-Way real-time scroll-synced typing for unrolled cards
  const groups: ScrollCardGroup[] = [];
  cardMap.forEach((chars, card) => {
    const caret = document.createElement('span');
    caret.setAttribute('aria-hidden', 'true');
    caret.className = 'typewriter-caret';
    groups.push({ card, chars, maxShown: 0, caret, completed: false });
  });

  if (groups.length === 0) return;

  let rafPending = false;

  const updateScrollTyping = (): void => {
    rafPending = false;
    const panel = document.getElementById('scroll-unroll-panel');
    if (panel && !panel.classList.contains('is-open')) return;

    const vh = window.innerHeight || 800;
    const atBottom =
      window.scrollY + vh >= document.documentElement.scrollHeight - 40;

    for (const g of groups) {
      if (g.completed) continue;

      const rect = g.card.getBoundingClientRect();
      // Start writing as card enters 92% of viewport; finish by 26% (or at page bottom)
      const startY = vh * 0.92;
      const endY = vh * 0.26;
      const rawProgress = atBottom
        ? 1
        : (startY - rect.top) / Math.max(120, startY - endY);
      const progress = Math.max(0, Math.min(1, rawProgress));

      const targetCount = Math.min(
        g.chars.length,
        Math.max(g.maxShown, Math.ceil(progress * g.chars.length))
      );

      if (targetCount > g.maxShown) {
        for (let i = g.maxShown; i < targetCount; i++) {
          g.chars[i].classList.add('is-shown');
        }
        g.maxShown = targetCount;

        if (targetCount < g.chars.length) {
          g.chars[targetCount - 1].after(g.caret);
        } else {
          g.completed = true;
          g.caret.remove();
        }
      }
    }
  };

  const scheduleUpdate = (): void => {
    if (rafPending) return;
    rafPending = true;
    window.requestAnimationFrame(updateScrollTyping);
  };

  window.addEventListener('scroll', scheduleUpdate, { passive: true });
  window.addEventListener('resize', scheduleUpdate, { passive: true });

  // Trigger initial check once the royal scroll unrolls
  const unrollBtn = document.getElementById('unroll-scroll-btn');
  unrollBtn?.addEventListener('click', () => {
    window.setTimeout(scheduleUpdate, 320);
    window.setTimeout(scheduleUpdate, 750);
  });
}
