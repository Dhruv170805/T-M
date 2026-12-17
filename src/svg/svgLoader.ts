/**
 * Safe SVG sanitization, parsed-node caching, and lazy DOM mounting utilities.
 * Supports real Indian miniature PNG artwork in `public/icons/<key>.png`
 * with automatic fallback to crisp cached inline SVGs.
 */

const UNSAFE_TAGS = new Set(['script', 'foreignobject', 'iframe', 'object', 'embed']);
const parsedSvgCache = new Map<string, SVGSVGElement>();
const domParser = new DOMParser();

function parseAndSanitizeElement(rawMarkup: string): SVGSVGElement {
  const doc = domParser.parseFromString(rawMarkup.trim(), 'image/svg+xml');
  const root = doc.documentElement;

  if (!root || root.nodeName.toLowerCase() !== 'svg') {
    throw new Error('Invalid SVG document: root element is not <svg>.');
  }

  const walk = (el: Element): void => {
    for (const child of Array.from(el.children)) {
      if (UNSAFE_TAGS.has(child.tagName.toLowerCase())) {
        child.remove();
        continue;
      }
      walk(child);
    }

    for (const attr of Array.from(el.attributes)) {
      const name = attr.name.toLowerCase();
      const val = attr.value.trim().toLowerCase();
      if (
        name.startsWith('on') ||
        val.startsWith('javascript:') ||
        val.startsWith('data:text/html')
      ) {
        el.removeAttribute(attr.name);
      }
    }
  };

  walk(root);
  root.setAttribute('aria-hidden', 'true');
  root.setAttribute('focusable', 'false');
  return root as unknown as SVGSVGElement;
}

export function sanitizeSvg(rawMarkup: string): string {
  const cleanRoot = parseAndSanitizeElement(rawMarkup);
  return new XMLSerializer().serializeToString(cleanRoot);
}

export function mountInlineSvg(
  rawMarkup: string,
  target: HTMLElement | string,
  className?: string,
  cacheKey?: string
): SVGSVGElement | null {
  const container =
    typeof target === 'string' ? document.querySelector<HTMLElement>(target) : target;
  if (!container) return null;

  const key = cacheKey ?? rawMarkup;
  let templateSvg = parsedSvgCache.get(key);
  if (!templateSvg) {
    templateSvg = parseAndSanitizeElement(rawMarkup);
    parsedSvgCache.set(key, templateSvg);
  }

  const clone = templateSvg.cloneNode(true) as SVGSVGElement;
  if (className) {
    clone.setAttribute('class', className);
  }

  container.replaceChildren(clone);
  container.dataset.svgLoaded = 'true';
  return clone;
}

/**
 * Hydrates all [data-indian-svg] slots:
 * 1. Immediately renders the crisp cached inline SVG (with live fire animations).
 * 2. If a real Indian miniature PNG exists at `public/icons/<key>.png`, swaps it in smoothly.
 */
export function mountIndianSvgsLazy(
  collection: Record<string, string>,
  root: ParentNode = document
): void {
  const slots = Array.from(root.querySelectorAll<HTMLElement>('[data-indian-svg]'));
  if (!slots.length) return;

  const hydrate = (slot: HTMLElement): void => {
    if (slot.dataset.svgLoaded === 'true') return;
    const key = slot.dataset.indianSvg;
    if (!key || !(key in collection)) return;
    const svgClass = slot.dataset.svgClass || 'w-full h-full';

    mountInlineSvg(collection[key], slot, svgClass, key);

    // Check for optional real miniature artwork PNG in public/icons/<key>.png
    const artImg = new Image();
    artImg.alt = '';
    artImg.setAttribute('aria-hidden', 'true');
    artImg.className = `${svgClass} object-contain drop-shadow-sm`;
    artImg.onload = () => {
      slot.replaceChildren(artImg);
    };
    artImg.src = `./icons/${key}.webp`;
  };

  if (root !== document || !('IntersectionObserver' in window)) {
    slots.forEach(hydrate);
    return;
  }

  const observer = new IntersectionObserver(
    (entries, obs) => {
      for (const entry of entries) {
        if (!entry.isIntersecting) continue;
        hydrate(entry.target as HTMLElement);
        obs.unobserve(entry.target);
      }
    },
    { rootMargin: '260px 0px' }
  );

  slots.forEach((slot) => {
    if (slot.closest('[data-hero-card]')) {
      hydrate(slot);
    } else {
      observer.observe(slot);
    }
  });
}

export async function fetchAndInlineSvg(
  url: string,
  target: HTMLElement | string,
  className?: string
): Promise<SVGSVGElement | null> {
  const res = await fetch(url);
  if (!res.ok) {
    throw new Error(`Failed to fetch SVG (${res.status}): ${url}`);
  }
  const svgText = await res.text();
  return mountInlineSvg(svgText, target, className, url);
}
