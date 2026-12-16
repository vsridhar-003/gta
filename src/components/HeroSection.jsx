import React, { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { HERO_DATA } from '../data/portfolioData';
import { MagneticButton, SplitChars, SplitWords } from './MotionPrimitives';
import { prefersReducedMotion } from '../utils/gsapAnimations';

gsap.registerPlugin(ScrollTrigger);

export default function HeroSection({ introReady = true, onReplayIntro }) {
  const heroRef = useRef(null);
  const [imgFailed, setImgFailed] = useState(false);
  const [reelOpen, setReelOpen] = useState(false);

  const heroImgSrc = `${import.meta.env.BASE_URL}assets/hero-maya.png`;

  useEffect(() => {
    if (!introReady) return undefined;
    if (prefersReducedMotion()) return undefined;

    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ defaults: { ease: 'expo.out' } });

      tl.fromTo(
        '.mr-hero-media',
        { clipPath: 'inset(0 0 12% 0)', scale: 1.24, opacity: 0.25, filter: 'brightness(1.5)' },
        {
          clipPath: 'inset(0 0 0% 0)',
          scale: 1.02,
          opacity: 1,
          filter: 'brightness(1)',
          duration: 1.4,
          clearProps: 'clipPath,opacity,filter'
        }
      )
        .from(
          '.mr-hero-scrim',
          {
            opacity: 0,
            duration: 0.85,
            clearProps: 'opacity'
          },
          0
        )
        .from(
          '.mr-hero-char',
          {
            y: '125%',
            scale: 1.22,
            rotateZ: -3,
            opacity: 0,
            duration: 0.82,
            stagger: 0.032,
            ease: 'back.out(1.25)',
            clearProps: 'transform,opacity'
          },
          0.16
        )
        .fromTo(
          '.mr-hero-role-ribbon',
          { scaleX: 0, opacity: 0 },
          {
            scaleX: 1,
            opacity: 1,
            duration: 0.65,
            ease: 'expo.out',
            clearProps: 'opacity,scaleX'
          },
          0.44
        )
        .from(
          '.mr-hero-word',
          {
            y: '110%',
            opacity: 0,
            duration: 0.56,
            stagger: 0.04,
            clearProps: 'transform,opacity'
          },
          0.54
        )
        .from(
          '.mr-hero-fade',
          {
            y: 26,
            scale: 0.92,
            opacity: 0,
            duration: 0.68,
            stagger: 0.12,
            ease: 'power3.out',
            clearProps: 'transform,opacity'
          },
          0.64
        )
        .from(
          '.mr-hero-meta',
          {
            y: 24,
            opacity: 0,
            duration: 0.6,
            clearProps: 'transform,opacity'
          },
          0.78
        );

      const mm = gsap.matchMedia();
      mm.add('(min-width: 861px)', () => {
        gsap.to('.mr-hero-media', {
          yPercent: 10,
          scale: 1.07,
          ease: 'none',
          scrollTrigger: {
            trigger: heroRef.current,
            start: 'top top',
            end: 'bottom top',
            scrub: 0.6
          }
        });
      });

      return () => {
        mm.revert();
      };
    }, heroRef);

    return () => ctx.revert();
  }, [introReady]);

  useEffect(() => {
    const onKey = (e) => {
      if (e.key === 'Escape') setReelOpen(false);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);

  return (
    <section id="hero" ref={heroRef} className="mr-hero-section">
      <div className={`mr-hero-stage${introReady ? ' is-revealed' : ' is-preintro'}`}>
        <div className="mr-hero-bg-layer" aria-hidden="true">
          <div className="mr-hero-parallax">
            {!imgFailed ? (
              <img
                src={heroImgSrc}
                alt="Agustina Taelynn leaning against sports coupe at coastal sunset"
                className="mr-hero-media"
                onError={() => setImgFailed(true)}
              />
            ) : (
              <div className="mr-hero-fallback mr-hero-media" />
            )}
          </div>
          <div className="mr-hero-scrim" />
        </div>

        <div className="container mr-hero-container">
          <div className="mr-hero-content">
            <h1 className="mr-pricedown-title" aria-label={HERO_DATA.fullName}>
              <span className="hero-name-line">
                <SplitChars text={HERO_DATA.firstName} charClass="mr-hero-char" />
              </span>
              <span className="hero-name-line">
                <SplitChars text={HERO_DATA.lastName} charClass="mr-hero-char" />
              </span>
            </h1>

            <div className="mr-hero-role-ribbon">
              <p className="mr-hero-role">
                <SplitWords text={HERO_DATA.role} wordClass="mr-hero-word" />
              </p>
            </div>

            <p className="mr-hero-tagline mr-hero-fade">{HERO_DATA.tagline}</p>

            <div className="mr-hero-cta-row mr-hero-fade">
              <MagneticButton
                as="a"
                href="#missions"
                className="btn-gold btn-hero hero-launch-btn"
                cursorLabel="LAUNCH"
              >
                <svg viewBox="0 0 24 24" className="hero-btn-icon" aria-hidden="true">
                  <circle cx="12" cy="12" r="8" fill="none" stroke="currentColor" strokeWidth="2" />
                  <circle cx="12" cy="12" r="2.2" fill="currentColor" />
                  <path d="M12 2v4M12 18v4M2 12h4M18 12h4" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
                </svg>
                <span className="btn-stack-copy">
                  <strong>{HERO_DATA.primaryLabel}</strong>
                  <small>{HERO_DATA.primarySub}</small>
                </span>
              </MagneticButton>

              <MagneticButton
                type="button"
                className="btn-glass-box btn-hero hero-reel-btn"
                cursorLabel="REEL"
                onClick={() => setReelOpen(true)}
              >
                <svg viewBox="0 0 24 24" className="hero-btn-icon" aria-hidden="true">
                  <polygon points="7,5 20,12 7,19" fill="currentColor" />
                </svg>
                <span className="btn-stack-copy">
                  <strong>{HERO_DATA.reelLabel}</strong>
                  <small>{HERO_DATA.reelSub}</small>
                </span>
              </MagneticButton>
            </div>
          </div>
        </div>

        <div className="mr-hero-status-bar mr-hero-meta">
          <div className="mr-status-pill">
            {HERO_DATA.meta.map((m, idx) => (
              <React.Fragment key={m.value}>
                <span className="meta-pair">
                  {m.label && <span className="meta-k">{m.label}</span>}{' '}
                  <strong className={`meta-v${m.isLive ? ' is-live' : ''}`}>{m.value}</strong>
                  {m.stars && (
                    <span className="meta-stars" aria-label="5 stars">
                      &#9733;&#9733;&#9733;&#9733;&#9733;
                    </span>
                  )}
                </span>
                {idx < HERO_DATA.meta.length - 1 && (
                  <span className="meta-slash" aria-hidden="true">
                    //
                  </span>
                )}
              </React.Fragment>
            ))}
          </div>
        </div>
      </div>

      {reelOpen && (
        <div className="mr-modal" role="dialog" aria-modal="true" aria-labelledby="reel-modal-title">
          <div className="mr-modal-backdrop" onClick={() => setReelOpen(false)} />
          <div className="mr-modal-card">
            <div className="mr-modal-head">
              <div>
                <span className="mr-eyebrow">SHOWREEL // TRAILER</span>
                <h2 id="reel-modal-title">AGUSTINA TAELYNN — CREATIVE REEL</h2>
              </div>
              <button
                type="button"
                className="mr-modal-close"
                aria-label="Close trailer modal"
                onClick={() => setReelOpen(false)}
              >
                &times;
              </button>
            </div>
            <div className="mr-modal-body">
              <div className="mr-reel-preview">
                <img src={heroImgSrc} alt="Showreel cover frame" />
                <div className="reel-overlay-badge">DESIGN • CODE • WEBGL • AI</div>
              </div>
              <p>
                Explore Cyber Heist, Street Sense, and Neural Drift below to inspect live WebGL shaders, AI vision pipelines, and creative architecture.
              </p>
              <div className="modal-actions-row">
                <a href="#missions" className="btn-gold" onClick={() => setReelOpen(false)}>
                  JUMP TO CURRENT MISSIONS &rarr;
                </a>
                {onReplayIntro && (
                  <button
                    type="button"
                    className="btn-glass-box"
                    onClick={() => {
                      setReelOpen(false);
                      onReplayIntro();
                    }}
                  >
                    REPLAY INTRO VIDEO
                  </button>
                )}
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
