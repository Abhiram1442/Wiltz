'use client';

import { useEffect, useRef } from 'react';

interface SpeedStreak {
  t: number;
  lane: number;
  speed: number;
  length: number;
  width: number;
  alpha: number;
  color: string;
}

interface Spark {
  x: number;
  y: number;
  vx: number;
  vy: number;
  life: number;
  maxLife: number;
  size: number;
  color: string;
}

interface TrailDot {
  x: number;
  y: number;
  vx: number;
  vy: number;
  life: number;
  maxLife: number;
  size: number;
  color: string;
}

interface MistPuff {
  x: number;
  y: number;
  vx: number;
  vy: number;
  radius: number;
  alpha: number;
}

function quadPoint(
  t: number,
  p0: [number, number],
  p1: [number, number],
  p2: [number, number],
): [number, number] {
  const u = 1 - t;
  return [
    u * u * p0[0] + 2 * u * t * p1[0] + t * t * p2[0],
    u * u * p0[1] + 2 * u * t * p1[1] + t * t * p2[1],
  ];
}

function quadTangent(
  t: number,
  p0: [number, number],
  p1: [number, number],
  p2: [number, number],
): [number, number] {
  const dx = 2 * (1 - t) * (p1[0] - p0[0]) + 2 * t * (p2[0] - p1[0]);
  const dy = 2 * (1 - t) * (p1[1] - p0[1]) + 2 * t * (p2[1] - p1[1]);
  const len = Math.hypot(dx, dy) || 1;
  return [dx / len, dy / len];
}

