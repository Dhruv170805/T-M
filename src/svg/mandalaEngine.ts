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
}

/**
 * Procedurally generates an ornate Royal Gujarati Mandala using @svgdotjs/svg.js.
 */
export function renderProceduralMandala(
  target: HTMLElement | string,
  options: MandalaOptions = {}
): Svg | null {
  const container =
    typeof target === 'string' ? document.querySelector<HTMLElement>(target) : target;
  if (!container) return null;

  const {
    petals = 12,
    strokeColor = '#c89b3c',
    accentColor = '#d94e32',
    className = 'w-full h-full',
  } = options;

  container.innerHTML = '';

  const draw = SVG()
    .addTo(container)
    .viewbox(0, 0, 200, 200)
    .attr({ class: className, 'aria-hidden': 'true' });

  const cx = 100;
  const cy = 100;

  // Outer dashed sacred ring
  draw
    .circle(184)
    .center(cx, cy)
    .fill('none')
    .stroke({ color: strokeColor, width: 1, dasharray: '4 4' });

  // Secondary framing ring
  draw
    .circle(154)
    .center(cx, cy)
    .fill('none')
    .stroke({ color: strokeColor, width: 1.2 });

  // Outer lotus petals
  const outerGroup = draw.group();
  const step = 360 / petals;
  for (let i = 0; i < petals; i++) {
    outerGroup
      .path(`M ${cx} 8 Q ${cx + 14} 40 ${cx} 54 Q ${cx - 14} 40 ${cx} 8 Z`)
      .fill('none')
      .stroke({ color: strokeColor, width: 1 })
      .rotate(i * step, cx, cy);
  }

  // Inner rangoli diamond star
  const innerGroup = draw.group();
  for (let i = 0; i < petals; i++) {
    innerGroup
      .path(`M ${cx} 34 L ${cx + 7} 52 L ${cx} 68 L ${cx - 7} 52 Z`)
      .fill('none')
      .stroke({ color: strokeColor, width: 0.9, opacity: 0.75 })
      .rotate(i * step + step / 2, cx, cy);
  }

  // Inner dotted ring
  draw
    .circle(108)
    .center(cx, cy)
    .fill('none')
    .stroke({ color: strokeColor, width: 1, dasharray: '2 3' });

  // Central bindu & lotus ring
  draw
    .circle(56)
    .center(cx, cy)
    .fill('none')
    .stroke({ color: strokeColor, width: 1.2 });

  draw.circle(8).center(cx, cy).fill(accentColor).opacity(0.65);

  return draw;
}
