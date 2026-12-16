import React, { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ABOUT_OPERATIVE_DATA } from '../data/portfolioData';
import { MagneticButton, SplitWords } from './MotionPrimitives';
import { prefersReducedMotion, revealMask, staggerText } from '../utils/gsapAnimations';

export default function AboutSection() {
  const sectionRef = useRef(null);
  const [heroImgFailed, setHeroImgFailed] = useState(false);

  const portraitSrc = `${import.meta.env.BASE_URL}assets/hero-maya.png`;
  const BAR_SEGMENTS = 10;

  useEffect(() => {
    if (prefersReducedMotion()) return undefined;

    const ctx = gsap.context(() => {
      staggerText('.op-title-word', sectionRef.current, {
        y: '110%',
        stagger: 0.05,
        duration: 0.6
      });

      gsap.from('.op-col-left', {
        x: -28,
        opacity: 0,
        duration: 0.78,
        ease: 'expo.out',
        clearProps: 'transform,opacity',
        scrollTrigger: {
          trigger: '.operative-board-frame',
          start: 'top 80%',
          once: true
        }
      });

      revealMask('.op-center-polaroid-mask', '.operative-board-frame', { duration: 0.9 });

      gsap.from('.op-col-right', {
        x: 28,
        opacity: 0,
        duration: 0.78,
        ease: 'expo.out',
        clearProps: 'transform,opacity',
        scrollTrigger: {
          trigger: '.operative-board-frame',
          start: 'top 80%',
          once: true
        }
      });

      gsap.from('.op-stat-row', {
        y: 10,
        opacity: 0,
        duration: 0.5,
        stagger: 0.08,
        ease: 'power2.out',
        clearProps: 'transform,opacity',
        scrollTrigger: {
          trigger: '.op-stats-card',
          start: 'top 85%',
          once: true
        }
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section id="about" ref={sectionRef} className="mr-section mr-section-divider">
      <div className="container">
        <div className="operative-board-frame">
          {/* Dark HUD Steel Frame Top Header */}
          <header className="operative-board-header">
            <div className="op-header-left">
              <h2 className="mr-section-title op-board-title">
                <SplitWords text={ABOUT_OPERATIVE_DATA.eyebrow} wordClass="op-title-word" />
              </h2>
              <span className="op-board-subtitle">{ABOUT_OPERATIVE_DATA.subtitle}</span>
            </div>

            <div className="op-header-right">
              <div className="op-bank-row">
                <span className="op-wanted-stars" aria-label="5 stars">
                  {'★'.repeat(ABOUT_OPERATIVE_DATA.wantedStars)}
                </span>
                <strong className="op-bank-cash">{ABOUT_OPERATIVE_DATA.bountyBank}</strong>
              </div>
              <span className="op-rank-line">{ABOUT_OPERATIVE_DATA.statusLine}</span>
            </div>
          </header>

          {/* Corkboard 3-Column Operative Dossier */}
          <div className="operative-cork-surface">
            {/* Column 1: Manila File + Biometric Fingerprint + Territorial Map */}
            <div className="op-col-left">
              <div className="op-manila-sheet">
                <span className="op-folder-tab" aria-hidden="true" />
                <span className="op-manila-paperclip" aria-hidden="true" />

                <div className="op-file-top">
                  <span className="op-file-heading">CHARACTER FILE // AGUSTINA TAELYNN</span>
                  <span className="op-classified-stamp">CLASSIFIED</span>
                </div>

                <ul className="op-specs-list">
                  {ABOUT_OPERATIVE_DATA.specs.map((item) => (
                    <li key={item.label}>
                      <span className="spec-bullet" aria-hidden="true" />
                      <strong>{item.label}:</strong> {item.value}
                    </li>
                  ))}
                </ul>

                <p className="op-bio-copy">{ABOUT_OPERATIVE_DATA.bio}</p>

                <div className="op-biometric-row">
                  <div className="op-fingerprint-box" aria-hidden="true">
                    <svg viewBox="0 0 64 76" className="fingerprint-svg">
                      <g fill="none" stroke="#3d3122" strokeWidth="1.35" strokeLinecap="round">
                        <ellipse cx="32" cy="38" rx="6" ry="10" />
                        <ellipse cx="32" cy="38" rx="11" ry="16" strokeDasharray="16 5" />
                        <ellipse cx="32" cy="38" rx="16" ry="22" strokeDasharray="24 6" />
                        <ellipse cx="32" cy="38" rx="21" ry="28" strokeDasharray="28 8" />
                        <path d="M10 42 C10 18, 54 18, 54 44" strokeDasharray="14 4" />
                        <path d="M16 58 C24 68, 40 68, 48 58" />
                      </g>
                    </svg>
                  </div>

                  <div className="op-signature-box">
                    <small>OPERATIVE</small>
                    <div className="op-authorized-stamp">
                      AUTHORIZED
                      <br />
                      OPERATIVE
                    </div>
                    <small>SIGNATURE</small>
                  </div>

                  <div className="op-jury-shield" aria-label="Awwwards Jury">
                    <span className="jury-v" aria-hidden="true">
                      W
                    </span>
                    <small>AWWWARDS</small>
                    <strong>JURY</strong>
                  </div>
                </div>
              </div>

              {/* Overlapping Territory Satellite Photo Card */}
              <div className="op-territory-card">
                <span className="op-blue-pin" aria-hidden="true" />
                <div className="op-territory-map-frame">
                  <svg viewBox="0 0 280 140" className="op-map-svg" aria-hidden="true">
                    <rect width="280" height="140" fill="#17384d" />
                    <path
                      d="M44 130 C32 95, 58 60, 74 28 C105 8, 178 14, 212 34 C236 62, 224 102, 206 132 Z"
                      fill="#2d4039"
                      stroke="#556b5d"
                      strokeWidth="1.5"
                    />
                    <path
                      d="M66 56 L194 48 M78 88 L208 94 M118 22 L126 124 M162 24 L154 126"
                      stroke="rgba(226, 232, 240, 0.4)"
                      strokeWidth="1.2"
                    />
                    <circle cx="144" cy="70" r="16" fill="rgba(244, 185, 66, 0.16)" stroke="#f4b942" strokeWidth="1" />
                    <circle cx="144" cy="70" r="4.5" fill="#f4b942" />
                  </svg>
                </div>
                <span className="op-territory-caption">{ABOUT_OPERATIVE_DATA.territoryLabel}</span>
              </div>
            </div>

            {/* Column 2: Center Pinned Polaroid Photograph */}
            <div className="op-col-center">
              <div className="op-center-polaroid op-center-polaroid-mask">
                <span className="polaroid-tape-top" aria-hidden="true" />
                <span className="polaroid-tape-bl" aria-hidden="true" />
                <span className="polaroid-tape-br" aria-hidden="true" />

                <div className="op-polaroid-photo-wrap">
                  {!heroImgFailed ? (
                    <img
                      src={portraitSrc}
                      alt="Agustina Taelynn seated on custom sunset sports coupe"
                      className="op-polaroid-photo"
                      onError={() => setHeroImgFailed(true)}
                    />
                  ) : (
                    <div className="op-polaroid-fallback" />
                  )}
                </div>

                <div className="op-polaroid-label-strip">
                  <span>OPERATIVE:</span>
                  <strong>AGUSTINA TAELYNN</strong>
                </div>
              </div>
            </div>

            {/* Column 3: Stats & Attributes + Known Affiliations + Mini Awards + CTAs */}
            <div className="op-col-right">
              <div className="op-stats-card">
                <h3 className="op-card-heading">STATS &amp; ATTRIBUTES // OPERATIVE AT-8942</h3>

                <div className="op-gta-stats-list">
                  {ABOUT_OPERATIVE_DATA.gtaStats.map((stat) => {
                    const filledCount = Math.round((stat.percent / 100) * BAR_SEGMENTS);
                    return (
                      <div key={stat.label} className="op-stat-row">
                        <div className="op-stat-label">{stat.label}</div>
                        <div className="op-stat-bar-row">
                          <div className="op-stat-segments" aria-label={`${stat.label} ${stat.percent}%`}>
                            {Array.from({ length: BAR_SEGMENTS }).map((_, idx) => (
                              <span
                                key={idx}
                                className={`op-seg${idx < filledCount ? ' is-filled' : ''}`}
                              />
                            ))}
                          </div>
                          <span className="op-stat-pct">[{stat.percent}%]</span>
                        </div>
                      </div>
                    );
                  })}
                </div>

                <div className="op-confidential-inline">CONFIDENTIAL // TOP PRIORITY</div>
              </div>

              <div className="op-affiliations-card">
                <span className="op-gold-pin" aria-hidden="true" />
                <h3 className="op-card-heading">KNOWN AFFILIATIONS</h3>

                <ul className="op-affil-list">
                  {ABOUT_OPERATIVE_DATA.affiliations.map((affil) => (
                    <li key={affil.id}>
                      <span className={`affil-emblem tone-${affil.tone}`}>{affil.code}</span>
                      <div className="affil-copy">
                        <strong>{affil.org}</strong>
                        <span>{affil.role}</span>
                      </div>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="op-awards-trio">
                {ABOUT_OPERATIVE_DATA.miniAwards.map((aw) => (
                  <div key={aw.title} className="op-mini-award">
                    <strong>{aw.title}</strong>
                    <span>{aw.sub}</span>
                  </div>
                ))}
              </div>

              <div className="op-actions-stack">
                <MagneticButton
                  as="a"
                  href="#transmit"
                  className="btn-gold btn-block btn-striped op-exec-btn"
                  cursorLabel="HIRE"
                >
                  <span className="btn-inline-stack">
                    <strong>EXECUTE MISSION</strong>
                    <small>[CONTACT OPERATIVE]</small>
                  </span>
                </MagneticButton>

                <a href="#rap-sheet" className="btn-glass-box btn-block op-rap-btn">
                  VIEW FULL RAP SHEET
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