export function CircuitMotionHero() {
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const carRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const container = containerRef.current;
    const canvas = canvasRef.current;
    if (!container || !canvas) return;

    const ctx = canvas.getContext('2d', { alpha: true });
    if (!ctx) return;

    let width = container.clientWidth || 1280;
    let height = container.clientHeight || 620;
    let rafId = 0;
    let time = 0;
    let lapProgress = 0.25; // start clearly visible mid-corner on initial render

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = container.clientWidth || window.innerWidth;
      height = container.clientHeight || 620;
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize();
    window.addEventListener('resize', resize);

    const streakPalette = [
      'rgba(255,255,255,',
      'rgba(255,255,255,',
      'rgba(0,210,190,',
      'rgba(225,6,0,',
    ];

    const streaks: SpeedStreak[] = Array.from({ length: 28 }, (_, i) => ({
      t: (i / 28) + Math.random() * 0.04,
      lane: (Math.random() - 0.35) * 1.3,
      speed: 0.01 + Math.random() * 0.014,
      length: 0.04 + Math.random() * 0.08,
      width: 1 + Math.random() * 1.6,
      alpha: 0.12 + Math.random() * 0.24,
      color: streakPalette[i % streakPalette.length],
    }));

    const sparks: Spark[] = [];
    const trails: TrailDot[] = [];

    const mist: MistPuff[] = Array.from({ length: 12 }, () => ({
      x: width * (0.38 + Math.random() * 0.62),
      y: height * (0.08 + Math.random() * 0.56),
      vx: -(0.6 + Math.random() * 1.1),
      vy: (Math.random() - 0.5) * 0.12,
      radius: 45 + Math.random() * 85,
      alpha: 0.025 + Math.random() * 0.035,
    }));

    const drawFrame = () => {
      time += 0.016;

      // Advance the car cleanly around the curved Night Circuit track (~3.6s per pass, accelerating through exit)
      const instantSpeed = 0.0042 + lapProgress * 0.0046;
      lapProgress += instantSpeed;
      if (lapProgress > 1.14) {
        lapProgress = -0.05;
      }

      const clampedT = Math.max(0, Math.min(1.08, lapProgress));

      // Quadratic racing line matching Night Circuit bend in hero-track-empty.jpg:
      // Enters from mid-left corner bend -> hugs the red/white apex kerb -> explodes past right foreground
      const trackP0: [number, number] = [width * 0.28, height * 0.57];
      const trackP1: [number, number] = [width * 0.58, height * 0.61];
      const trackP2: [number, number] = [width * 1.12, height * 0.72];

      const [carX, carY] = quadPoint(clampedT, trackP0, trackP1, trackP2);
      const [tanX, tanY] = quadTangent(Math.min(1, clampedT), trackP0, trackP1, trackP2);

      // Perspective scale: small at far corner entry -> full foreground scale as car approaches right edge
      const scale = 0.26 + Math.pow(Math.max(0, clampedT), 1.25) * 1.02;
      const curveAngleDeg = Math.atan2(tanY, tanX) * (180 / Math.PI);
      // Natural cornering pitch & subtle high-speed road vibration
      const roadVibY = Math.sin(time * 28) * (0.6 * scale);
      const bankDeg = curveAngleDeg * 0.55 - 1.2;
      const carOpacity =
        lapProgress < 0.08
          ? Math.max(0, (lapProgress + 0.05) / 0.13)
          : lapProgress > 0.96
          ? Math.max(0, 1 - (lapProgress - 0.96) / 0.18)
          : 1;

      if (carRef.current) {
        carRef.current.style.opacity = carOpacity.toFixed(3);
        carRef.current.style.transform = `translate3d(${carX.toFixed(1)}px, ${(carY + roadVibY).toFixed(1)}px, 0) translate(-50%, -62%) scale(${scale.toFixed(3)}) rotate(${bankDeg.toFixed(2)}deg)`;
      }

      ctx.clearRect(0, 0, width, height);

      // 1. Atmospheric drifting floodlight smoke/mist
      for (const m of mist) {
        m.x += m.vx;
        m.y += m.vy;
        if (m.x < width * 0.25) {
          m.x = width + m.radius;
          m.y = height * (0.08 + Math.random() * 0.52);
        }
        const grad = ctx.createRadialGradient(m.x, m.y, 0, m.x, m.y, m.radius);
        grad.addColorStop(0, `rgba(210, 225, 240, ${m.alpha})`);
        grad.addColorStop(1, 'rgba(210, 225, 240, 0)');
        ctx.fillStyle = grad;
        ctx.beginPath();
        ctx.arc(m.x, m.y, m.radius, 0, Math.PI * 2);
        ctx.fill();
      }

      // 2. Curved asphalt speed streaks sweeping opposite the car motion
      const kerbP0: [number, number] = [width * 1.02, height * 0.82];
      const kerbP1: [number, number] = [width * 0.58, height * 0.66];
      const kerbP2: [number, number] = [width * 0.25, height * 0.64];

      ctx.save();
      ctx.lineCap = 'round';
      for (const s of streaks) {
        s.t += s.speed;
        if (s.t > 1) s.t -= 1;

        const tHead = Math.min(1, s.t);
        const tTail = Math.max(0, tHead - s.length);
        const [hx, hy] = quadPoint(tHead, kerbP0, kerbP1, kerbP2);
        const [tx, ty] = quadPoint(tTail, kerbP0, kerbP1, kerbP2);
        const [kx, ky] = quadTangent(tHead, kerbP0, kerbP1, kerbP2);
        const nx = -ky;
        const ny = kx;
        const offset = s.lane * height * 0.08;

        const leftFade = Math.max(0, Math.min(1, (hx - width * 0.26) / (width * 0.16)));
        const a = s.alpha * leftFade * Math.sin(tHead * Math.PI);
        if (a <= 0.01) continue;

        ctx.strokeStyle = `${s.color}${a.toFixed(3)})`;
        ctx.lineWidth = s.width;
        ctx.beginPath();
        ctx.moveTo(tx + nx * offset, ty + ny * offset);
        ctx.lineTo(hx + nx * offset, hy + ny * offset);
        ctx.stroke();
      }
      ctx.restore();

      // 3. Emit dynamic rear-wing aero wake & under-floor titanium sparks from the moving car's actual coordinates
      if (carOpacity > 0.25 && carX > width * 0.26 && carX < width * 1.05) {
        const rearX = carX - tanX * (210 * scale);
        const rearY = carY - tanY * (210 * scale) - 18 * scale;

        // Blinking red F1 ERS rain light & red/teal slipstream
        const blink = 0.55 + 0.45 * Math.sin(time * 24);
        const glowGrad = ctx.createRadialGradient(rearX, rearY, 0, rearX, rearY, 26 * scale);
        glowGrad.addColorStop(0, `rgba(255, 35, 20, ${(0.85 * blink * carOpacity).toFixed(3)})`);
        glowGrad.addColorStop(0.45, `rgba(225, 6, 0, ${(0.35 * blink * carOpacity).toFixed(3)})`);
        glowGrad.addColorStop(1, 'rgba(225, 6, 0, 0)');
        ctx.fillStyle = glowGrad;
        ctx.beginPath();
        ctx.arc(rearX, rearY, 26 * scale, 0, Math.PI * 2);
        ctx.fill();

        // Spawn red/teal wake streaks & under-car sparks
        trails.push({
          x: rearX,
          y: rearY,
          vx: -tanX * (4 + scale * 4),
          vy: -tanY * (4 + scale * 4),
          life: 0,
          maxLife: 18,
          size: Math.max(1.2, 2.8 * scale),
          color: Math.random() > 0.35 ? 'rgba(225,6,0,' : 'rgba(0,210,190,',
        });

        if (Math.random() < 0.55) {
          sparks.push({
            x: carX - tanX * (85 * scale) + (Math.random() - 0.5) * 18 * scale,
            y: carY + 6 * scale,
            vx: -tanX * (6 + Math.random() * 6 * scale),
            vy: -(0.5 + Math.random() * 1.8) * scale,
            life: 0,
            maxLife: 16 + Math.random() * 16,
            size: Math.max(1.0, (1.2 + Math.random() * 1.6) * scale),
            color: Math.random() > 0.35 ? '#ffb347' : '#ff4d2e',
          });
        }
      }

      // Draw & advance wake trail
      for (let i = trails.length - 1; i >= 0; i--) {
        const td = trails[i];
        td.x += td.vx;
        td.y += td.vy;
        td.life += 1;
        if (td.life >= td.maxLife) {
          trails.splice(i, 1);
          continue;
        }
        const a = (1 - td.life / td.maxLife) * 0.42;
        ctx.fillStyle = `${td.color}${a.toFixed(3)})`;
        ctx.beginPath();
        ctx.arc(td.x, td.y, td.size, 0, Math.PI * 2);
        ctx.fill();
      }

      // Draw & advance sparks
      for (let i = sparks.length - 1; i >= 0; i--) {
        const sp = sparks[i];
        sp.x += sp.vx;
        sp.y += sp.vy;
        sp.vy += 0.1;
        sp.life += 1;
        if (sp.life >= sp.maxLife) {
          sparks.splice(i, 1);
          continue;
        }
        ctx.fillStyle = sp.color;
        ctx.globalAlpha = (1 - sp.life / sp.maxLife) * 0.9;
        ctx.beginPath();
        ctx.arc(sp.x, sp.y, sp.size, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.globalAlpha = 1;

      rafId = requestAnimationFrame(drawFrame);
    };

    rafId = requestAnimationFrame(drawFrame);

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('resize', resize);
    };
  }, []);

  return (
    <div ref={containerRef} className="absolute inset-0 overflow-hidden bg-[#0b0405]" aria-hidden="true">
      {/* Empty swept Night Circuit stadium track plate */}
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src="/hero-track-empty.jpg"
        alt=""
        className="w-full h-full object-cover object-right select-none pointer-events-none"
      />

      {/* Actually moving Mercedes F1 car driving around the Night Circuit bend */}
      <div
        ref={carRef}
        className="absolute top-0 left-0 w-[440px] sm:w-[540px] lg:w-[620px] will-change-transform pointer-events-none select-none z-[2]"
        style={{
          transformOrigin: '50% 65%',
          transform: 'translate3d(55%, 60%, 0) scale(0.75)',
        }}
      >
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src="/hero-car.png"
          alt=""
          className="w-full h-auto brightness-95 contrast-110 drop-shadow-[0_14px_24px_rgba(0,0,0,0.95)]"
        />
      </div>

      {/* Synchronized aero slipstream, speed streaks & titanium floor sparks */}
      <canvas
        ref={canvasRef}
        className="absolute inset-0 w-full h-full pointer-events-none mix-blend-screen z-[3]"
      />

      {/* Left crimson-black editorial scrim so headline remains crisp over distant left bend */}
      <div
        className="absolute inset-0 pointer-events-none z-[4]"
        style={{
          background: `
            linear-gradient(90deg, #0b0405 0%, rgba(11,4,5,0.95) 26%, rgba(18,5,8,0.68) 44%, rgba(11,4,5,0.06) 68%, rgba(11,4,5,0.22) 100%),
            linear-gradient(180deg, rgba(11,4,5,0.4) 0%, transparent 22%, transparent 74%, #0b0405 100%)
          `,
        }}
      />

      {/* Subtle crimson corner glow */}
      <div className="absolute -top-20 -left-16 w-[30rem] h-[24rem] rounded-full bg-[#e10600]/16 blur-[120px] pointer-events-none z-[5]" />
    </div>
  );
}
