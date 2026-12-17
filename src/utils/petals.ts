interface Petal {
  x: number;
  y: number;
  r: number;
  speedY: number;
  speedX: number;
  angle: number;
  spin: number;
  phase: number;
  color: string;
  opacity: number;
}

const PETAL_PALETTE = ['#f4b41a', '#ffd24c', '#d94e32', '#e87a90', '#c89b3c', '#b0222b'];

/**
 * Initializes the DPR-aware falling sunflower, marigold & rose petal canvas animation.
 * Automatically pauses when the browser tab is hidden or reduced motion is preferred.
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
  let petals: Petal[] = [];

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

  const createPetal = (startTop = true): Petal => ({
    x: Math.random() * width,
    y: startTop ? -20 : Math.random() * height,
    r: Math.random() * 5.2 + 4.2,
    speedY: Math.random() * 1.05 + 0.55,
    speedX: Math.random() * 0.8 - 0.4,
    angle: Math.random() * Math.PI * 2,
    spin: (Math.random() - 0.5) * 0.032,
    phase: Math.random() * Math.PI * 2,
    color: PETAL_PALETTE[Math.floor(Math.random() * PETAL_PALETTE.length)],
    opacity: Math.random() * 0.4 + 0.46,
  });

  const baseCount = width < 640 ? 20 : 28;
  for (let i = 0; i < baseCount; i++) {
    petals.push(createPetal(false));
  }

  const spawnBurst = (): void => {
    if (!petalsActive) return;
    for (let i = 0; i < 16; i++) {
      const p = createPetal(true);
      p.y = Math.random() * (height * 0.35);
      p.speedY += 0.75;
      petals.push(p);
    }
    window.setTimeout(() => {
      if (petals.length > baseCount + 4) {
        petals = petals.slice(0, baseCount);
      }
    }, 4500);
  };

  const animate = (): void => {
    if (document.hidden) return;
    ctx.clearRect(0, 0, width, height);

    if (petalsActive) {
      for (let idx = 0; idx < petals.length; idx++) {
        const p = petals[idx];
        p.y += p.speedY;
        p.phase += 0.014;
        p.x += p.speedX + Math.sin(p.phase) * 0.38;
        p.angle += p.spin;

        ctx.save();
        ctx.translate(p.x, p.y);
        ctx.rotate(p.angle);
        ctx.globalAlpha = p.opacity;
        ctx.fillStyle = p.color;
        ctx.beginPath();
        ctx.ellipse(0, 0, p.r, p.r * 0.56, 0, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();

        if (p.y > height + 24) {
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
