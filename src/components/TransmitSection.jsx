import React, { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { BUDGET_OPTIONS, SCOPE_OPTIONS } from '../data/portfolioData';
import { MagneticButton, SplitWords } from './MotionPrimitives';
import {
  prefersReducedMotion,
  revealMask,
  revealScale,
  staggerText
} from '../utils/gsapAnimations';

export default function TransmitSection({ preset }) {
  const sectionRef = useRef(null);
  const [selectedBudget, setSelectedBudget] = useState('$25K+');
  const [selectedScopes, setSelectedScopes] = useState(['[WEBGL / 3D]']);
  const [formState, setFormState] = useState({ name: '', email: '', message: '' });
  const [errors, setErrors] = useState({});
  const [sent, setSent] = useState(false);

  useEffect(() => {
    if (!preset) return;
    if (preset.budget) setSelectedBudget(preset.budget);
    if (preset.scope) {
      setSelectedScopes((prev) => (prev.includes(preset.scope) ? prev : [...prev, preset.scope]));
    }
    setSent(false);
  }, [preset]);

  useEffect(() => {
    if (prefersReducedMotion()) return undefined;

    const ctx = gsap.context(() => {
      staggerText('.transmit-title-word', sectionRef.current, {
        y: '110%',
        stagger: 0.06,
        duration: 0.65
      });

      revealMask('.terminal-shell', sectionRef.current, { duration: 0.9 });
      revealScale('.terminal-folder-col', '.terminal-shell', { scale: 0.93, duration: 0.75 });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const toggleScope = (scope) => {
    setSelectedScopes((prev) =>
      prev.includes(scope) ? prev.filter((item) => item !== scope) : [...prev, scope]
    );
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const next = {};
    if (formState.name.trim().length < 2) next.name = 'Enter your name or agency.';
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formState.email.trim())) next.email = 'Enter a valid email address.';
    if (formState.message.trim().length < 8) next.message = 'Provide at least 8 characters in your brief.';

    if (Object.keys(next).length > 0) {
      setErrors(next);
      return;
    }

    setSent(true);
  };

  return (
    <section id="transmit" ref={sectionRef} className="mr-section mr-section-divider">
      <div className="container">
        <div className="mr-centered-head">
          <h2 className="mr-section-title">
            <SplitWords text="08 // INITIATE TRANSMISSION" wordClass="transmit-title-word" />
          </h2>
          <span className="mr-bracket-sub">[ENCRYPTED CONTACT TERMINAL]</span>
        </div>

        <div className="terminal-shell">
          <div className="folder-rivet r-tl" aria-hidden="true" />
          <div className="folder-rivet r-tr" aria-hidden="true" />
          <div className="folder-rivet r-bl" aria-hidden="true" />
          <div className="folder-rivet r-br" aria-hidden="true" />

          {/* Left: Manila Confidential Folder + Clipped Polaroid */}
          <div className="terminal-folder-col" aria-hidden="true">
            <div className="manila-folder-sprite-wrap">
              <img
                src={`${import.meta.env.BASE_URL}assets/sprites/manila-folder.png`}
                alt=""
                className="manila-folder-img"
              />

              <img
                src={`${import.meta.env.BASE_URL}assets/sprites/stamp-confidential.png`}
                alt=""
                className="folder-confidential-sprite"
              />

              <div className="terminal-polaroid">
                <span className="case-paperclip" />
                <img
                  src={`${import.meta.env.BASE_URL}assets/polaroid-desk.png`}
                  alt=""
                />
              </div>

              <div className="inbound-handwritten">
                TO: AGUSTINA TAELYNN
              </div>
            </div>
          </div>

          {/* Right: Interactive Terminal Form */}
          <div className="terminal-form-col">
            {!sent ? (
              <form className="terminal-form" onSubmit={handleSubmit} noValidate>
                <div className="terminal-two-col">
                  <div className="terminal-field">
                    <label htmlFor="t-name">
                      IDENTIFICATION <small>[NAME / AGENCY]</small>
                    </label>
                    <input
                      id="t-name"
                      type="text"
                      value={formState.name}
                      onChange={(e) => {
                        setFormState((p) => ({ ...p, name: e.target.value }));
                        setErrors((p) => ({ ...p, name: '' }));
                      }}
                      placeholder="Name / Agency"
                    />
                    {errors.name && <span className="folder-err">{errors.name}</span>}
                  </div>

                  <div className="terminal-field">
                    <label htmlFor="t-email">
                      FREQUENCY <small>[EMAIL ADDRESS]</small>
                    </label>
                    <input
                      id="t-email"
                      type="email"
                      value={formState.email}
                      onChange={(e) => {
                        setFormState((p) => ({ ...p, email: e.target.value }));
                        setErrors((p) => ({ ...p, email: '' }));
                      }}
                      placeholder="Email Address"
                    />
                    {errors.email && <span className="folder-err">{errors.email}</span>}
                  </div>
                </div>

                {/* Budget & Scope Chips */}
                <div className="terminal-chips-row">
                  <div className="chip-group" role="group" aria-label="Budget Range">
                    {BUDGET_OPTIONS.map((budget) => (
                      <button
                        key={budget}
                        type="button"
                        className={`term-chip${selectedBudget === budget ? ' is-selected' : ''}`}
                        onClick={() => setSelectedBudget(budget)}
                      >
                        {budget}
                      </button>
                    ))}
                  </div>

                  <div className="chip-group" role="group" aria-label="Project Scope">
                    {SCOPE_OPTIONS.map((scope) => (
                      <button
                        key={scope}
                        type="button"
                        className={`term-chip${selectedScopes.includes(scope) ? ' is-selected' : ''}`}
                        onClick={() => toggleScope(scope)}
                      >
                        {scope}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="terminal-field">
                  <label htmlFor="t-msg">
                    MISSION OBJECTIVES <small>[MESSAGE / BRIEF]</small>
                  </label>
                  <textarea
                    id="t-msg"
                    rows="3"
                    value={formState.message}
                    onChange={(e) => {
                      setFormState((p) => ({ ...p, message: e.target.value }));
                      setErrors((p) => ({ ...p, message: '' }));
                    }}
                    placeholder="Message / Brief"
                  />
                  {errors.message && <span className="folder-err">{errors.message}</span>}
                </div>

                <MagneticButton
                  type="submit"
                  className="btn-gold btn-block transmit-cta-btn"
                  cursorLabel="TRANSMIT"
                >
                  <span className="btn-stack-center">
                    <strong>TRANSMIT BRIEFING</strong>
                    <small>[SEND ENCRYPTED MESSAGE]</small>
                  </span>
                  <span className="crosshair-icon" aria-hidden="true">&#8982;</span>
                </MagneticButton>
              </form>
            ) : (
              <div className="folder-sent" aria-live="polite">
                <span className="mr-eyebrow">// ENCRYPTED DISPATCH CONFIRMED</span>
                <h3>MISSION BRIEF LOGGED</h3>
                <p>
                  Received transmission from <strong>{formState.name.trim()}</strong> ({selectedBudget} &bull;{' '}
                  {selectedScopes.join(' ') || 'Custom Scope'}). Agustina Taelynn will reply via{' '}
                  <strong>{formState.email.trim()}</strong>.
                </p>
                <button
                  type="button"
                  className="btn-glass-box btn-sm"
                  onClick={() => {
                    setFormState({ name: '', email: '', message: '' });
                    setSent(false);
                  }}
                >
                  NEW TRANSMISSION
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}

