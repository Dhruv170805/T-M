type PetalKind =
  | 'crimsonRose'
  | 'blushRose'
  | 'deepMaroonRose'
  | 'marigoldPetal'
  | 'saffronPetal'
  | 'ivoryPetal';

interface FallingPetal {
  kind: PetalKind;
  x: number;
  y: number;
  size: number;
  speedY: number;
  speedX: number;
  angle: number;
  spin: number;
  phase: number;
  swayAmp: number;
  tilt: number;
  tiltSpeed: number;
  opacity: number;
}

const PETAL_WEIGHTS: PetalKind[] = [
  'crimsonRose',
  'crimsonRose',
  'crimsonRose',
  'blushRose',
  'blushRose',
  'deepMaroonRose',
  'marigoldPetal',
  'marigoldPetal',
  'saffronPetal',
  'ivoryPetal',
];

function createOffscreen(size: number): [HTMLCanvasElement, CanvasRenderingContext2D] {
  const c = document.createElement('canvas');
  c.width = size;
  c.height = size;
  const ctx = c.getContext('2d')!;
  return [c, ctx];
}

/**
 * Draws a realistic cupped rose petal with velvety radial gradient,
 * curled tip notch, and delicate botanical veins.
 */
function buildRosePetalSprite(
  baseDark: string,
  midTone: string,
  tipLight: string,
  veinColor: string
): HTMLCanvasElement {
  const S = 96;
  const [c, ctx] = createOffscreen(S);
  const cx = S / 2;
  const cy = S / 2;

  ctx.save();
  ctx.translate(cx, cy);

  ctx.beginPath();
  ctx.moveTo(0, 34);
  ctx.bezierCurveTo(-24, 24, -36, -4, -22, -26);
  ctx.bezierCurveTo(-13, -38, -3, -34, 0, -28);
  ctx.bezierCurveTo(4, -35, 16, -38, 24, -24);
  ctx.bezierCurveTo(36, -2, 24, 24, 0, 34);
  ctx.closePath();

  const grad = ctx.createRadialGradient(-4, -10, 4, 0, 4, 42);
  grad.addColorStop(0, tipLight);
  grad.addColorStop(0.52, midTone);
  grad.addColorStop(1, baseDark);

  ctx.fillStyle = grad;
  ctx.fill();

  ctx.strokeStyle = 'rgba(255, 242, 236, 0.38)';
  ctx.lineWidth = 1.4;
  ctx.stroke();

  ctx.strokeStyle = veinColor;
  ctx.lineWidth = 0.9;
  ctx.beginPath();
  ctx.moveTo(0, 30);
  ctx.quadraticCurveTo(-1, 4, 0, -24);
  ctx.moveTo(0, 22);
  ctx.quadraticCurveTo(-11, 6, -16, -14);
  ctx.moveTo(0, 22);
  ctx.quadraticCurveTo(11, 6, 16, -14);
  ctx.moveTo(0, 10);
  ctx.quadraticCurveTo(-8, -2, -10, -20);
  ctx.moveTo(0, 10);
  ctx.quadraticCurveTo(8, -2, 10, -20);
  ctx.stroke();

  ctx.restore();
  return c;
}

/**
 * Draws a slender, slightly ruffled marigold / jasmine loose petal.
 */
function buildSlenderPetalSprite(
  baseDark: string,
  midTone: string,
  tipLight: string,
  edgeStroke: string
): HTMLCanvasElement {
  const S = 88;
  const [c, ctx] = createOffscreen(S);
  const cx = S / 2;
  const cy = S / 2;

  ctx.save();
  ctx.translate(cx, cy);

  ctx.beginPath();
  ctx.moveTo(0, 32);
  ctx.bezierCurveTo(-14, 18, -18, -12, -8, -28);
  ctx.quadraticCurveTo(0, -35, 8, -28);
  ctx.bezierCurveTo(18, -12, 14, 18, 0, 32);
  ctx.closePath();

  const grad = ctx.createLinearGradient(0, -32, 0, 32);
  grad.addColorStop(0, tipLight);
  grad.addColorStop(0.55, midTone);
  grad.addColorStop(1, baseDark);

  ctx.fillStyle = grad;
  ctx.fill();
  ctx.strokeStyle = edgeStroke;
  ctx.lineWidth = 1;
  ctx.stroke();

  // Subtle center crease
  ctx.strokeStyle = 'rgba(255, 255, 255, 0.28)';
  ctx.lineWidth = 0.8;
  ctx.beginPath();
  ctx.moveTo(0, 26);
  ctx.quadraticCurveTo(-1, 0, 0, -24);
  ctx.stroke();

  ctx.restore();
  return c;
}

/**
 * Initializes the DPR-aware falling loose petals canvas animation (petals only, no whole flowers).
 * Uses pre-rendered offscreen sprites + 3D tumbling flutter physics for silky 60fps performance.
 */
