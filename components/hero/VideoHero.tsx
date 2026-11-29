'use client';

import { useState, useRef, useEffect } from 'react';

// ---------------------------------------------------------------------------
// VideoHero -- Full-screen F1 intro video background with fallback
// Uses a YouTube embed of the F1 season opener as an immersive backdrop.
// Falls back to an animated speed-line CSS effect when video cannot load.
// ---------------------------------------------------------------------------

export function VideoHero() {
  const [videoLoaded, setVideoLoaded] = useState(false);
  const [videoError, setVideoError] = useState(false);
  const iframeRef = useRef<HTMLIFrameElement>(null);

  // Mark video loaded after iframe fires onLoad
  useEffect(() => {
    const timer = setTimeout(() => {
      if (!videoLoaded) setVideoError(true);
    }, 8000); // 8s timeout fallback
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

      {/* Layer 2: Fallback animated speed-lines (shows when video fails or during loading) */}
      <div
        className={`absolute inset-0 transition-opacity duration-1000 ${
          videoLoaded && !videoError ? 'opacity-0' : 'opacity-100'
        }`}
      >
        {/* Deep dark base */}
        <div className="absolute inset-0 bg-[#050607]" />

        {/* Animated speed lines */}
        <div className="absolute inset-0 overflow-hidden">
          {Array.from({ length: 12 }).map((_, i) => (
            <div
              key={i}
              className="absolute h-[1px] animate-[speedLine_2s_linear_infinite]"
              style={{
                top: `${8 + i * 7.5}%`,
                left: '-100%',
                width: `${150 + Math.random() * 200}px`,
                background: `linear-gradient(90deg, transparent, ${
                  i % 3 === 0 ? '#E10600' : i % 3 === 1 ? '#00d2be' : 'rgba(255,255,255,0.4)'
                } 40%, transparent)`,
                animationDelay: `${i * 0.15}s`,
                animationDuration: `${1.5 + Math.random() * 1.5}s`,
                opacity: 0.3 + Math.random() * 0.4,
              }}
            />
          ))}
        </div>

        {/* Red ambient glow */}
        <div
          className="absolute top-1/3 -left-24 w-[500px] h-[500px] rounded-full blur-[160px] opacity-[0.15]"
          style={{ background: 'radial-gradient(circle, #E10600, transparent 70%)' }}
        />

        {/* Cyan ambient glow */}
        <div
          className="absolute bottom-1/4 -right-24 w-[400px] h-[400px] rounded-full blur-[130px] opacity-[0.10]"
          style={{ background: 'radial-gradient(circle, #00d2be, transparent 70%)' }}
        />
      </div>

      {/* Layer 3: Dark overlay gradient — always visible for text readability */}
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

      {/* Layer 6: Subtle red accent line */}
      <div
        className="absolute bottom-0 left-0 right-0 h-[2px] opacity-40"
        style={{
          background: 'linear-gradient(90deg, transparent 10%, #E10600 50%, transparent 90%)',
        }}
      />

      {/* Speed line keyframes injected as style tag */}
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
