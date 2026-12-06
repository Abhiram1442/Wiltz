'use client';

import { useEffect, useRef } from 'react';

export function CircuitMotionHero() {
  const containerRef = useRef<HTMLDivElement>(null);
  const cameraRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const container = containerRef.current;
    const camera = cameraRef.current;
    if (!container || !camera) return;

    let rafId = 0;
    let time = 0;
    let pointerX = 0;
    let pointerY = 0;
    let targetX = 0;
    let targetY = 0;

    const onPointerMove = (e: MouseEvent) => {
      const rect = container.getBoundingClientRect();
      targetX = ((e.clientX - rect.left) / rect.width - 0.5) * 2;
      targetY = ((e.clientY - rect.top) / rect.height - 0.5) * 2;
    };

    container.addEventListener('mousemove', onPointerMove, { passive: true });

    const animate = () => {
      time += 0.016;
      pointerX += (targetX - pointerX) * 0.05;
      pointerY += (targetY - pointerY) * 0.05;

      // Realistic rolling F1 chase-camera acceleration & cornering sweep
      const forwardSurge = (Math.sin(time * 0.55) + 1) * 0.5; // 0..1 smooth acceleration cycle
      const curvePanX = Math.sin(time * 0.42) * 2.2 + Math.cos(time * 0.85) * 0.65;
      const curvePanY = Math.cos(time * 0.48) * 1.15 + Math.sin(time * 9.5) * 0.07;
      const zoom = 1.05 + forwardSurge * 0.09; // 1.05 -> 1.14 realistic forward pull
      const bankDeg = Math.sin(time * 0.42) * 0.85;
      const yawDeg = Math.sin(time * 0.42) * 1.4;

      const tx = -curvePanX + pointerX * -1.4;
      const ty = curvePanY + pointerY * -0.9;

      camera.style.transform = `perspective(1400px) translate3d(${tx.toFixed(2)}%, ${ty.toFixed(2)}%, 0) scale(${zoom.toFixed(4)}) rotateZ(${bankDeg.toFixed(2)}deg) rotateY(${yawDeg.toFixed(2)}deg)`;

      rafId = requestAnimationFrame(animate);
    };

    rafId = requestAnimationFrame(animate);

    return () => {
      cancelAnimationFrame(rafId);
      container.removeEventListener('mousemove', onPointerMove);
    };
  }, []);

  return (
    <div ref={containerRef} className="absolute inset-0 overflow-hidden bg-[#0b0405]" aria-hidden="true">
      {/* Exact Frame 1 front-view car & Night Circuit scene with realistic chase-camera motion */}
      <div
        ref={cameraRef}
        className="absolute inset-0 will-change-transform origin-[72%_52%]"
        style={{ transform: 'scale(1.06)' }}
      >
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src="/hero-scene.jpg"
          alt="Formula 1 car cornering through floodlit night circuit"
          className="w-full h-full object-cover object-[84%_46%] lg:object-right select-none pointer-events-none"
        />
      </div>

      {/* Left crimson-black editorial scrim so headline reads cleanly over dark background */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background: `
            linear-gradient(90deg, #0b0405 0%, rgba(11,4,5,0.94) 26%, rgba(18,5,8,0.62) 43%, rgba(11,4,5,0.08) 65%, rgba(11,4,5,0.22) 100%),
            linear-gradient(180deg, rgba(11,4,5,0.42) 0%, transparent 24%, transparent 74%, #0b0405 100%)
          `,
        }}
      />

      {/* Subtle crimson atmospheric corner glow */}
      <div className="absolute -top-20 -left-16 w-[30rem] h-[24rem] rounded-full bg-[#e10600]/16 blur-[120px] pointer-events-none" />
    </div>
  );
}
