type FlowerKind =
  | 'crimsonRose'
  | 'blushRose'
  | 'deepMaroonRose'
  | 'marigold'
  | 'mogra'
  | 'sunflower';

interface FallingFlower {
  kind: FlowerKind;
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

const FLOWER_WEIGHTS: FlowerKind[] = [
  'crimsonRose',
  'crimsonRose',
  'crimsonRose',
  'blushRose',
  'blushRose',
  'deepMaroonRose',
  'marigold',
  'marigold',
  'mogra',
  'sunflower',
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

  // Organic cupped rose petal silhouette
  const drawPath = (): void => {
    ctx.beginPath();
    ctx.moveTo(0, 34); // Narrow base attachment
    ctx.bezierCurveTo(-24, 24, -36, -4, -22, -26);
    ctx.bezierCurveTo(-13, -38, -3, -34, 0, -28); // Natural soft rose-petal notch
    ctx.bezierCurveTo(4, -35, 16, -38, 24, -24);
    ctx.bezierCurveTo(36, -2, 24, 24, 0, 34);
    ctx.closePath();
  };

  const grad = ctx.createRadialGradient(-4, -10, 4, 0, 4, 42);
  grad.addColorStop(0, tipLight);
  grad.addColorStop(0.52, midTone);
  grad.addColorStop(1, baseDark);

  drawPath();
  ctx.fillStyle = grad;
  ctx.fill();

  // Subtle rim highlight along curled upper edge
  ctx.strokeStyle = 'rgba(255, 242, 236, 0.38)';
  ctx.lineWidth = 1.4;
  ctx.stroke();

  // Delicate botanical petal veins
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
 * Draws a rich layered Indian wedding Marigold (Genda Phool) blossom.
 */
function buildMarigoldSprite(): HTMLCanvasElement {
  const S = 96;
  const [c, ctx] = createOffscreen(S);
  const cx = S / 2;
  const cy = S / 2;

  ctx.save();
  ctx.translate(cx, cy);

  const layers = [
    { count: 14, radius: 30, petalW: 11, colorA: '#d95b12', colorB: '#f29a1a' },
    { count: 11, radius: 21, petalW: 9.5, colorA: '#eb7d15', colorB: '#ffb92c' },
    { count: 8, radius: 12, petalW: 7.5, colorA: '#f59f18', colorB: '#ffe066' },
  ];

  layers.forEach((layer, li) => {
    const step = (Math.PI * 2) / layer.count;
    for (let i = 0; i < layer.count; i++) {
      ctx.save();
      ctx.rotate(i * step + li * 0.28);
      const grad = ctx.createRadialGradient(0, -layer.radius * 0.45, 1, 0, -layer.radius * 0.5, layer.radius);
      grad.addColorStop(0, layer.colorB);
      grad.addColorStop(1, layer.colorA);

      ctx.beginPath();
      ctx.moveTo(0, 0);
      ctx.bezierCurveTo(-layer.petalW, -layer.radius * 0.45, -layer.petalW * 0.8, -layer.radius, 0, -layer.radius);
      ctx.bezierCurveTo(layer.petalW * 0.8, -layer.radius, layer.petalW, -layer.radius * 0.45, 0, 0);
      ctx.closePath();
      ctx.fillStyle = grad;
      ctx.fill();
      ctx.strokeStyle = 'rgba(138, 42, 6, 0.25)';
      ctx.lineWidth = 0.7;
      ctx.stroke();
      ctx.restore();
    }
  });

  // Warm saffron center
  ctx.beginPath();
  ctx.arc(0, 0, 5.5, 0, Math.PI * 2);
  ctx.fillStyle = '#c4460b';
  ctx.fill();

  ctx.restore();
  return c;
}

/**
 * Draws a delicate 5-petal white Indian Mogra (Jasmine) wedding blossom.
 */
function buildMograSprite(): HTMLCanvasElement {
  const S = 84;
  const [c, ctx] = createOffscreen(S);
  const cx = S / 2;
  const cy = S / 2;

  ctx.save();
  ctx.translate(cx, cy);

  const petals = 6;
  const step = (Math.PI * 2) / petals;
  for (let i = 0; i < petals; i++) {
    ctx.save();
    ctx.rotate(i * step);
    const grad = ctx.createLinearGradient(0, 0, 0, -30);
    grad.addColorStop(0, '#f4ebd8');
    grad.addColorStop(0.5, '#fffdf8');
    grad.addColorStop(1, '#ffffff');

    ctx.beginPath();
    ctx.moveTo(0, -2);
    ctx.bezierCurveTo(-11, -10, -10, -26, 0, -31);
    ctx.bezierCurveTo(10, -26, 11, -10, 0, -2);
    ctx.closePath();
    ctx.fillStyle = grad;
    ctx.fill();
    ctx.strokeStyle = 'rgba(200, 155, 60, 0.35)';
    ctx.lineWidth = 0.9;
    ctx.stroke();
    ctx.restore();
  }

  // Golden pollen center
  const centerGrad = ctx.createRadialGradient(0, 0, 1, 0, 0, 7);
  centerGrad.addColorStop(0, '#ffe47a');
  centerGrad.addColorStop(1, '#d49a2a');
  ctx.beginPath();
  ctx.arc(0, 0, 6.2, 0, Math.PI * 2);
  ctx.fillStyle = centerGrad;
  ctx.fill();

  ctx.restore();
  return c;
}

/**
 * Draws a crisp mini sunflower fallback sprite (upgraded automatically if sunflower.png loads).
 */
function buildSunflowerFallbackSprite(): HTMLCanvasElement {
  const S = 96;
  const [c, ctx] = createOffscreen(S);
  const cx = S / 2;
  const cy = S / 2;

  ctx.save();
  ctx.translate(cx, cy);

  const count = 14;
  const step = (Math.PI * 2) / count;
  for (let i = 0; i < count; i++) {
    ctx.save();
    ctx.rotate(i * step);
    const grad = ctx.createLinearGradient(0, -8, 0, -36);
    grad.addColorStop(0, '#d98a0b');
    grad.addColorStop(0.55, '#f4b41a');
    grad.addColorStop(1, '#ffe46b');

    ctx.beginPath();
    ctx.moveTo(0, -8);
    ctx.quadraticCurveTo(-7, -22, 0, -36);
    ctx.quadraticCurveTo(7, -22, 0, -8);
    ctx.closePath();
    ctx.fillStyle = grad;
    ctx.fill();
    ctx.restore();
  }

  const coreGrad = ctx.createRadialGradient(-2, -2, 2, 0, 0, 13);
  coreGrad.addColorStop(0, '#6e3a16');
  coreGrad.addColorStop(1, '#361705');
  ctx.beginPath();
  ctx.arc(0, 0, 12.5, 0, Math.PI * 2);
  ctx.fillStyle = coreGrad;
  ctx.fill();

  ctx.restore();
  return c;
}

/**
 * Initializes the DPR-aware falling real rose petals, marigold (genda),
 * white mogra jasmine & sunflower canvas animation.
 * Uses pre-rendered offscreen sprites + 3D flutter physics for silky 60fps performance.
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
  let flowers: FallingFlower[] = [];

  // Pre-render crisp botanical sprites once
  const sprites: Record<FlowerKind, HTMLCanvasElement | HTMLImageElement> = {
    crimsonRose: buildRosePetalSprite('#6b0f1a', '#b81d33', '#e85a6f', 'rgba(92, 10, 22, 0.22)'),
    blushRose: buildRosePetalSprite('#c45b74', '#e88da1', '#ffd6df', 'rgba(168, 66, 90, 0.22)'),
    deepMaroonRose: buildRosePetalSprite('#4a0a12', '#871825', '#c93c4d', 'rgba(60, 6, 12, 0.24)'),
    marigold: buildMarigoldSprite(),
    mogra: buildMograSprite(),
    sunflower: buildSunflowerFallbackSprite(),
  };

  // Enhance sunflower particles with the real transparent sunflower.png asset once loaded
  const sunflowerImg = new Image();
  sunflowerImg.src = 'sunflower.png';
  sunflowerImg.onload = () => {
    sprites.sunflower = sunflowerImg;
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

  const createFlower = (startTop = true): FallingFlower => {
    const kind = FLOWER_WEIGHTS[Math.floor(Math.random() * FLOWER_WEIGHTS.length)];
    const isBlossom = kind === 'marigold' || kind === 'mogra' || kind === 'sunflower';
    const baseSize = isBlossom ? 18 + Math.random() * 10 : 15 + Math.random() * 11;

    return {
      kind,
      x: Math.random() * width,
      y: startTop ? -30 - Math.random() * 40 : Math.random() * height,
      size: baseSize,
      speedY: isBlossom ? 0.55 + Math.random() * 0.65 : 0.65 + Math.random() * 0.9,
      speedX: (Math.random() - 0.5) * 0.55,
      angle: Math.random() * Math.PI * 2,
      spin: (Math.random() - 0.5) * 0.024,
      phase: Math.random() * Math.PI * 2,
      swayAmp: isBlossom ? 0.45 + Math.random() * 0.35 : 0.65 + Math.random() * 0.55,
      tilt: Math.random() * Math.PI * 2,
      tiltSpeed: isBlossom ? 0.012 + Math.random() * 0.014 : 0.022 + Math.random() * 0.024,
      opacity: 0.72 + Math.random() * 0.24,
    };
  };

  const baseCount = width < 640 ? 18 : 26;
  for (let i = 0; i < baseCount; i++) {
    flowers.push(createFlower(false));
  }

  /**
   * Celebratory floral shower (Pushpa Varsha) triggered when opening the royal scroll.
   */
  const spawnBurst = (): void => {
    if (!petalsActive) return;
    for (let i = 0; i < 20; i++) {
      const f = createFlower(true);
      f.y = Math.random() * (height * 0.28);
      f.speedY += 0.65;
      flowers.push(f);
    }
    window.setTimeout(() => {
      if (flowers.length > baseCount + 4) {
        flowers = flowers.slice(0, baseCount);
      }
    }, 5200);
  };

  const animate = (): void => {
    if (document.hidden) return;
    ctx.clearRect(0, 0, width, height);

    if (petalsActive) {
      for (let idx = 0; idx < flowers.length; idx++) {
        const f = flowers[idx];
        f.y += f.speedY;
        f.phase += 0.016;
        f.x += f.speedX + Math.sin(f.phase) * f.swayAmp;
        f.angle += f.spin;
        f.tilt += f.tiltSpeed;

        const sprite = sprites[f.kind];
        const half = f.size / 2;
        // 3D tumbling flutter effect (clamped so blossoms stay graceful)
        const isPetal =
          f.kind === 'crimsonRose' || f.kind === 'blushRose' || f.kind === 'deepMaroonRose';
        const flutterY = isPetal
          ? Math.max(0.35, Math.abs(Math.cos(f.tilt)))
          : 0.78 + 0.22 * Math.cos(f.tilt);

        ctx.save();
        ctx.translate(f.x, f.y);
        ctx.rotate(f.angle);
        ctx.scale(1, flutterY);
        ctx.globalAlpha = f.opacity;
        ctx.shadowColor = 'rgba(82, 15, 15, 0.14)';
        ctx.shadowBlur = 4;
        ctx.shadowOffsetY = 2;
        ctx.drawImage(sprite, -half, -half, f.size, f.size);
        ctx.restore();

        if (f.y > height + 36 || f.x < -40 || f.x > width + 40) {
          flowers[idx] = createFlower(true);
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
