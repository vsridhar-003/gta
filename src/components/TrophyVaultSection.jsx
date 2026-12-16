import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { PRESS_OUTLETS, TROPHY_AWARDS } from '../data/portfolioData';
import { SplitWords, SpotlightCard } from './MotionPrimitives';
import { prefersReducedMotion, revealScale, revealUp, staggerText } from '../utils/gsapAnimations';

const AWARD_SPRITES = {
  awwwards: 'assets/sprites/award-awwwards.png',
  fwa: 'assets/sprites/award-fwa.png',
  cssda: 'assets/sprites/award-cssda.png'
};

export default function TrophyVaultSection() {
  const sectionRef = useRef(null);

  useEffect(() => {
    if (prefersReducedMotion()) return undefined;

    const ctx = gsap.context(() => {
      staggerText('.trophy-title-word', sectionRef.current, {
        y: '110%',
        stagger: 0.06,
        duration: 0.65
      });

      revealScale('.trophy-plaque-anim', '.trophy-plaques-row', {
        scale: 0.9,
        y: 22,
        stagger: 0.12,
        duration: 0.7
      });

      revealUp('.press-bar-anim', '.press-intel-box', { y: 20, duration: 0.7 });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section id="trophies" ref={sectionRef} className="mr-section mr-section-divider">
      <div className="container">
        <div className="mr-centered-head">
          <h2 className="mr-section-title">
            <SplitWords text="05 // TROPHY VAULT" wordClass="trophy-title-word" />
          </h2>
          <span className="mr-bracket-sub">&amp; RECOGNITION</span>
        </div>

        <div className="trophy-stage">
          <div className="vault-briefcase side-left" aria-hidden="true">
            <img
              src={`${import.meta.env.BASE_URL}assets/sprites/vault-briefcase.png`}
              alt=""
              className="vault-sprite-img"
            />
          </div>

          <div className="trophy-plaques-row">
            {TROPHY_AWARDS.map((award) => (
              <SpotlightCard
                key={award.id}
                as="article"
                enableTilt
                maxTilt={5}
                cursorLabel="AWARD"
                className="trophy-plaque trophy-plaque-anim"
              >
                <div className="plaque-badge-col" aria-hidden="true">
                  <img
                    src={`${import.meta.env.BASE_URL}${AWARD_SPRITES[award.id]}`}
                    alt={award.title}
                    className="award-sprite-img"
                  />
                </div>

                <div className="plaque-copy">
                  <strong className="plaque-org">{award.title}</strong>
                  <span className="plaque-sub">{award.subtitle}</span>
                  <span className="plaque-proj">{award.project}</span>
                  {award.stars > 0 && (
                    <span className="plaque-stars" aria-label="5 stars">
                      &#9733;&#9733;&#9733;&#9733;&#9733;
                    </span>
                  )}
                </div>
              </SpotlightCard>
            ))}
          </div>

          <div className="vault-briefcase side-right" aria-hidden="true">
            <img
              src={`${import.meta.env.BASE_URL}assets/sprites/gold-bars.png`}
              alt=""
              className="vault-sprite-img vault-bars-img"
            />
          </div>
        </div>

        <div className="press-intel-box press-bar-anim">
          <div className="press-title-line">
            <span className="press-rule" />
            <span>FEATURED INTEL &amp; PRESS</span>
            <span className="press-rule" />
          </div>

          <div className="press-logos-row">
            {PRESS_OUTLETS.map((outlet) => (
              <span key={outlet.id} className={`press-logo press-${outlet.id}`}>
                {outlet.name}
              </span>
            ))}
          </div>

          <img
            src={`${import.meta.env.BASE_URL}assets/sprites/banner-confirmed.png`}
            alt="Confirmed Field Record"
            className="press-banner-sprite"
          />
        </div>
      </div>
    </section>
  );
}
