import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ENGAGEMENT_TIERS } from '../data/portfolioData';
import { MagneticButton, SplitWords, SpotlightCard } from './MotionPrimitives';
import { prefersReducedMotion, revealScale, staggerText } from '../utils/gsapAnimations';

export default function ChooseHeistSection({ onSelectTier }) {
  const sectionRef = useRef(null);

  useEffect(() => {
    if (prefersReducedMotion()) return undefined;

    const ctx = gsap.context(() => {
      staggerText('.heist-title-word', sectionRef.current, {
        y: '110%',
        stagger: 0.06,
        duration: 0.65
      });

      revealScale('.heist-tier-anim', '.heist-tiers-grid', {
        scale: 0.93,
        y: 26,
        stagger: 0.14,
        duration: 0.72
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const handleChoose = (tier) => {
    if (onSelectTier) {
      onSelectTier({
        budget: tier.presetBudget,
        scope: tier.presetScope
      });
    }
    const target = document.getElementById('transmit');
    if (target) {
      target.scrollIntoView({ behavior: prefersReducedMotion() ? 'auto' : 'smooth' });
    }
  };

  return (
    <section id="heists" ref={sectionRef} className="mr-section mr-section-divider">
      <div className="container">
        <div className="mr-centered-head">
          <h2 className="mr-section-title">
            <SplitWords text="06 // CHOOSE YOUR HEIST" wordClass="heist-title-word" />
          </h2>
          <span className="mr-bracket-sub">[CONTRACT ENGAGEMENTS]</span>
        </div>

        <div className="heist-tiers-grid">
          {ENGAGEMENT_TIERS.map((tier) => (
            <SpotlightCard
              key={tier.id}
              as="article"
              enableTilt
              maxTilt={4}
              cursorLabel="CONTRACT"
              className="heist-tier-card heist-tier-anim"
            >
              <div className="hud-corner c-tl" aria-hidden="true" />
              <div className="hud-corner c-tr" aria-hidden="true" />
              <div className="hud-corner c-bl" aria-hidden="true" />
              <div className="hud-corner c-br" aria-hidden="true" />

              <div className="tier-head">
                <div>
                  <h3 className="tier-title">{tier.title}</h3>
                  <span className="tier-sub">{tier.subtitle}</span>
                </div>
                <div className="tier-price-box">
                  <strong className="tier-price">{tier.price}</strong>
                  <small className="tier-price-sub">{tier.priceSub}</small>
                </div>
              </div>

              <div className="tier-body">
                <span className="tier-list-label">DELIVERABLES:</span>
                <ul className="tier-deliverables">
                  {tier.deliverables.map((item) => (
                    <li key={item}>
                      <span className="tier-check" aria-hidden="true">&#10003;</span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="tier-foot">
                <span className="tier-timeline">
                  <span aria-hidden="true">&#9201;</span> {tier.timeline}
                </span>

                <MagneticButton
                  type="button"
                  className="btn-gold btn-block btn-striped"
                  cursorLabel="HIRE"
                  onClick={() => handleChoose(tier)}
                >
                  {tier.cta}
                </MagneticButton>
              </div>
            </SpotlightCard>
          ))}
        </div>
      </div>
    </section>
  );
}
