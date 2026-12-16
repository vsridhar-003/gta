import React, { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import {
  ACTIVE_ARSENAL_MISSION,
  ARSENAL_STATS,
  WEAPON_SECTORS
} from '../data/portfolioData';
import { MagneticButton, ScrambleText, SplitWords } from './MotionPrimitives';
import {
  prefersReducedMotion,
  revealLeft,
  revealMask,
  revealScale,
  staggerText
} from '../utils/gsapAnimations';

function polarToXY(cx, cy, r, angleDeg) {
  const rad = ((angleDeg - 90) * Math.PI) / 180;
  return { x: cx + r * Math.cos(rad), y: cy + r * Math.sin(rad) };
}

function wedgePath(cx, cy, rIn, rOut, a0, a1) {
  const p1 = polarToXY(cx, cy, rOut, a0);
  const p2 = polarToXY(cx, cy, rOut, a1);
  const p3 = polarToXY(cx, cy, rIn, a1);
  const p4 = polarToXY(cx, cy, rIn, a0);
  const large = a1 - a0 > 180 ? 1 : 0;
  return [
    `M ${p1.x.toFixed(2)} ${p1.y.toFixed(2)}`,
    `A ${rOut} ${rOut} 0 ${large} 1 ${p2.x.toFixed(2)} ${p2.y.toFixed(2)}`,
    `L ${p3.x.toFixed(2)} ${p3.y.toFixed(2)}`,
    `A ${rIn} ${rIn} 0 ${large} 0 ${p4.x.toFixed(2)} ${p4.y.toFixed(2)}`,
    'Z'
  ].join(' ');
}

function SectorGlyph({ icon, x, y }) {
  return (
    <g transform={`translate(${x - 14}, ${y - 14})`} className="sector-glyph-group">
      {icon === 'react' && (
        <>
          <circle cx="14" cy="14" r="2.5" fill="currentColor" />
          <ellipse cx="14" cy="14" rx="11.5" ry="4.6" fill="none" stroke="currentColor" strokeWidth="1.7" />
          <ellipse cx="14" cy="14" rx="11.5" ry="4.6" fill="none" stroke="currentColor" strokeWidth="1.7" transform="rotate(60 14 14)" />
          <ellipse cx="14" cy="14" rx="11.5" ry="4.6" fill="none" stroke="currentColor" strokeWidth="1.7" transform="rotate(120 14 14)" />
        </>
      )}
      {icon === 'webgl' && (
        <>
          <polygon points="14,2 24,8 24,20 14,26 4,20 4,8" fill="none" stroke="currentColor" strokeWidth="1.7" />
          <polyline points="4,8 14,14 24,8" fill="none" stroke="currentColor" strokeWidth="1.4" />
          <line x1="14" y1="14" x2="14" y2="26" stroke="currentColor" strokeWidth="1.4" />
        </>
      )}
      {icon === 'ai' && (
        <>
          <rect x="7" y="7" width="14" height="14" rx="2.5" fill="none" stroke="currentColor" strokeWidth="1.7" />
          <path d="M11 3v4M17 3v4M11 21v4M17 21v4M3 11h4M3 17h4M21 11h4M21 17h4" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" />
          <text x="14" y="17" textAnchor="middle" fill="currentColor" fontSize="8.5" fontWeight="700">AI</text>
        </>
      )}
      {icon === 'python' && (
        <>
          <rect x="4" y="4" width="20" height="6" rx="1.5" fill="none" stroke="currentColor" strokeWidth="1.6" />
          <rect x="4" y="12" width="20" height="6" rx="1.5" fill="none" stroke="currentColor" strokeWidth="1.6" />
          <circle cx="8" cy="7" r="1" fill="currentColor" />
          <circle cx="8" cy="15" r="1" fill="currentColor" />
          <path d="M14 18v5M9 23h10" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
        </>
      )}
      {icon === 'uiux' && (
        <>
          <rect x="4" y="4" width="20" height="20" rx="2.5" fill="none" stroke="currentColor" strokeWidth="1.7" />
          <line x1="4" y1="11" x2="24" y2="11" stroke="currentColor" strokeWidth="1.5" />
          <line x1="12" y1="11" x2="12" y2="24" stroke="currentColor" strokeWidth="1.5" />
          <path d="M15 19l5-5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
        </>
      )}
      {icon === 'brush' && (
        <>
          <circle cx="14" cy="12" r="7.5" fill="none" stroke="currentColor" strokeWidth="1.7" />
          <polygon points="14,7.5 15.6,10.7 19,11.2 16.5,13.6 17.1,17 14,15.3 10.9,17 11.5,13.6 9,11.2 12.4,10.7" fill="currentColor" />
          <path d="M10.5 19l-1 6 4.5-2.2 4.5 2.2-1-6" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round" />
        </>
      )}
    </g>
  );
}

export default function SkillsSection({ onSelectMission }) {
  const sectionRef = useRef(null);
  const [activeSector, setActiveSector] = useState(WEAPON_SECTORS[1]);
  const [avatarFailed, setAvatarFailed] = useState(false);
  const [reelOpen, setReelOpen] = useState(false);

  const avatarSrc = `${import.meta.env.BASE_URL}assets/avatar-maya.png`;
  const polaroidThumbSrc = `${import.meta.env.BASE_URL}assets/project-cyber.png`;
  const SEGMENT_COUNT = 14;

  useEffect(() => {
    if (prefersReducedMotion()) return undefined;

    const ctx = gsap.context(() => {
      revealLeft('.arsenal-head-anim', sectionRef.current, { x: -30 });
      staggerText('.arsenal-title-word', sectionRef.current, {
        y: '110%',
        stagger: 0.06,
        duration: 0.65
      });

      revealScale('.blueprint-wheel-anim', '.arsenal-command-grid', { scale: 0.94, duration: 0.85 });
      revealMask('.polaroid-portrait-mask', '.arsenal-corkboard-panel', { duration: 0.9 });

      gsap.from('.paper-seg-row', {
        y: 12,
        opacity: 0,
        duration: 0.55,
        stagger: 0.1,
        ease: 'power3.out',
        clearProps: 'transform,opacity',
        scrollTrigger: {
          trigger: '.paper-dossier-stack',
          start: 'top 86%',
          once: true
        }
      });

      gsap.from('.active-mission-brief-card', {
        x: 24,
        opacity: 0,
        duration: 0.75,
        ease: 'expo.out',
        clearProps: 'transform,opacity',
        scrollTrigger: {
          trigger: '.arsenal-corkboard-panel',
          start: 'top 82%',
          once: true
        }
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  useEffect(() => {
    const onKey = (e) => {
      if (e.key === 'Escape') setReelOpen(false);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);

  const handleExecuteBigScore = () => {
    if (onSelectMission) {
      onSelectMission({
        budget: ACTIVE_ARSENAL_MISSION.presetBudget,
        scope: ACTIVE_ARSENAL_MISSION.presetScope,
        tierTitle: ACTIVE_ARSENAL_MISSION.title
      });
    }
    const target = document.getElementById('transmit');
    if (target) target.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section id="arsenal" ref={sectionRef} className="mr-section mr-section-divider">
      <div className="container">
        <div className="mr-section-head arsenal-head-anim">
          <div className="head-title-block">
            <h2 className="mr-section-title">
              <SplitWords text="03 // THE ARSENAL" wordClass="arsenal-title-word" />
            </h2>
            <span className="mr-bracket-sub">[SKILLSET // TACTICAL LOADOUT]</span>
          </div>
        </div>

        <div className="arsenal-command-grid">
          {/* Left Panel: Dark Blueprint Radar + 6-Sector Interactive Weapon Wheel */}
          <div className="blueprint-radar-panel blueprint-wheel-anim">
            <span className="bp-crosshair c-tl" aria-hidden="true">+</span>
            <span className="bp-crosshair c-tr" aria-hidden="true">+</span>
            <span className="bp-crosshair c-bl" aria-hidden="true">+</span>
            <span className="bp-crosshair c-br" aria-hidden="true">+</span>

            <div className="blueprint-top-bar">
              <span className="blueprint-pill">SKILL WHEEL LOADOUT &bull; CALIBRATED</span>
              <span className="blueprint-telemetry-id">SECTOR // 0{WEAPON_SECTORS.findIndex((s) => s.id === activeSector.id) + 1}</span>
            </div>

            <div className="weapon-wheel-box" role="tablist" aria-label="Weapon Wheel Skillset">
              <svg viewBox="0 0 400 400" className="weapon-wheel-svg">
                <circle cx="200" cy="200" r="184" fill="none" stroke="rgba(56, 189, 248, 0.16)" strokeWidth="1" strokeDasharray="4 6" />
                <circle cx="200" cy="200" r="158" fill="rgba(7, 13, 21, 0.88)" stroke="rgba(244, 185, 66, 0.25)" strokeWidth="1.2" />

                {WEAPON_SECTORS.map((sector, idx) => {
                  const step = 360 / WEAPON_SECTORS.length;
                  const a0 = idx * step - step / 2 + 2.5;
                  const a1 = (idx + 1) * step - step / 2 - 2.5;
                  const mid = idx * step;
                  const iconPt = polarToXY(200, 200, 108, mid);
                  const isActive = activeSector.id === sector.id;

                  return (
                    <g
                      key={sector.id}
                      role="tab"
                      tabIndex={0}
                      aria-selected={isActive}
                      className={`wheel-wedge tone-${sector.tone}${isActive ? ' is-active' : ''}`}
                      onClick={() => setActiveSector(sector)}
                      onMouseEnter={() => setActiveSector(sector)}
                      onKeyDown={(e) => {
                        if (e.key === 'Enter' || e.key === ' ') {
                          e.preventDefault();
                          setActiveSector(sector);
                        }
                      }}
                    >
                      <path d={wedgePath(200, 200, 62, 152, a0, a1)} />
                      <SectorGlyph icon={sector.icon} x={iconPt.x} y={iconPt.y} />
                    </g>
                  );
                })}

                <circle cx="200" cy="200" r="56" fill="#0c1118" stroke="rgba(244, 185, 66, 0.72)" strokeWidth="2" />
                <circle cx="200" cy="200" r="48" fill="none" stroke="rgba(56, 189, 248, 0.35)" strokeWidth="1" strokeDasharray="3 3" />
                <text x="200" y="191" textAnchor="middle" fill="#f5f5f7" fontSize="13.5" fontWeight="700" fontFamily="Chakra Petch, sans-serif" letterSpacing="1.6">
                  WEAPON
                </text>
                <text x="200" y="207" textAnchor="middle" fill="#f4b942" fontSize="13.5" fontWeight="700" fontFamily="Chakra Petch, sans-serif" letterSpacing="1.6">
                  WHEEL
                </text>
                <text x="200" y="220" textAnchor="middle" fill="#89a6bf" fontSize="6.8" fontWeight="600" fontFamily="Chakra Petch, sans-serif" letterSpacing="0.8">
                  / RADAR MATRIX
                </text>
              </svg>

              {WEAPON_SECTORS.map((sector, idx) => {
                const posClasses = ['lbl-top', 'lbl-tr', 'lbl-br', 'lbl-bot', 'lbl-bl', 'lbl-tl'];
                const isActive = activeSector.id === sector.id;
                return (
                  <button
                    key={sector.id}
                    type="button"
                    className={`wheel-outer-label tone-${sector.tone} ${posClasses[idx]}${isActive ? ' is-active' : ''}`}
                    onClick={() => setActiveSector(sector)}
                    onMouseEnter={() => setActiveSector(sector)}
                  >
                    {sector.label}
                  </button>
                );
              })}
            </div>

            <div className="blueprint-bottom-telemetry">
              <div className="bp-mini-sonar" aria-hidden="true">
                <span className="sonar-sweep" />
              </div>

              <div className="wheel-active-summary blueprint-summary" aria-live="polite">
                <div className="summary-top-line">
                  <strong>
                    <ScrambleText text={activeSector.label} />
                  </strong>
                  <span className={`summary-score-tag tone-${activeSector.tone}`}>{activeSector.score}</span>
                </div>
                <span>{activeSector.summary}</span>
              </div>

              <svg viewBox="0 0 96 42" className="bp-sparkline" aria-hidden="true">
                <polyline
                  points="4,36 20,26 36,30 52,15 68,21 84,8 92,12"
                  fill="none"
                  stroke="#f4b942"
                  strokeWidth="1.6"
                />
                <polyline
                  points="4,38 22,32 38,34 56,22 72,26 92,18"
                  fill="none"
                  stroke="#38bdf8"
                  strokeWidth="1.2"
                  opacity="0.7"
                />
              </svg>
            </div>
          </div>

          {/* Right Panel: Pinned Corkboard with Polaroid + Cream Dossier + Active Mission Brief */}
          <div id="intel" className="arsenal-corkboard-panel">
            <span className="cork-binder-clip" aria-hidden="true" />

            <div className="corkboard-inner-grid">
              <div className="corkboard-dossier-col">
                <div className="cork-polaroid-row">
                  <div className="arsenal-polaroid-stack cork-polaroid">
                    <span className="polaroid-wire-clip" aria-hidden="true" />
                    <div className="polaroid-sheet-back" aria-hidden="true" />
                    <div className="polaroid-frame-main polaroid-portrait-mask">
                      {!avatarFailed ? (
                        <img
                          src={avatarSrc}
                          alt="Agustina Taelynn operative portrait"
                          className="polaroid-avatar-img"
                          onError={() => setAvatarFailed(true)}
                        />
                      ) : (
                        <div className="polaroid-avatar-fallback" />
                      )}
                      <span className="polaroid-handwritten-caption">OPERATIVE: AGUSTINA TAELYNN</span>
                    </div>
                  </div>

                  <div className="cork-laurel-stack" aria-label="Awards & Honors">
                    <img
                      src={`${import.meta.env.BASE_URL}assets/sprites/stamp-awwwards-jury.png`}
                      alt="Awwwards Jury"
                      className="sprite-stamp-badge cork-seal"
                    />
                    <img
                      src={`${import.meta.env.BASE_URL}assets/sprites/stamp-fwa-sotd.png`}
                      alt="FWA SOTD"
                      className="sprite-stamp-badge cork-seal"
                    />
                  </div>
                </div>

                <div className="paper-dossier-stack">
                  <div className="paper-sheet-under" aria-hidden="true" />
                  <div className="paper-sheet-top">
                    <img
                      src={`${import.meta.env.BASE_URL}assets/sprites/stamp-confidential.png`}
                      alt="Confidential Top Priority"
                      className="paper-confidential-stamp"
                    />

                    <div className="paper-meta-header">
                      <span className="paper-meta-eyebrow">CLASSIFICATION:</span>
                      <h3 className="paper-classification-title">CREATIVE DIRECTOR &amp; FULL-STACK DEVELOPER</h3>
                      <p className="paper-operative-line">
                        OPERATIVE ID: <strong>AT-8942</strong>
                      </p>
                      <p className="paper-operative-line">
                        STATION: <strong>MADURAI</strong> // REPUTATION: <strong>LEGENDARY</strong>
                      </p>
                    </div>

                    <div className="paper-bars-list">
                      {ARSENAL_STATS.map((stat) => {
                        const filledCount = Math.round((stat.percent / 100) * SEGMENT_COUNT);
                        return (
                          <div key={stat.label} className="paper-seg-row">
                            <div className="paper-seg-meta">
                              <span>{stat.label}</span>
                              <strong className={`paper-seg-val tone-${stat.tone}`}>[{stat.percent}%]</strong>
                            </div>
                            <div className="paper-seg-track" aria-label={`${stat.label} ${stat.percent}%`}>
                              {Array.from({ length: SEGMENT_COUNT }).map((_, segIdx) => (
                                <span
                                  key={segIdx}
                                  className={`seg-block tone-${stat.tone}${segIdx < filledCount ? ' is-filled' : ''}`}
                                />
                              ))}
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  </div>
                </div>
              </div>

              <div className="active-mission-brief-card">
                <span className="brief-duct-tape" aria-hidden="true" />

                <div className="brief-header">
                  <span className="brief-eyebrow">{ACTIVE_ARSENAL_MISSION.eyebrow}</span>
                  <h3 className="brief-title">{ACTIVE_ARSENAL_MISSION.title}</h3>
                  <span className="brief-sub">{ACTIVE_ARSENAL_MISSION.subtitle}</span>
                </div>

                <div className="brief-wireframe-box">
                  <span className="wireframe-bounty-ribbon">{ACTIVE_ARSENAL_MISSION.bounty}</span>

                  <div className="wireframe-mini-reticle" aria-hidden="true">
                    <span className="reticle-ring" />
                    <span className="reticle-dot" />
                  </div>

                  <svg viewBox="0 0 260 110" className="wireframe-car-svg" aria-hidden="true">
                    <path
                      d="M28 74 L46 66 L82 42 L152 38 L194 56 L232 62 L238 74 L218 78 L42 78 Z"
                      fill="rgba(56, 189, 248, 0.08)"
                      stroke="#38bdf8"
                      strokeWidth="1.4"
                    />
                    <path
                      d="M84 44 L106 58 L174 58 L148 41 Z"
                      fill="none"
                      stroke="#7dd3fc"
                      strokeWidth="1"
                    />
                    <line x1="126" y1="41" x2="132" y2="58" stroke="#38bdf8" strokeWidth="1" />
                    <circle cx="72" cy="76" r="14" fill="#09131d" stroke="#38bdf8" strokeWidth="1.6" />
                    <circle cx="72" cy="76" r="6" fill="none" stroke="#f4b942" strokeWidth="1.2" />
                    <circle cx="192" cy="76" r="14" fill="#09131d" stroke="#38bdf8" strokeWidth="1.6" />
                    <circle cx="192" cy="76" r="6" fill="none" stroke="#f4b942" strokeWidth="1.2" />
                    <line x1="18" y1="90" x2="246" y2="90" stroke="rgba(56,189,248,0.35)" strokeWidth="1" strokeDasharray="4 4" />
                  </svg>
                </div>

                <div className="brief-bounty-strip">
                  <span className="bounty-pill">{ACTIVE_ARSENAL_MISSION.bounty}</span>
                  <span className="brief-difficulty">
                    DIFFICULTY: <strong>{'★'.repeat(ACTIVE_ARSENAL_MISSION.stars)}</strong>
                  </span>
                </div>

                <ul className="brief-features-grid">
                  {ACTIVE_ARSENAL_MISSION.features.map((feat) => (
                    <li key={feat}>
                      <span className="feat-check" aria-hidden="true">&#10003;</span>
                      <span>{feat}</span>
                    </li>
                  ))}
                </ul>

                <div className="brief-map-box">
                  <svg viewBox="0 0 260 110" className="brief-map-svg" aria-hidden="true">
                    <path d="M0 24 L260 14 M0 52 L260 66 M0 82 L260 72 M42 0 L58 110 M112 0 L98 110 M184 0 L204 110" stroke="rgba(56, 189, 248, 0.25)" strokeWidth="1" />
                    <path d="M128 0 Q146 38 134 72 T148 110" fill="none" stroke="rgba(20, 184, 166, 0.45)" strokeWidth="12" />
                    <circle cx="136" cy="52" r="14" fill="rgba(56, 189, 248, 0.16)" stroke="#38bdf8" strokeWidth="1" />
                    <circle cx="136" cy="52" r="4" fill="#f4b942" />
                  </svg>

                  <div className="brief-map-overlay">
                    <span className="map-target-eyebrow">TARGET:</span>
                    <strong>{ACTIVE_ARSENAL_MISSION.targetDomain}</strong>
                    <small>{ACTIVE_ARSENAL_MISSION.gps}</small>
                  </div>
                </div>

                <div className="brief-cta-stack">
                  <MagneticButton
                    type="button"
                    className="btn-gold btn-block btn-striped brief-exec-btn"
                    cursorLabel="START"
                    onClick={handleExecuteBigScore}
                  >
                    <span className="btn-inline-stack">
                      <strong>EXECUTE MISSION</strong>
                      <small>[START WORK]</small>
                    </span>
                  </MagneticButton>

                  <button
                    type="button"
                    className="btn-glass-box btn-block brief-reel-btn"
                    onClick={() => setReelOpen(true)}
                  >
                    VIEW ARSENAL REEL
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {reelOpen && (
        <div
          className="mr-modal"
          role="dialog"
          aria-modal="true"
          aria-labelledby="arsenal-reel-title"
        >
          <div className="mr-modal-backdrop" onClick={() => setReelOpen(false)} />
          <div className="mr-modal-card">
            <div className="mr-modal-head">
              <div>
                <h2 id="arsenal-reel-title">ARSENAL SHOWREEL // AT-8942</h2>
                <span className="mr-bracket-sub">WEBGL &bull; GSAP CHOREOGRAPHY &bull; AI SYSTEMS</span>
              </div>
              <button
                type="button"
                className="mr-modal-close"
                aria-label="Close modal"
                onClick={() => setReelOpen(false)}
              >
                &times;
              </button>
            </div>
            <div className="mr-modal-body">
              <div className="mr-reel-preview">
                <img src={polaroidThumbSrc} alt="The Big Score showcase frame" />
                <div className="reel-overlay-badge">THE BIG SCORE // 60 FPS REAL-TIME FLAGSHIP</div>
              </div>
              <p>
                Interactive blueprint architecture combining custom Three.js shaders, sub-frame GSAP ScrollTrigger sequences, and production AI pipelines built for Agustina Taelynn&apos;s flagship engagements.
              </p>
              <button
                type="button"
                className="btn-gold btn-block btn-striped"
                onClick={() => {
                  setReelOpen(false);
                  handleExecuteBigScore();
                }}
              >
                INITIATE THIS MISSION [PREFILL BRIEF]
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
