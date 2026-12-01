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
        @keyframes f1RedGlow {
          0% { opacity: 0; transform: scale(0.3); }
          100% { opacity: 1; transform: scale(1.5); }
        }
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
        @keyframes f1Particle {
          0% { transform: translateY(0) translateX(0); opacity: 0; }
          20% { opacity: 0.8; }
          100% { transform: translateY(-200px) translateX(100px); opacity: 0; }
        }
        @keyframes f1PulseGlow {
          0%, 100% { opacity: 0.3; }
          50% { opacity: 0.7; }
        }
        @keyframes f1LineFlicker {
          0% { opacity: 0; width: 0; }
          30% { opacity: 1; }
          100% { opacity: 0.6; width: 40vw; }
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
          className="absolute top-6 right-6 z-[60] cursor-pointer border-none bg-transparent px-4 py-2 text-xs uppercase tracking-[0.2em]"
          style={{
            color: '#a1a8b3',
            fontFamily: 'var(--font-geist-mono), monospace',
            transition: 'color 0.2s ease',
          }}
          onMouseEnter={(e) => { (e.target as HTMLElement).style.color = '#f4f6f8'; }}
          onMouseLeave={(e) => { (e.target as HTMLElement).style.color = '#a1a8b3'; }}
        >
          Skip Intro
        </button>

        {/* ============================================================ */}
        {/* Phase 0: Red Glow Build */}
        {/* ============================================================ */}
        {phase >= 0 && (
          <>
            {/* Central red glow */}
            <div
              style={{
                position: 'absolute',
                inset: 0,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                pointerEvents: 'none',
              }}
            >
              <div
                style={{
                  width: '600px',
                  height: '600px',
                  borderRadius: '50%',
                  background: 'radial-gradient(circle, rgba(225,6,0,0.4) 0%, rgba(225,6,0,0.1) 40%, transparent 70%)',
                  animation: 'f1RedGlow 1.2s ease-out forwards',
                  willChange: 'transform, opacity',
                }}
              />
            </div>

            {/* Subtle red streaking particles */}
            {[...Array(6)].map((_, i) => (
              <div
                key={`particle-${i}`}
                style={{
                  position: 'absolute',
                  width: `${60 + i * 30}px`,
                  height: '1px',
                  background: `linear-gradient(90deg, transparent, rgba(225,6,0,${0.3 + i * 0.08}), transparent)`,
                  top: `${20 + i * 12}%`,
                  left: '30%',
                  animation: `f1LineFlicker ${1.2 + i * 0.15}s ease-out ${i * 0.12}s forwards`,
                  opacity: 0,
                  willChange: 'opacity, width',
                }}
              />
            ))}

            {/* Ambient pulse */}
            <div
              style={{
                position: 'absolute',
                inset: 0,
                background: 'radial-gradient(ellipse at center, rgba(225,6,0,0.08) 0%, transparent 60%)',
                animation: 'f1PulseGlow 2s ease-in-out infinite',
                pointerEvents: 'none',
              }}
            />
          </>
        )}

        {/* ============================================================ */}
        {/* Phase 1: WILTZ Logo Reveal */}
        {/* ============================================================ */}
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
            {/* Logo image + text */}
            <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '16px', animation: 'f1ScaleIn 0.8s cubic-bezier(0.16, 1, 0.3, 1) forwards', willChange: 'transform, opacity' }}>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src="/logo.png" alt="" width={120} height={120} style={{ mixBlendMode: 'screen', filter: 'drop-shadow(0 0 40px rgba(225,6,0,0.6))' }} />
              <div
                style={{
                  fontSize: 'clamp(3rem, 8vw, 6rem)',
                  fontWeight: 900,
                  letterSpacing: '0.3em',
                  color: '#f4f6f8',
                  textTransform: 'uppercase',
                  textShadow: '0 0 60px rgba(225,6,0,0.5), 0 0 120px rgba(225,6,0,0.2)',
                }}
              >
                WILTZ
              </div>
            </div>

            {/* Red sweep line */}
            <div
              style={{
                height: '3px',
                background: 'linear-gradient(90deg, transparent, #e10600, transparent)',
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
                letterSpacing: '0.5em',
                color: '#a1a8b3',
                textTransform: 'uppercase',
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

        {/* ============================================================ */}
        {/* Phase 2: Speed Lines */}
        {/* ============================================================ */}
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
              const opacity = 0.15 + (i % 4) * 0.1;
              return (
                <div
                  key={`speed-${i}`}
                  style={{
                    position: 'absolute',
                    top: `${yPos}%`,
                    left: 0,
                    width: `${80 + (i % 5) * 30}px`,
                    height: `${height}px`,
                    background: `linear-gradient(90deg, transparent, rgba(244,246,248,${opacity}), rgba(244,246,248,${opacity * 0.6}), transparent)`,
                    animation: `f1SpeedLine ${duration}s linear ${delay}s forwards`,
                    opacity: 0,
                    willChange: 'transform, opacity',
                  }}
                />
              );
            })}
          </div>
        )}

        {/* ============================================================ */}
        {/* Phase 3: Driver Cards */}
        {/* ============================================================ */}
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
                      borderLeft: `4px solid ${team.color}`,
                      borderRadius: '4px',
                      padding: '14px 16px',
                      display: 'flex',
                      alignItems: 'center',
                      gap: '14px',
                      opacity: 0,
                      animation: `${fromLeft ? 'f1SlideInLeft' : 'f1SlideInRight'} 0.5s cubic-bezier(0.16, 1, 0.3, 1) ${delay}s forwards`,
                      willChange: 'transform, opacity',
                      backdropFilter: 'blur(8px)',
                    }}
                  >
                    {/* Driver number */}
                    <div
                      style={{
                        fontSize: '1.75rem',
                        fontWeight: 900,
                        color: team.color,
                        lineHeight: 1,
                        minWidth: '44px',
                        fontFamily: 'var(--font-geist-sans), system-ui, sans-serif',
                      }}
                    >
                      {driver.number}
                    </div>

                    {/* Driver info */}
                    <div style={{ flex: 1, minWidth: 0 }}>
                      <div
                        style={{
                          color: '#f4f6f8',
                          fontWeight: 700,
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
                          color: '#a1a8b3',
                          fontSize: '0.7rem',
                          fontWeight: 500,
                          marginTop: '2px',
                          textTransform: 'uppercase',
                          letterSpacing: '0.08em',
                          fontFamily: 'var(--font-geist-mono), monospace',
                        }}
                      >
                        {team.shortName}
                      </div>
                    </div>

                    {/* Points badge */}
                    <div
                      style={{
                        background: 'rgba(244,246,248,0.08)',
                        borderRadius: '4px',
                        padding: '4px 8px',
                        color: '#f4f6f8',
                        fontSize: '0.75rem',
                        fontWeight: 700,
                        fontFamily: 'var(--font-geist-mono), monospace',
                        whiteSpace: 'nowrap',
                      }}
                    >
                      {standing.points}
                      <span style={{ color: '#a1a8b3', fontWeight: 400, marginLeft: '2px', fontSize: '0.6rem' }}>
                        PTS
                      </span>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        )}

        {/* ============================================================ */}
        {/* Phase 4: Championship Text */}
        {/* ============================================================ */}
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
                height: '3px',
                background: '#e10600',
                animation: 'f1SweepLine 0.5s ease-out forwards',
                maxWidth: '200px',
                willChange: 'width',
                marginBottom: '20px',
              }}
            />

            {/* 2026 FORMULA 1 */}
            <div
              style={{
                fontSize: 'clamp(1.5rem, 5vw, 3.5rem)',
                fontWeight: 900,
                color: '#f4f6f8',
                textTransform: 'uppercase',
                letterSpacing: '0.15em',
                animation: 'f1ClipReveal 0.6s ease-out 0.1s forwards',
                clipPath: 'inset(0 100% 0 0)',
                willChange: 'clip-path',
                lineHeight: 1.1,
              }}
            >
              2026 Formula 1
            </div>

            {/* WORLD CHAMPIONSHIP */}
            <div
              style={{
                fontSize: 'clamp(0.8rem, 2.5vw, 1.4rem)',
                fontWeight: 700,
                color: '#a1a8b3',
                textTransform: 'uppercase',
                letterSpacing: '0.4em',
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

        {/* Vignette overlay — always present */}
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
