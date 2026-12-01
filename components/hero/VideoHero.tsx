'use client';

import { useState, useRef, useEffect } from 'react';

const SPEED_LINES = Array.from({ length: 12 }).map((_, i) => ({
  top: `${8 + i * 7.5}%`,
  width: `${150 + [57, 42, 196, 95, 90, 87, 155, 138, 33, 157, 114, 55][i]}px`,
  opacity: 0.15 + (i % 4) * 0.04,
  delay: `${i * 0.15}s`,
  duration: `${[2.73, 2.44, 2.74, 2.53, 1.82, 1.73, 1.64, 1.66, 1.64, 2.58, 1.74, 2.94][i]}s`,
}));

export function VideoHero() {
  const [videoLoaded, setVideoLoaded] = useState(false);
  const [videoError, setVideoError] = useState(false);
  const iframeRef = useRef<HTMLIFrameElement>(null);

  useEffect(() => {
    const timer = setTimeout(() => {
      if (!videoLoaded) setVideoError(true);
    }, 8000);
    return () => clearTimeout(timer);
  }, [videoLoaded]);

  return (
    <div className="absolute inset-0 w-full h-full overflow-hidden" aria-hidden="true">

      {/* Layer 1: YouTube video background */}
      {!videoError && (
        <div className="absolute inset-0 w-full h-full">
          <iframe
            ref={iframeRef}
            src="https://www.youtube.com/embed/pX4NpMciSXs?autoplay=1&mute=1&loop=1&controls=0&showinfo=0&rel=0&playlist=pX4NpMciSXs&playsinline=1&modestbranding=1&iv_load_policy=3&disablekb=1"
            title="F1 2025 Season Intro"
            allow="autoplay; encrypted-media"
            allowFullScreen={false}
            onLoad={() => setVideoLoaded(true)}
            onError={() => setVideoError(true)}
            className="absolute top-1/2 left-1/2 w-[177.78vh] min-w-full min-h-full -translate-x-1/2 -translate-y-1/2 pointer-events-none border-0"
            style={{
              aspectRatio: '16/9',
              objectFit: 'cover',
            }}
          />
        </div>
      )}

      {/* Layer 2: Fallback speed-lines (shows when video fails or during loading) */}
      <div
        className={`absolute inset-0 transition-opacity duration-1000 ${
          videoLoaded && !videoError ? 'opacity-0' : 'opacity-100'
        }`}
      >
        <div className="absolute inset-0 bg-[#050607]" />

        <div className="absolute inset-0 overflow-hidden">
          {SPEED_LINES.map((line, i) => (
            <div
              key={i}
              className="absolute h-[1px] animate-[speedLine_2s_linear_infinite]"
              style={{
                top: line.top,
                left: '-100%',
                width: line.width,
                background: `linear-gradient(90deg, transparent, rgba(255,255,255,${line.opacity}) 40%, transparent)`,
                animationDelay: line.delay,
                animationDuration: line.duration,
                opacity: line.opacity,
              }}
            />
          ))}
        </div>
      </div>

      {/* Layer 3: Dark overlay gradient for text readability */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background: `
            linear-gradient(to right, rgba(5,6,7,0.92) 0%, rgba(5,6,7,0.7) 35%, rgba(5,6,7,0.4) 60%, rgba(5,6,7,0.6) 100%),
            linear-gradient(to top, rgba(5,6,7,0.95) 0%, transparent 40%, transparent 70%, rgba(5,6,7,0.5) 100%)
          `,
        }}
      />

      {/* Layer 4: Vignette overlay */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            'radial-gradient(ellipse at center, transparent 30%, rgba(5,6,7,0.5) 70%, rgba(5,6,7,0.9) 100%)',
        }}
      />

      {/* Layer 5: Bottom fade for seamless section transition */}
      <div
        className="absolute bottom-0 left-0 right-0 h-40 pointer-events-none"
        style={{
          background: 'linear-gradient(to top, #050607, transparent)',
        }}
      />

      {/* Speed line keyframes */}
      <style dangerouslySetInnerHTML={{ __html: `
        @keyframes speedLine {
          0% { transform: translateX(0); opacity: 0; }
          10% { opacity: 1; }
          90% { opacity: 1; }
          100% { transform: translateX(calc(100vw + 400px)); opacity: 0; }
        }
      `}} />
    </div>
  );
}
