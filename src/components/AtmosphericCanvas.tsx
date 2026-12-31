import { useEffect, useRef } from 'react';
import { ThemeMode } from '../hooks/useTheme';
import { scrollVelocityRef } from '../hooks/useSmoothScroll';

interface AtmosphericCanvasProps {
  theme: ThemeMode;
}

interface Particle {
  x: number;
  y: number;
  size: number;
  depth: number; // 0.35 (far) .. 1.35 (near foreground)
  vx: number;
  vy: number;
  angle: number;
  spin: number;
  swayPhase: number;
  swayAmp: number;
  opacity: number;
  hueIndex: number;
}

const SAKURA_PALETTE = [
  'rgba(244, 198, 212,',
  'rgba(235, 168, 190,',
  'rgba(252, 224, 232,',
  'rgba(222, 148, 174,',
];

const ORB_PALETTE = [
  [245, 210, 138], // warm amber gold
  [255, 240, 200], // champagne light
  [142, 198, 232], // ethereal cyan
  [230, 182, 200], // dusk sakura glow
];

function createParticle(width: number, height: number, scatterY = true): Particle {
  const depth = 0.35 + Math.random() * 0.95;
  return {
    x: Math.random() * width,
    y: scatterY ? Math.random() * height : -30 - Math.random() * 80,
    size: 4.5 + Math.random() * 7.5 * depth,
    depth,
    vx: 0.25 + Math.random() * 0.45,
    vy: 0.42 + Math.random() * 0.65,
    angle: Math.random() * Math.PI * 2,
    spin: (Math.random() - 0.5) * 0.025,
    swayPhase: Math.random() * Math.PI * 2,
    swayAmp: 0.4 + Math.random() * 0.9,
    opacity: 0.28 + Math.random() * 0.5,
    hueIndex: Math.floor(Math.random() * 4),
  };
}

function drawSakuraPetal(ctx: CanvasRenderingContext2D, p: Particle, time: number) {
  ctx.save();
  ctx.translate(p.x, p.y);
  ctx.rotate(p.angle);

  // Subtle 3D flutter illusion
  const flutter = 0.45 + 0.55 * Math.abs(Math.cos(time * 0.0012 * p.depth + p.swayPhase));
  ctx.scale(1, flutter);

  const s = p.size;
  ctx.beginPath();
  ctx.moveTo(0, s * 0.65);
  ctx.bezierCurveTo(-s * 0.95, s * 0.25, -s * 0.9, -s * 0.75, -s * 0.16, -s * 0.85);
  // Iconic sakura petal tip notch
  ctx.lineTo(0, -s * 0.55);
  ctx.lineTo(s * 0.16, -s * 0.85);
  ctx.bezierCurveTo(s * 0.9, -s * 0.75, s * 0.95, s * 0.25, 0, s * 0.65);
  ctx.closePath();

  const colorPrefix = SAKURA_PALETTE[p.hueIndex];
  const grad = ctx.createLinearGradient(0, -s, 0, s * 0.7);
  grad.addColorStop(0, `${colorPrefix} ${Math.min(0.92, p.opacity * 1.15)})`);
  grad.addColorStop(1, `${colorPrefix} ${p.opacity * 0.65})`);
  ctx.fillStyle = grad;
  ctx.fill();
  ctx.restore();
}

function drawLightOrb(ctx: CanvasRenderingContext2D, p: Particle, time: number) {
  const pulse = 0.78 + 0.22 * Math.sin(time * 0.0018 + p.swayPhase);
  const r = p.size * (2.3 + p.depth * 1.1) * pulse;
  const [cr, cg, cb] = ORB_PALETTE[p.hueIndex];
  const alpha = p.opacity * 0.62 * pulse;

  const grad = ctx.createRadialGradient(p.x, p.y, 0, p.x, p.y, r);
  grad.addColorStop(0, `rgba(255, 250, 232, ${Math.min(0.95, alpha * 1.45)})`);
  grad.addColorStop(0.28, `rgba(${cr}, ${cg}, ${cb}, ${alpha * 0.82})`);
  grad.addColorStop(0.62, `rgba(${cr}, ${cg}, ${cb}, ${alpha * 0.22})`);
  grad.addColorStop(1, `rgba(${cr}, ${cg}, ${cb}, 0)`);

  ctx.beginPath();
  ctx.arc(p.x, p.y, r, 0, Math.PI * 2);
  ctx.fillStyle = grad;
  ctx.fill();
}

