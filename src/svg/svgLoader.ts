/**
 * Safe SVG sanitization and DOM mounting utilities.
 * Ensures any fetched or inline SVG markup is stripped of scripts,
 * event handlers, and unsafe URIs before injection.
 */

const UNSAFE_TAGS = new Set(['script', 'foreignobject', 'iframe', 'object', 'embed']);

/**
 * Parses and sanitizes raw SVG markup using DOMParser.
 */
export function sanitizeSvg(rawMarkup: string): string {
  const parser = new DOMParser();
  const doc = parser.parseFromString(rawMarkup.trim(), 'image/svg+xml');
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
      if (name.startsWith('on') || val.startsWith('javascript:') || val.startsWith('data:text/html')) {
        el.removeAttribute(attr.name);
      }
    }
  };

  walk(root);
  return new XMLSerializer().serializeToString(root);
}

/**
 * Mounts sanitized SVG markup into a target element or CSS selector.
 */
export function mountInlineSvg(
  rawMarkup: string,
  target: HTMLElement | string,
  className?: string
): SVGSVGElement | null {
  const container =
    typeof target === 'string' ? document.querySelector<HTMLElement>(target) : target;
  if (!container) return null;

  const clean = sanitizeSvg(rawMarkup);
  container.innerHTML = clean;
  const svg = container.querySelector('svg');
  if (svg && className) {
    svg.setAttribute('class', className);
  }
  return svg;
}

/**
 * Fetches an external or local SVG asset, sanitizes it, and mounts it inline.
 */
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
  return mountInlineSvg(svgText, target, className);
}
