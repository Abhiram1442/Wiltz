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
  const sceneRef = useRef<HTMLDivElement>(null);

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
    let pointerX = 0;
    let pointerY = 0;
    let targetPointerX = 0;
    let targetPointerY = 0;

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

    const onPointerMove = (e: MouseEvent) => {
      const rect = container.getBoundingClientRect();
      targetPointerX = ((e.clientX - rect.left) / rect.width - 0.5) * 2;
      targetPointerY = ((e.clientY - rect.top) / rect.height - 0.5) * 2;
    };
    container.addEventListener('mousemove', onPointerMove, { passive: true });

    const streakPalette = [
      'rgba(255,255,255,',
      'rgba(255,255,255,',
      'rgba(0,210,190,',
      'rgba(225,6,0,',
    ];

    const streaks: SpeedStreak[] = Array.from({ length: 34 }, (_, i) => ({
      t: (i / 34) + Math.random() * 0.04,
      lane: (Math.random() - 0.35) * 1.4,
      speed: 0.011 + Math.random() * 0.016,
      length: 0.045 + Math.random() * 0.09,
      width: 1 + Math.random() * 1.8,
      alpha: 0.14 + Math.random() * 0.32,
      color: streakPalette[i % streakPalette.length],
    }));

    const sparks: Spark[] = [];
    const spawnSpark = (cx: number, cy: number) => {
      const maxLife = 16 + Math.random() * 20;
      sparks.push({
        x: cx + (Math.random() - 0.5) * width * 0.06,
        y: cy + (Math.random() - 0.5) * height * 0.03,
        vx: -(4.5 + Math.random() * 6.5),
        vy: -(0.6 + Math.random() * 2.2),
        life: 0,
        maxLife,
        size: 1.1 + Math.random() * 1.9,
        color: Math.random() > 0.3 ? '#ffb347' : '#ff4d2e',
      });
    };

    const mist: MistPuff[] = Array.from({ length: 14 }, () => ({
      x: width * (0.35 + Math.random() * 0.65),
      y: height * (0.1 + Math.random() * 0.62),
      vx: -(0.5 + Math.random() * 1.1),
      vy: (Math.random() - 0.5) * 0.15,
      radius: 40 + Math.random() * 90,
      alpha: 0.025 + Math.random() * 0.04,
    }));

    const drawFrame = () => {
      time += 0.016;
      pointerX += (targetPointerX - pointerX) * 0.06;
      pointerY += (targetPointerY - pointerY) * 0.06;

      // Drive smooth high-speed chase-camera tracking & cornering surge on the scene plate
      if (sceneRef.current) {
        const surge = Math.sin(time * 0.9) * 1.4 + Math.sin(time * 2.1) * 0.45;
        const driftY = Math.cos(time * 1.15) * 0.9 + Math.sin(time * 14) * 0.08;
        const roll = Math.sin(time * 0.9) * 0.55;
        const zoom = 1.075 + Math.sin(time * 0.7) * 0.025;
        const tx = -surge + pointerX * -1.1;
        const ty = driftY + pointerY * -0.7;
        sceneRef.current.style.transform = `translate3d(${tx}%, ${ty}%, 0) scale(${zoom}) rotate(${roll}deg)`;
      }

      ctx.clearRect(0, 0, width, height);

      // Curved racing line geometry matched to Night Circuit apex kerb & exit
      const p0: [number, number] = [width * 0.98, height * 0.88];
      const p1: [number, number] = [width * 0.58, height * 0.72];
      const p2: [number, number] = [width * 0.25, height * 0.76];

      // 1. Atmospheric drifting floodlight smoke/mist
      for (const m of mist) {
        m.x += m.vx;
        m.y += m.vy;
        if (m.x < width * 0.25) {
          m.x = width + m.radius;
          m.y = height * (0.08 + Math.random() * 0.58);
        }
        const grad = ctx.createRadialGradient(m.x, m.y, 0, m.x, m.y, m.radius);
        grad.addColorStop(0, `rgba(210, 225, 240, ${m.alpha})`);
        grad.addColorStop(1, 'rgba(210, 225, 240, 0)');
        ctx.fillStyle = grad;
        ctx.beginPath();
        ctx.arc(m.x, m.y, m.radius, 0, Math.PI * 2);
        ctx.fill();
      }

      // 2. Curved animated racing-line telemetry pulses hugging the red/white kerbs
      ctx.save();
      const pulsePhase = (time * 0.55) % 1;
      for (let seg = 0; seg < 2; seg++) {
        const startT = (pulsePhase + seg * 0.5) % 1;
        const endT = Math.min(1, startT + 0.16);
        ctx.beginPath();
        const steps = 14;
        for (let s = 0; s <= steps; s++) {
          const tt = startT + (endT - startT) * (s / steps);
          const [px, py] = quadPoint(tt, p0, p1, p2);
          if (s === 0) ctx.moveTo(px, py);
          else ctx.lineTo(px, py);
        }
        ctx.strokeStyle = seg === 0 ? 'rgba(225, 6, 0, 0.42)' : 'rgba(0, 210, 190, 0.32)';
        ctx.lineWidth = 2.2;
        ctx.shadowColor = seg === 0 ? '#e10600' : '#00d2be';
        ctx.shadowBlur = 10;
        ctx.stroke();
      }
      ctx.restore();

      // 3. Directional high-speed tarmac streaks sweeping around the bend
      ctx.save();
      ctx.lineCap = 'round';
      for (const s of streaks) {
        s.t += s.speed;
        if (s.t > 1) s.t -= 1;

        const tHead = Math.min(1, s.t);
        const tTail = Math.max(0, tHead - s.length);
        const [hx, hy] = quadPoint(tHead, p0, p1, p2);
        const [tx, ty] = quadPoint(tTail, p0, p1, p2);
        const [tanX, tanY] = quadTangent(tHead, p0, p1, p2);
        const nx = -tanY;
        const ny = tanX;
        const offset = s.lane * height * 0.08;

        // Fade near left dark region
        const leftFade = Math.max(0, Math.min(1, (hx - width * 0.24) / (width * 0.18)));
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

      // 4. Carbon brake glow & rotating motion sheen on foreground tires
      const wheels: Array<[number, number, number]> = [
        [width * 0.655, height * 0.725, width * 0.022], // Front-left rim
        [width * 0.895, height * 0.668, width * 0.020], // Front-right rim
        [width * 0.560, height * 0.670, width * 0.015], // Rear-left rim
      ];
      const brakeHeat = 0.22 + 0.16 * Math.sin(time * 3.4);
      for (const [wx, wy, wr] of wheels) {
        const bGrad = ctx.createRadialGradient(wx, wy, 0, wx, wy, wr * 1.4);
        bGrad.addColorStop(0, `rgba(255, 85, 25, ${brakeHeat.toFixed(3)})`);
        bGrad.addColorStop(0.55, `rgba(225, 6, 0, ${(brakeHeat * 0.45).toFixed(3)})`);
        bGrad.addColorStop(1, 'rgba(225, 6, 0, 0)');
        ctx.fillStyle = bGrad;
        ctx.beginPath();
        ctx.arc(wx, wy, wr * 1.4, 0, Math.PI * 2);
        ctx.fill();
      }

      // 5. Titanium floor sparks shooting backwards during cornering compression
      if (Math.random() < 0.42) {
        spawnSpark(width * 0.71, height * 0.75);
      }
      for (let i = sparks.length - 1; i >= 0; i--) {
        const sp = sparks[i];
        sp.x += sp.vx;
        sp.y += sp.vy;
        sp.vy += 0.12;
        sp.life += 1;
        if (sp.life >= sp.maxLife) {
          sparks.splice(i, 1);
          continue;
        }
        const fade = 1 - sp.life / sp.maxLife;
        ctx.fillStyle = sp.color;
        ctx.globalAlpha = fade * 0.85;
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
      container.removeEventListener('mousemove', onPointerMove);
    };
  }, []);

  return (
    <div ref={containerRef} className="absolute inset-0 overflow-hidden bg-[#0b0405]" aria-hidden="true">
      {/* Animated tracking-camera track & F1 car plate */}
      <div
        ref={sceneRef}
        className="absolute inset-0 will-change-transform origin-center"
        style={{ transform: 'scale(1.07)' }}
      >
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src="/hero-scene.jpg"
          alt=""
          className="w-full h-full object-cover object-[72%_45%] select-none pointer-events-none"
        />
      </div>

      {/* Synchronized real-time speed streaks, kerb trace, wheel glow & sparks */}
      <canvas
        ref={canvasRef}
        className="absolute inset-0 w-full h-full pointer-events-none mix-blend-screen"
      />

      {/* Left crimson-black editorial scrim so headline stays crisp while right car pops */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background: `
            linear-gradient(90deg, #0b0405 0%, rgba(11,4,5,0.94) 28%, rgba(18,5,8,0.68) 46%, rgba(11,4,5,0.12) 70%, rgba(11,4,5,0.28) 100%),
            linear-gradient(180deg, rgba(11,4,5,0.45) 0%, transparent 25%, transparent 72%, #0b0405 100%)
          `,
        }}
      />

      {/* Subtle crimson atmospheric corner glow */}
      <div className="absolute -top-20 -left-16 w-[30rem] h-[24rem] rounded-full bg-[#e10600]/15 blur-[120px] pointer-events-none" />
    </div>
  );
}