export function initPetals(canvasId: string, toggleBtnId: string): { spawnBurst: () => void } {
  const canvas = document.getElementById(canvasId) as HTMLCanvasElement | null;
  const toggleBtn = document.getElementById(toggleBtnId);

  if (!canvas) {
    return { spawnBurst: () => undefined };
  }

  const ctx = canvas.getContext('2d');
  if (!ctx) {
    return { spawnBurst: () => undefined };
  }

  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  let petalsActive = !prefersReducedMotion;
  let width = window.innerWidth;
  let height = window.innerHeight;
  let rafId = 0;
  let petals: FallingPetal[] = [];

  const sprites: Record<PetalKind, HTMLCanvasElement> = {
    crimsonRose: buildRosePetalSprite('#6b0f1a', '#b81d33', '#e85a6f', 'rgba(92, 10, 22, 0.22)'),
    blushRose: buildRosePetalSprite('#c45b74', '#e88da1', '#ffd6df', 'rgba(168, 66, 90, 0.22)'),
    deepMaroonRose: buildRosePetalSprite('#4a0a12', '#871825', '#c93c4d', 'rgba(60, 6, 12, 0.24)'),
    marigoldPetal: buildSlenderPetalSprite('#c9580c', '#f4a31a', '#ffe066', 'rgba(168, 72, 10, 0.25)'),
    saffronPetal: buildSlenderPetalSprite('#b83b0e', '#e86f1c', '#ffb74d', 'rgba(140, 42, 8, 0.25)'),
    ivoryPetal: buildSlenderPetalSprite('#e6d5b8', '#fbf6ec', '#ffffff', 'rgba(200, 155, 60, 0.32)'),
  };

  const resize = (): void => {
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    width = window.innerWidth;
    height = window.innerHeight;
    canvas.width = Math.floor(width * dpr);
    canvas.height = Math.floor(height * dpr);
    canvas.style.width = `${width}px`;
    canvas.style.height = `${height}px`;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  };

  window.addEventListener('resize', resize, { passive: true });
  resize();

  const createPetal = (startTop = true): FallingPetal => {
    const kind = PETAL_WEIGHTS[Math.floor(Math.random() * PETAL_WEIGHTS.length)];
    return {
      kind,
      x: Math.random() * width,
      y: startTop ? -30 - Math.random() * 40 : Math.random() * height,
      size: 14 + Math.random() * 11,
      speedY: 0.6 + Math.random() * 0.85,
      speedX: (Math.random() - 0.5) * 0.55,
      angle: Math.random() * Math.PI * 2,
      spin: (Math.random() - 0.5) * 0.026,
      phase: Math.random() * Math.PI * 2,
      swayAmp: 0.6 + Math.random() * 0.55,
      tilt: Math.random() * Math.PI * 2,
      tiltSpeed: 0.022 + Math.random() * 0.024,
      opacity: 0.7 + Math.random() * 0.25,
    };
  };

  const baseCount = width < 640 ? 18 : 26;
  for (let i = 0; i < baseCount; i++) {
    petals.push(createPetal(false));
  }

  /**
   * Celebratory loose-petal shower triggered when opening the royal scroll or tapping peacocks.
   */
  const spawnBurst = (): void => {
    if (!petalsActive) return;
    for (let i = 0; i < 20; i++) {
      const p = createPetal(true);
      p.y = Math.random() * (height * 0.28);
      p.speedY += 0.65;
      petals.push(p);
    }
    window.setTimeout(() => {
      if (petals.length > baseCount + 4) {
        petals = petals.slice(0, baseCount);
      }
    }, 5200);
  };

  const animate = (): void => {
    if (document.hidden) return;
    ctx.clearRect(0, 0, width, height);

    if (petalsActive) {
      for (let idx = 0; idx < petals.length; idx++) {
        const p = petals[idx];
        p.y += p.speedY;
        p.phase += 0.016;
        p.x += p.speedX + Math.sin(p.phase) * p.swayAmp;
        p.angle += p.spin;
        p.tilt += p.tiltSpeed;

        const sprite = sprites[p.kind];
        const half = p.size / 2;
        const flutterY = Math.max(0.32, Math.abs(Math.cos(p.tilt)));

        ctx.save();
        ctx.translate(p.x, p.y);
        ctx.rotate(p.angle);
        ctx.scale(1, flutterY);
        ctx.globalAlpha = p.opacity;
        ctx.shadowColor = 'rgba(82, 15, 15, 0.14)';
        ctx.shadowBlur = 4;
        ctx.shadowOffsetY = 2;
        ctx.drawImage(sprite, -half, -half, p.size, p.size);
        ctx.restore();

        if (p.y > height + 36 || p.x < -40 || p.x > width + 40) {
          petals[idx] = createPetal(true);
        }
      }
    }

    rafId = window.requestAnimationFrame(animate);
  };

  const onVisibilityChange = (): void => {
    if (document.hidden) {
      window.cancelAnimationFrame(rafId);
    } else {
      rafId = window.requestAnimationFrame(animate);
    }
  };

  document.addEventListener('visibilitychange', onVisibilityChange);
  rafId = window.requestAnimationFrame(animate);

  if (toggleBtn) {
    toggleBtn.style.opacity = petalsActive ? '1' : '0.45';
    toggleBtn.setAttribute('aria-pressed', String(petalsActive));
    toggleBtn.addEventListener('click', () => {
      petalsActive = !petalsActive;
      toggleBtn.style.opacity = petalsActive ? '1' : '0.45';
      toggleBtn.setAttribute('aria-pressed', String(petalsActive));
      if (!petalsActive) {
        ctx.clearRect(0, 0, width, height);
      }
    });
  }

  return { spawnBurst };
}
