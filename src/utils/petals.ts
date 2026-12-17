interface Petal {
  x: number;
  y: number;
  r: number;
  speedY: number;
  speedX: number;
  angle: number;
  spin: number;
  color: string;
  opacity: number;
}

const PETAL_PALETTE = ['#f4b41a', '#ffd24c', '#d94e32', '#e87a90', '#c89b3c', '#b0222b'];

/**
 * Initializes the falling sunflower, marigold & rose petal canvas animation.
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
  let petals: Petal[] = [];

  const resize = (): void => {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
  };
  window.addEventListener('resize', resize);
  resize();

  const createPetal = (startTop = true): Petal => ({
    x: Math.random() * canvas.width,
    y: startTop ? -20 : Math.random() * canvas.height,
    r: Math.random() * 5.5 + 4.5,
    speedY: Math.random() * 1.15 + 0.65,
    speedX: Math.random() * 0.9 - 0.45,
    angle: Math.random() * 360,
    spin: Math.random() * 1.6 - 0.8,
    color: PETAL_PALETTE[Math.floor(Math.random() * PETAL_PALETTE.length)],
    opacity: Math.random() * 0.4 + 0.48,
  });

  for (let i = 0; i < 28; i++) {
    petals.push(createPetal(false));
  }

  const spawnBurst = (): void => {
    if (!petalsActive) return;
    for (let i = 0; i < 18; i++) {
      const p = createPetal(true);
      p.y = Math.random() * (canvas.height * 0.35);
      p.speedY += 0.8;
      petals.push(p);
    }
    window.setTimeout(() => {
      if (petals.length > 32) petals = petals.slice(0, 28);
    }, 4500);
  };

  const animate = (): void => {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    if (petalsActive) {
      petals.forEach((p, idx) => {
        p.y += p.speedY;
        p.x += p.speedX + Math.sin(p.y * 0.012) * 0.35;
        p.angle += p.spin;
        ctx.save();
        ctx.translate(p.x, p.y);
        ctx.rotate((p.angle * Math.PI) / 180);
        ctx.globalAlpha = p.opacity;
        ctx.fillStyle = p.color;
        ctx.beginPath();
        ctx.ellipse(0, 0, p.r, p.r * 0.56, 0, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();

        if (p.y > canvas.height + 24) {
          petals[idx] = createPetal(true);
        }
      });
    }
    window.requestAnimationFrame(animate);
  };

  window.requestAnimationFrame(animate);

  if (toggleBtn) {
    toggleBtn.style.opacity = petalsActive ? '1' : '0.45';
    toggleBtn.addEventListener('click', () => {
      petalsActive = !petalsActive;
      toggleBtn.style.opacity = petalsActive ? '1' : '0.45';
      toggleBtn.setAttribute('aria-pressed', String(petalsActive));
    });
  }

  return { spawnBurst };
}
