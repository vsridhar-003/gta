import React, { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { HERO_DATA, HUD_TELEMETRY, NAV_ITEMS } from '../data/portfolioData';
import { MagneticButton } from './MotionPrimitives';
import { prefersReducedMotion } from '../utils/gsapAnimations';

gsap.registerPlugin(ScrollTrigger);

export default function Navbar({ activeSection, onNavigate, introReady = true }) {
  const headerRef = useRef(null);
  const navRef = useRef(null);
  const indicatorRef = useRef(null);
  const progressRef = useRef(null);
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [audioOn, setAudioOn] = useState(true);

  useEffect(() => {
    if (!introReady) return undefined;

    if (prefersReducedMotion()) {
      gsap.set(headerRef.current, { y: 0, opacity: 1 });
      return undefined;
    }

    const ctx = gsap.context(() => {
      gsap.fromTo(
        headerRef.current,
        { y: -32, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.75, ease: 'expo.out', clearProps: 'transform,opacity' }
      );

      gsap.from('.nav-anim', {
        y: -14,
        opacity: 0,
        duration: 0.6,
        stagger: 0.04,
        delay: 0.12,
        ease: 'power3.out',
        clearProps: 'transform,opacity'
      });

      gsap.from('.mr-sub-hud', {
        y: -12,
        opacity: 0,
        duration: 0.55,
        delay: 0.25,
        ease: 'power2.out',
        clearProps: 'transform,opacity'
      });

      gsap.to(progressRef.current, {
        scaleX: 1,
        ease: 'none',
        scrollTrigger: {
          trigger: document.documentElement,
          start: 'top top',
          end: 'bottom bottom',
          scrub: true
        }
      });
    }, headerRef);

    return () => ctx.revert();
  }, [introReady]);

  useEffect(() => {
    const navEl = navRef.current;
    const indicatorEl = indicatorRef.current;
    if (!navEl || !indicatorEl) return;

    const activeEl = navEl.querySelector(`.nav-link[data-section="${activeSection}"]`);
    if (!activeEl) {
      gsap.to(indicatorEl, { opacity: 0, duration: 0.2 });
      return;
    }

    const left = activeEl.offsetLeft;
    const width = activeEl.offsetWidth;

    if (prefersReducedMotion()) {
      gsap.set(indicatorEl, { x: left, width, opacity: 1 });
    } else {
      gsap.to(indicatorEl, { x: left, width, opacity: 1, duration: 0.35, ease: 'expo.out' });
    }
  }, [activeSection]);

  useEffect(() => {
    document.body.style.overflow = drawerOpen ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [drawerOpen]);

  useEffect(() => {
    const onKey = (e) => {
      if (e.key === 'Escape') setDrawerOpen(false);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);

  const handleLink = (id) => {
    setDrawerOpen(false);
    if (onNavigate) onNavigate(id);
  };

  return (
    <>
      <header ref={headerRef} className={`mr-navbar${introReady ? ' is-revealed' : ' is-preintro'}`}>
        <div className="mr-navbar-inner">
          <a
            href="#hero"
            className="mr-brand nav-anim"
            data-cursor="HOME"
            onClick={() => handleLink('hero')}
          >
            <span className="mr-laurel-crest" aria-hidden="true">
              <svg viewBox="0 0 48 48" className="crest-svg">
                <path
                  d="M24 6 L36 11 L36 24 C36 33 24 41 24 41 C24 41 12 33 12 24 L12 11 Z"
                  fill="rgba(244, 185, 66, 0.14)"
                  stroke="#f4b942"
                  strokeWidth="1.8"
                />
                <path
                  d="M9 30 C5 23 6 14 11 9 M39 30 C43 23 42 14 37 9"
                  fill="none"
                  stroke="#f4b942"
                  strokeWidth="1.6"
                  strokeLinecap="round"
                  strokeDasharray="2 3"
                />
                <text
                  x="24"
                  y="27"
                  textAnchor="middle"
                  fill="#f4b942"
                  fontSize="13"
                  fontWeight="800"
                  fontFamily="Bebas Neue, sans-serif"
                  letterSpacing="1"
                >
                  A
                </text>
              </svg>
            </span>

            <span className="mr-brand-title">
              <span className="brand-at">AT</span>{' '}
              <span className="brand-slashes">//</span>{' '}
              <span className="brand-name">AGUSTINA TAELYNN</span>
            </span>
          </a>

          <nav ref={navRef} className="mr-nav" aria-label="Primary Navigation">
            <span ref={indicatorRef} className="mr-nav-indicator" aria-hidden="true" />
            {NAV_ITEMS.map((item) => (
              <a
                key={item.id}
                href={`#${item.id}`}
                data-section={item.id}
                className={`nav-link nav-anim${activeSection === item.id ? ' active' : ''}`}
                onClick={() => handleLink(item.id)}
              >
                <span className="nav-txt">{item.label}</span>
              </a>
            ))}
          </nav>

          <div className="mr-nav-right nav-anim">
            <MagneticButton
              as="a"
              href="#transmit"
              className="btn-gold btn-sm nav-hire-btn"
              cursorLabel="HIRE"
              onClick={() => handleLink('transmit')}
            >
              <span className="btn-inline-stack">
                <strong>START MISSION</strong>
                <small>[HIRE ME]</small>
              </span>
            </MagneticButton>

            <button
              type="button"
              className={`nav-audio-mobile${audioOn ? ' is-on' : ''}`}
              aria-label={audioOn ? 'Mute HUD audio' : 'Unmute HUD audio'}
              aria-pressed={audioOn}
              onClick={() => setAudioOn((prev) => !prev)}
            >
              <svg viewBox="0 0 24 24" className="mini-icon" aria-hidden="true">
                <path
                  d="M11 5L6 9H3v6h3l5 4V5z"
                  fill="currentColor"
                />
                {audioOn ? (
                  <path
                    d="M15.5 8.5a5 5 0 010 7M18.5 6a9 9 0 010 12"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                  />
                ) : (
                  <path
                    d="M16 9l5 6M21 9l-5 6"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                  />
                )}
              </svg>
            </button>

            <div className="radio-hud-chip" title="VICE-FM Radio Active">
              <span>{HUD_TELEMETRY.radio}</span>
            </div>

            <div className="live-dot-badge" aria-label="Live">
              <span className="live-dot" aria-hidden="true" />
              <span>LIVE</span>
            </div>

            <button
              type="button"
              className={`hamburger-btn${drawerOpen ? ' is-open' : ''}`}
              aria-label={drawerOpen ? 'Close menu' : 'Open menu'}
              aria-expanded={drawerOpen}
              aria-controls="mobile-drawer"
              onClick={() => setDrawerOpen((prev) => !prev)}
            >
              <span />
              <span />
              <span />
            </button>
          </div>
        </div>

        <div className="mr-progress-track" aria-hidden="true">
          <div ref={progressRef} className="mr-progress-fill" />
        </div>

        {/* Full-Width Centered Telemetry Sub-Bar */}
        <div className="mr-sub-hud" aria-label="System Telemetry">
          <span className="sub-hud-line" aria-hidden="true" />
          <div className="sub-hud-items">
            <span>
              WANTED LEVEL:{' '}
              <strong className="hud-stars">{'★'.repeat(HUD_TELEMETRY.wantedStars)}</strong>
            </span>
            <span className="hud-sep">//</span>
            <span>
              STATUS: <strong className="hud-gold">{HUD_TELEMETRY.status}</strong>
            </span>
            <span className="hud-sep">//</span>
            <span>
              RANK <strong className="hud-gold">120</strong>
            </span>
          </div>
          <span className="sub-hud-line" aria-hidden="true" />
        </div>
      </header>

      {drawerOpen && (
        <div
          className="mobile-drawer-backdrop"
          aria-hidden="true"
          onClick={() => setDrawerOpen(false)}
        />
      )}

      <aside
        id="mobile-drawer"
        className={`mobile-drawer${drawerOpen ? ' is-open' : ''}`}
        aria-label="Mobile Navigation"
        aria-hidden={!drawerOpen}
      >
        <div className="drawer-header">
          <span className="drawer-title">AT // HUD MENU</span>
          <button
            type="button"
            className="drawer-close"
            aria-label="Close menu"
            onClick={() => setDrawerOpen(false)}
          >
            &times;
          </button>
        </div>

        <nav className="drawer-nav">
          {NAV_ITEMS.map((item, idx) => (
            <a
              key={item.id}
              href={`#${item.id}`}
              className={`drawer-link${activeSection === item.id ? ' active' : ''}`}
              onClick={() => handleLink(item.id)}
            >
              <span className="drawer-num">0{idx + 1}.</span> {item.label}
            </a>
          ))}
        </nav>

        <div className="drawer-footer">
          <a
            href="#transmit"
            className="btn-gold btn-block"
            onClick={() => handleLink('transmit')}
          >
            START MISSION [HIRE ME]
          </a>
        </div>
      </aside>
    </>
  );
}