export function AtmosphericCanvas({ theme }: AtmosphericCanvasProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const themeRef = useRef<ThemeMode>(theme);
  const pointerRef = useRef<{ x: number; y: number; active: boolean }>({
    x: -1000,
    y: -1000,
    active: false,
  });

  useEffect(() => {
    themeRef.current = theme;
  }, [theme]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    let width = window.innerWidth;
    let height = window.innerHeight;
    let dpr = Math.min(window.devicePixelRatio || 1, 2);

    const resize = () => {
      width = window.innerWidth;
      height = window.innerHeight;
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize();

    const count = width < 768 ? 20 : 38;
    const particles: Particle[] = Array.from({ length: count }, () =>
      createParticle(width, height, true)
    );

    const handleMove = (e: PointerEvent) => {
      pointerRef.current = { x: e.clientX, y: e.clientY, active: true };
    };
    const handleLeave = () => {
      pointerRef.current.active = false;
    };

    window.addEventListener('resize', resize, { passive: true });
    window.addEventListener('pointermove', handleMove, { passive: true });
    window.addEventListener('pointerleave', handleLeave, { passive: true });

    let rafId = 0;
    let lastTime = performance.now();

    const renderFrame = (time: number) => {
      if (document.hidden) {
        rafId = window.requestAnimationFrame(renderFrame);
        return;
      }
      const dt = Math.min(40, time - lastTime) / 16.667;
      lastTime = time;

      ctx.clearRect(0, 0, width, height);

      const currentTheme = themeRef.current;
      const scrollBreeze = Math.max(-6, Math.min(6, scrollVelocityRef.current * 0.25));

      for (const p of particles) {
        if (!prefersReduced) {
          const sway = Math.sin(time * 0.0009 + p.swayPhase) * p.swayAmp;

          if (currentTheme === 'spring') {
            // Sakura petals drift diagonally down with subtle scroll-breeze coupling
            p.x += (p.vx * p.depth + sway * 0.35 + scrollBreeze * 0.28) * dt;
            p.y += (p.vy * p.depth + Math.abs(scrollBreeze) * 0.22 * p.depth) * dt;
            p.angle += p.spin * dt;
          } else {
            // Light Orbs ascend calmly in the Illusionary World
            p.x += (sway * 0.32 + Math.sin(time * 0.0004 + p.hueIndex) * 0.15) * dt;
            p.y -= (p.vy * 0.55 * p.depth + Math.abs(scrollBreeze) * 0.16 * p.depth) * dt;
          }

          // Whisper-soft cursor deflection
          if (pointerRef.current.active) {
            const dx = p.x - pointerRef.current.x;
            const dy = p.y - pointerRef.current.y;
            const distSq = dx * dx + dy * dy;
            if (distSq < 15000 && distSq > 1) {
              const dist = Math.sqrt(distSq);
              const force = (1 - dist / 122) * 0.45 * p.depth;
              p.x += (dx / dist) * force * dt;
              p.y += (dy / dist) * force * dt;
            }
          }

          // Seamless edge wrapping
          const pad = 44;
          if (p.x > width + pad) p.x = -pad;
          if (p.x < -pad) p.x = width + pad;
          if (currentTheme === 'spring' && p.y > height + pad) {
            p.y = -pad;
            p.x = Math.random() * width;
          } else if (currentTheme === 'illusion' && p.y < -pad) {
            p.y = height + pad;
            p.x = Math.random() * width;
          }
        }

        if (currentTheme === 'spring') {
          drawSakuraPetal(ctx, p, time);
        } else {
          drawLightOrb(ctx, p, time);
        }
      }

      if (!prefersReduced) {
        rafId = window.requestAnimationFrame(renderFrame);
      }
    };

    rafId = window.requestAnimationFrame(renderFrame);

    return () => {
      window.cancelAnimationFrame(rafId);
      window.removeEventListener('resize', resize);
      window.removeEventListener('pointermove', handleMove);
      window.removeEventListener('pointerleave', handleLeave);
    };
  }, [theme]);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="fixed inset-0 z-10 h-full w-full pointer-events-none"
    />
  );
}
