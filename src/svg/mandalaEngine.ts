import { SVG, type Svg } from '@svgdotjs/svg.js';

export interface MandalaOptions {
  /** Number of outer lotus petals */
  petals?: number;
  /** Primary stroke color */
  strokeColor?: string;
  /** Accent highlight color */
  accentColor?: string;
  /** CSS class applied to the generated <svg> */
  className?: string;
  /** Optional real Indian mandala artwork path in public/ */
  artSrc?: string;
}

/**
 * Mounts real Indian heritage mandala artwork (`indian-mandala-art.png`) when available,
 * and seamlessly falls back to an ornate multi-ring Gujarati Prabhamandala SVG.
 * Automatically pauses rotation when scrolled out of view.
 */
export function renderProceduralMandala(
  target: HTMLElement | string,
  options: MandalaOptions = {}
): Svg | null {
  const container =
    typeof target === 'string' ? document.querySelector<HTMLElement>(target) : target;
  if (!container) return null;

  const {
    petals = 16,
    strokeColor = '#c89b3c',
    accentColor = '#7a1919',
    className = 'w-full h-full',
    artSrc = './indian-mandala-art.png',
  } = options;

  container.replaceChildren();

  const drawFallback = (): Svg => {
    container.replaceChildren();
    const draw = SVG()
      .addTo(container)
      .viewbox(0, 0, 240, 240)
      .attr({ class: className, 'aria-hidden': 'true', focusable: 'false' });

    const cx = 120;
    const cy = 120;

    // Outer scalloped temple arch ring
    const step = 360 / petals;
    const outerArch = draw.group();
    for (let i = 0; i < petals; i++) {
      const a = i * step;
      outerArch
        .path(`M ${cx - 10} 18 Q ${cx} 4 ${cx + 10} 18`)
        .fill('none')
        .stroke({ color: strokeColor, width: 1.1 })
        .rotate(a, cx, cy);

      outerArch
        .circle(2.4)
        .center(cx, 7)
        .fill(strokeColor)
        .opacity(0.85)
        .rotate(a, cx, cy);
    }

    // Concentric heritage beaded rings
    draw.circle(204).center(cx, cy).fill('none').stroke({ color: strokeColor, width: 1.1 });
    draw.circle(194).center(cx, cy).fill('none').stroke({ color: strokeColor, width: 0.9, dasharray: '2 4' });
    draw.circle(164).center(cx, cy).fill('none').stroke({ color: strokeColor, width: 1.1 });

    // Ornate lotus petals ring
    const lotusGroup = draw.group();
    for (let i = 0; i < petals; i++) {
      const a = i * step;
      lotusGroup
        .path(`M ${cx} 24 Q ${cx + 12} 46 ${cx} 62 Q ${cx - 12} 46 ${cx} 24 Z`)
        .fill('none')
        .stroke({ color: strokeColor, width: 1 })
        .rotate(a, cx, cy);

      lotusGroup
        .path(`M ${cx} 36 Q ${cx + 6} 50 ${cx} 60 Q ${cx - 6} 50 ${cx} 36 Z`)
        .fill('none')
        .stroke({ color: accentColor, width: 0.7, opacity: 0.45 })
        .rotate(a + step / 2, cx, cy);
    }

    // Inner sacred chakra & lotus core
    draw.circle(116).center(cx, cy).fill('none').stroke({ color: strokeColor, width: 1, dasharray: '3 3' });
    draw.circle(78).center(cx, cy).fill('none').stroke({ color: strokeColor, width: 1.1 });
    draw.circle(10).center(cx, cy).fill(strokeColor).opacity(0.45);
    return draw;
  };

  // Try loading real Indian heritage mandala artwork first; fallback cleanly if not placed yet
  const img = new Image();
  img.alt = '';
  img.setAttribute('aria-hidden', 'true');
  img.className = `${className} object-contain select-none`;
  img.onload = () => {
    container.replaceChildren(img);
  };
  img.onerror = () => {
    drawFallback();
  };
  img.src = artSrc;

  // Render fallback immediately while image checks/loads so there is zero layout flash
  const svg = drawFallback();

  if ('IntersectionObserver' in window) {
    const observer = new IntersectionObserver(
      ([entry]) => {
        container.classList.toggle('is-paused', !entry.isIntersecting);
      },
      { threshold: 0.02 }
    );
    observer.observe(container);
  }

  return svg;
}
