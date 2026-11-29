'use client';

import { useEffect, useRef, useCallback } from 'react';

// ---------------------------------------------------------------------------
// CinematicHero -- F1 trailer-style animated hero background
// Uses a single canvas layer for speed lines + light particles, with CSS
// layers for the ambient glow, grid, and vignette.  No Three.js needed.
// ---------------------------------------------------------------------------

interface Particle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  radius: number;
  alpha: number;
  color: string;
  life: number;
  maxLife: number;
}

interface SpeedLine {
  x: number;
  y: number;
  length: number;
  speed: number;
  alpha: number;
  width: number;
  color: string;
}

const COLORS = {
  red: '#E10600',
  cyan: '#00d2be',
  white: '#ffffff',
  warmWhite: '#ffeedd',
};

function randomBetween(min: number, max: number) {
  return Math.random() * (max - min) + min;
}

function pickColor(): string {
  const r = Math.random();
  if (r < 0.35) return COLORS.red;
  if (r < 0.55) return COLORS.cyan;
  if (r < 0.8) return COLORS.warmWhite;
  return COLORS.white;
}

export function CinematicHero() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const rafRef = useRef<number>(0);

  const init = useCallback(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d', { alpha: true });
    if (!ctx) return;

    let width = 0;
    let height = 0;

    const particles: Particle[] = [];
    const speedLines: SpeedLine[] = [];

    // ---- sizing ----
    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio, 2);
      const rect = canvas.parentElement?.getBoundingClientRect();
      width = rect?.width ?? window.innerWidth;
      height = rect?.height ?? 760;
      canvas.width = width * dpr;
      canvas.height = height * dpr;
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize();
    window.addEventListener('resize', resize);

    // ---- spawn helpers ----
    const spawnSpeedLine = (): SpeedLine => ({
      x: -randomBetween(100, 400),
      y: randomBetween(0, height),
      length: randomBetween(120, 500),
      speed: randomBetween(6, 18),
      alpha: randomBetween(0.08, 0.35),
      width: randomBetween(1, 3),
      color: pickColor(),
    });

    const spawnParticle = (): Particle => {
      const maxLife = randomBetween(60, 180);
      return {
        x: randomBetween(0, width),
        y: randomBetween(0, height),
        vx: randomBetween(1, 5),
        vy: randomBetween(-0.4, 0.4),
        radius: randomBetween(1, 3),
        alpha: 0,
        color: pickColor(),
        life: 0,
        maxLife,
      };
    };

    // initial population
    const lineCount = Math.min(Math.floor(width / 18), 80);
    const particleCount = Math.min(Math.floor(width / 25), 60);

    for (let i = 0; i < lineCount; i++) {
      const sl = spawnSpeedLine();
      sl.x = randomBetween(-sl.length, width + sl.length);
      speedLines.push(sl);
    }
    for (let i = 0; i < particleCount; i++) {
      const p = spawnParticle();
      p.life = randomBetween(0, p.maxLife);
      particles.push(p);
    }

    // ---- animation loop ----
    const animate = () => {
      ctx.clearRect(0, 0, width, height);

      // --- speed lines ---
      for (let i = speedLines.length - 1; i >= 0; i--) {
        const sl = speedLines[i];
        sl.x += sl.speed;

        if (sl.x - sl.length > width) {
          speedLines[i] = spawnSpeedLine();
          continue;
        }

        const gradient = ctx.createLinearGradient(sl.x - sl.length, sl.y, sl.x, sl.y);
        gradient.addColorStop(0, 'transparent');
        gradient.addColorStop(0.3, sl.color);
        gradient.addColorStop(1, 'transparent');

        ctx.beginPath();
        ctx.moveTo(sl.x - sl.length, sl.y);
        ctx.lineTo(sl.x, sl.y);
        ctx.strokeStyle = gradient;
        ctx.lineWidth = sl.width;
        ctx.globalAlpha = sl.alpha;
        ctx.stroke();
        ctx.globalAlpha = 1;
      }

      // --- particles ---
      for (let i = particles.length - 1; i >= 0; i--) {
        const p = particles[i];
        p.x += p.vx;
        p.y += p.vy;
        p.life++;

        // fade in / out
        const progress = p.life / p.maxLife;
        if (progress < 0.15) {
          p.alpha = progress / 0.15;
        } else if (progress > 0.75) {
          p.alpha = (1 - progress) / 0.25;
        } else {
          p.alpha = 1;
        }

        if (p.life >= p.maxLife || p.x > width + 20) {
          particles[i] = spawnParticle();
          continue;
        }

        // glow
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.radius + 4, 0, Math.PI * 2);
        ctx.fillStyle = p.color;
        ctx.globalAlpha = p.alpha * 0.08;
        ctx.fill();

        // core dot
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
        ctx.fillStyle = p.color;
        ctx.globalAlpha = p.alpha * 0.6;
        ctx.fill();
        ctx.globalAlpha = 1;
      }

      rafRef.current = requestAnimationFrame(animate);
    };

    rafRef.current = requestAnimationFrame(animate);

    return () => {
      cancelAnimationFrame(rafRef.current);
      window.removeEventListener('resize', resize);
    };
  }, []);

  useEffect(() => {
    const cleanup = init();
    return cleanup;
  }, [init]);

  return (
    <div className="absolute inset-0 w-full h-full overflow-hidden" aria-hidden="true">
      {/* Layer 1: subtle dark background grid */}
      <div
        className="absolute inset-0 opacity-[0.07]"
        style={{
          backgroundImage:
            'linear-gradient(to right, #262B38 1px, transparent 1px), linear-gradient(to bottom, #262B38 1px, transparent 1px)',
          backgroundSize: '64px 64px',
        }}
      />

      {/* Layer 2: perspective grid floor fading into distance */}
      <div
        className="absolute bottom-0 left-0 right-0 h-[45%] opacity-[0.06]"
        style={{
          backgroundImage:
            'linear-gradient(to right, #3a4050 1px, transparent 1px), linear-gradient(to top, #3a4050 1px, transparent 1px)',
          backgroundSize: '48px 48px',
          maskImage: 'linear-gradient(to top, rgba(0,0,0,0.5) 0%, transparent 100%)',
          WebkitMaskImage: 'linear-gradient(to top, rgba(0,0,0,0.5) 0%, transparent 100%)',
          transform: 'perspective(600px) rotateX(45deg)',
          transformOrigin: 'bottom center',
        }}
      />

      {/* Layer 3: racing red glow - left side */}
      <div
        className="absolute top-1/4 -left-32 w-[600px] h-[600px] rounded-full blur-[150px] opacity-[0.12]"
        style={{ background: 'radial-gradient(circle, #E10600, transparent 70%)' }}
      />

      {/* Layer 4: cyan glow - right side */}
      <div
        className="absolute bottom-1/4 -right-32 w-[500px] h-[500px] rounded-full blur-[130px] opacity-[0.10]"
        style={{ background: 'radial-gradient(circle, #00d2be, transparent 70%)' }}
      />

      {/* Layer 5: central red accent streak */}
      <div
        className="absolute top-[40%] left-0 right-0 h-[2px] opacity-[0.15]"
        style={{
          background: 'linear-gradient(90deg, transparent 5%, #E10600 30%, #E10600 50%, transparent 95%)',
        }}
      />
      <div
        className="absolute top-[40%] left-0 right-0 h-[1px] translate-y-[6px] opacity-[0.08]"
        style={{
          background: 'linear-gradient(90deg, transparent 15%, #00d2be 40%, #00d2be 60%, transparent 85%)',
        }}
      />

      {/* Layer 6: animated sweeping light beam */}
      <div className="absolute inset-0 overflow-hidden">
        <div
          className="absolute top-0 bottom-0 w-[200px] opacity-[0.04] animate-[heroSweep_6s_ease-in-out_infinite]"
          style={{
            background: 'linear-gradient(90deg, transparent, rgba(255,255,255,0.3), transparent)',
          }}
        />
      </div>

      {/* Layer 7: canvas for speed lines & particles */}
      <canvas
        ref={canvasRef}
        className="absolute inset-0 w-full h-full"
        style={{ mixBlendMode: 'screen' }}
      />

      {/* Layer 8: vignette overlay */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            'radial-gradient(ellipse at center, transparent 40%, rgba(7,8,10,0.6) 80%, rgba(7,8,10,0.95) 100%)',
        }}
      />

      {/* Layer 9: bottom fade for content below */}
      <div
        className="absolute bottom-0 left-0 right-0 h-32 pointer-events-none"
        style={{
          background: 'linear-gradient(to top, #08090C, transparent)',
        }}
      />
    </div>
  );
}
