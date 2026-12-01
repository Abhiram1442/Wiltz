'use client';

import { useState, useEffect, useCallback } from 'react';
import { DRIVERS_2026, TEAMS_2026, DRIVER_STANDINGS_2026 } from '@/lib/f1-2026-data';

const TOP_6 = DRIVER_STANDINGS_2026.slice(0, 6);

export function F1OpeningAnimation() {
  const [isVisible, setIsVisible] = useState(false);
  const [phase, setPhase] = useState(0);
  const [isFadingOut, setIsFadingOut] = useState(false);

  useEffect(() => {
    if (typeof window === 'undefined') return;
    const seen = sessionStorage.getItem('wiltz-intro-seen');
    if (seen) return;
    sessionStorage.setItem('wiltz-intro-seen', 'true');
    setIsVisible(true);
  }, []);

  useEffect(() => {
    if (!isVisible || isFadingOut) return;
    const timers = [
      setTimeout(() => setPhase(1), 1000),
      setTimeout(() => setPhase(2), 2500),
      setTimeout(() => setPhase(3), 3500),
      setTimeout(() => setPhase(4), 5500),
      setTimeout(() => setPhase(5), 6500),
      setTimeout(() => {
        setIsFadingOut(true);
        setTimeout(() => setIsVisible(false), 600);
      }, 7500),
    ];
    return () => timers.forEach(clearTimeout);
  }, [isVisible, isFadingOut]);

  useEffect(() => {
    if (!isVisible) return;
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = '';
    };
  }, [isVisible]);

  const handleSkip = useCallback(() => {
    setIsFadingOut(true);
    setTimeout(() => setIsVisible(false), 400);
  }, []);

  if (!isVisible) return null;

  return (
    <>
      <style>{`
        @keyframes f1FadeIn {
          from { opacity: 0; }
          to { opacity: 1; }
        }
        @keyframes f1ScaleIn {
          from { transform: scale(0.8); opacity: 0; }
          to { transform: scale(1); opacity: 1; }
        }
        @keyframes f1SweepLine {
          from { width: 0; }
          to { width: 100%; }
        }
        @keyframes f1SpeedLine {
          0% { transform: translateX(-120vw); opacity: 0; }
          10% { opacity: 1; }
          90% { opacity: 1; }
          100% { transform: translateX(120vw); opacity: 0; }
        }
        @keyframes f1SlideInLeft {
          from { transform: translateX(-80px); opacity: 0; }
          to { transform: translateX(0); opacity: 1; }
        }
        @keyframes f1SlideInRight {
          from { transform: translateX(80px); opacity: 0; }
          to { transform: translateX(0); opacity: 1; }
        }
        @keyframes f1ClipReveal {
          from { clip-path: inset(0 100% 0 0); }
          to { clip-path: inset(0 0% 0 0); }
        }
        @keyframes f1FadeOut {
          from { opacity: 1; transform: scale(1); }
          to { opacity: 0; transform: scale(1.05); }
        }
      `}</style>

      <div
        className="fixed inset-0 z-50 flex items-center justify-center overflow-hidden"
        style={{
          background: '#000000',
          fontFamily: 'var(--font-geist-sans), system-ui, sans-serif',
          animation: isFadingOut ? 'f1FadeOut 0.5s ease-out forwards' : undefined,
          willChange: 'opacity, transform',
        }}
      >
        {/* Skip button */}
        <button
          onClick={handleSkip}
          className="absolute top-6 right-6 z-[60] cursor-pointer border-none bg-transparent px-4 py-2 text-xs tracking-[0.08em]"
          style={{
            color: '#6b7280',
            fontFamily: 'var(--font-geist-mono), monospace',
            transition: 'color 0.15s ease',
          }}
          onMouseEnter={(e) => { (e.target as HTMLElement).style.color = '#eef0f5'; }}
          onMouseLeave={(e) => { (e.target as HTMLElement).style.color = '#6b7280'; }}
        >
          Skip intro
        </button>

        {/* Phase 1: WILTZ Logo Reveal */}
        {phase >= 1 && phase < 3 && (
          <div
            style={{
              position: 'absolute',
              inset: 0,
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              justifyContent: 'center',
              zIndex: 10,
            }}
          >
            <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '16px', animation: 'f1ScaleIn 0.8s cubic-bezier(0.22, 1, 0.36, 1) forwards', willChange: 'transform, opacity' }}>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src="/logo.png" alt="" width={120} height={120} style={{ filter: 'drop-shadow(0 4px 12px rgba(0,0,0,0.5))' }} />
              <div
                style={{
                  fontSize: 'clamp(3rem, 8vw, 6rem)',
                  fontWeight: 600,
                  letterSpacing: '0.2em',
                  color: '#eef0f5',
                }}
              >
                WILTZ
              </div>
            </div>

            {/* Red sweep line */}
            <div
              style={{
                height: '2px',
                background: '#e10600',
                marginTop: '8px',
                animation: 'f1SweepLine 0.6s ease-out 0.3s forwards',
                width: 0,
                maxWidth: '320px',
                willChange: 'width',
              }}
            />

            {/* Subtitle */}
            <div
              style={{
                marginTop: '16px',
                fontSize: 'clamp(0.75rem, 2vw, 1.1rem)',
                fontWeight: 500,
                letterSpacing: '0.15em',
                color: '#6b7280',
                fontFamily: 'var(--font-geist-mono), monospace',
                opacity: 0,
                animation: 'f1FadeIn 0.5s ease-out 0.5s forwards',
                willChange: 'opacity',
              }}
            >
              F1 Dashboard
            </div>
          </div>
        )}

        {/* Phase 2: Speed Lines */}
        {phase >= 2 && phase < 4 && (
          <div
            style={{
              position: 'absolute',
              inset: 0,
              overflow: 'hidden',
              pointerEvents: 'none',
              zIndex: 5,
            }}
          >
            {[...Array(12)].map((_, i) => {
              const yPos = 5 + (i * 8.3);
              const duration = 0.5 + Math.random() * 0.6;
              const delay = i * 0.08;
              const height = i % 3 === 0 ? 2 : 1;
              const opacity = 0.1 + (i % 4) * 0.06;
              return (
                <div
                  key={`speed-${i}`}
                  style={{
                    position: 'absolute',
                    top: `${yPos}%`,
                    left: 0,
                    width: `${80 + (i % 5) * 30}px`,
                    height: `${height}px`,
                    background: `linear-gradient(90deg, transparent, rgba(238,240,245,${opacity}), rgba(238,240,245,${opacity * 0.6}), transparent)`,
                    animation: `f1SpeedLine ${duration}s linear ${delay}s forwards`,
                    opacity: 0,
                    willChange: 'transform, opacity',
                  }}
                />
              );
            })}
          </div>
        )}

        {/* Phase 3: Driver Cards */}
        {phase >= 3 && phase < 5 && (
          <div
            style={{
              position: 'absolute',
              inset: 0,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              zIndex: 15,
              padding: '0 24px',
            }}
          >
            <div
              style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(3, minmax(0, 260px))',
                gap: '12px',
                maxWidth: '840px',
                width: '100%',
              }}
            >
              {TOP_6.map((standing, i) => {
                const driver = DRIVERS_2026[standing.driverId];
                const team = TEAMS_2026[standing.teamId];
                if (!driver || !team) return null;

                const fromLeft = i % 3 < 2;
                const delay = i * 0.15;

                return (
                  <div
                    key={standing.driverId}
                    style={{
                      background: 'rgba(14,16,21,0.9)',
                      borderLeft: `3px solid ${team.color}`,
                      borderRadius: '4px',
                      padding: '14px 16px',
                      display: 'flex',
                      alignItems: 'center',
                      gap: '14px',
                      opacity: 0,
                      animation: `${fromLeft ? 'f1SlideInLeft' : 'f1SlideInRight'} 0.5s cubic-bezier(0.22, 1, 0.36, 1) ${delay}s forwards`,
                      willChange: 'transform, opacity',
                      backdropFilter: 'blur(8px)',
                    }}
                  >
                    {/* Driver number */}
                    <div
                      style={{
                        fontSize: '1.75rem',
                        fontWeight: 500,
                        color: team.color,
                        lineHeight: 1,
                        minWidth: '44px',
                        fontFamily: 'var(--font-geist-mono), monospace',
                      }}
                    >
                      {driver.number}
                    </div>

                    {/* Driver info */}
                    <div style={{ flex: 1, minWidth: 0 }}>
                      <div
                        style={{
                          color: '#eef0f5',
                          fontWeight: 500,
                          fontSize: '0.9rem',
                          lineHeight: 1.2,
                          whiteSpace: 'nowrap',
                          overflow: 'hidden',
                          textOverflow: 'ellipsis',
                        }}
                      >
                        {driver.name}
                      </div>
                      <div
                        style={{
                          color: '#6b7280',
                          fontSize: '0.7rem',
                          fontWeight: 400,
                          marginTop: '2px',
                          letterSpacing: '0.04em',
                          fontFamily: 'var(--font-geist-mono), monospace',
                        }}
                      >
                        {team.shortName}
                      </div>
                    </div>

                    {/* Points badge */}
                    <div
                      style={{
                        background: 'rgba(238,240,245,0.06)',
                        borderRadius: '4px',
                        padding: '4px 8px',
                        color: '#eef0f5',
                        fontSize: '0.75rem',
                        fontWeight: 500,
                        fontFamily: 'var(--font-geist-mono), monospace',
                        whiteSpace: 'nowrap',
                      }}
                    >
                      {standing.points}
                      <span style={{ color: '#6b7280', fontWeight: 400, marginLeft: '2px', fontSize: '0.6rem' }}>
                        pts
                      </span>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        )}

        {/* Phase 4: Championship Text */}
        {phase >= 4 && (
          <div
            style={{
              position: 'absolute',
              inset: 0,
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              justifyContent: 'center',
              zIndex: 20,
            }}
          >
            {/* Red accent line */}
            <div
              style={{
                width: 0,
                height: '2px',
                background: '#e10600',
                animation: 'f1SweepLine 0.5s ease-out forwards',
                maxWidth: '200px',
                willChange: 'width',
                marginBottom: '20px',
              }}
            />

            {/* 2026 Formula 1 */}
            <div
              style={{
                fontSize: 'clamp(1.5rem, 5vw, 3.5rem)',
                fontWeight: 600,
                color: '#eef0f5',
                letterSpacing: '0.08em',
                animation: 'f1ClipReveal 0.6s ease-out 0.1s forwards',
                clipPath: 'inset(0 100% 0 0)',
                willChange: 'clip-path',
                lineHeight: 1.1,
              }}
            >
              2026 Formula 1
            </div>

            {/* World Championship */}
            <div
              style={{
                fontSize: 'clamp(0.8rem, 2.5vw, 1.4rem)',
                fontWeight: 500,
                color: '#6b7280',
                letterSpacing: '0.15em',
                marginTop: '8px',
                fontFamily: 'var(--font-geist-mono), monospace',
                opacity: 0,
                animation: 'f1FadeIn 0.5s ease-out 0.4s forwards',
                willChange: 'opacity',
              }}
            >
              World Championship
            </div>
          </div>
        )}

        {/* Vignette overlay */}
        <div
          style={{
            position: 'absolute',
            inset: 0,
            background: 'radial-gradient(ellipse at center, transparent 40%, rgba(0,0,0,0.6) 100%)',
            pointerEvents: 'none',
            zIndex: 1,
          }}
        />
      </div>
    </>
  );
}
