import React, { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { MISSIONS } from '../data/portfolioData';
import { MagneticButton, SplitWords, SpotlightCard } from './MotionPrimitives';
import {
  prefersReducedMotion,
  revealLeft,
  revealMask,
  revealScale,
  staggerText
} from '../utils/gsapAnimations';

export default function ProjectsSection() {
  const sectionRef = useRef(null);
  const [selectedMission, setSelectedMission] = useState(null);

  useEffect(() => {
    if (prefersReducedMotion()) return undefined;

    const ctx = gsap.context(() => {
      revealLeft('.missions-head-anim', sectionRef.current, { x: -30 });
      staggerText('.missions-title-word', sectionRef.current, {
        y: '110%',
        stagger: 0.06,
        duration: 0.65
      });

      revealScale('.dossier-card-anim', '.missions-three-grid', {
        scale: 0.93,
        y: 26,
        stagger: 0.14,
        duration: 0.72
      });

      gsap.utils.toArray('.dossier-img-wrap').forEach((wrap) => {
        revealMask(wrap, wrap, { duration: 0.85 });
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  useEffect(() => {
    const onKey = (e) => {
      if (e.key === 'Escape') setSelectedMission(null);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);

  return (
    <section id="missions" ref={sectionRef} className="mr-section mr-section-divider">
      <div className="container">
        <div className="mr-section-head missions-head-anim">
          <div className="head-title-block">
            <h2 className="mr-section-title">
              <SplitWords text="02 // CURRENT MISSIONS" wordClass="missions-title-word" />
            </h2>
            <span className="mr-bracket-sub">[FEATURED PROJECTS]</span>
          </div>
          <img
            src={`${import.meta.env.BASE_URL}assets/sprites/stamp-confidential.png`}
            alt="Confidential Top Priority"
            className="sprite-stamp-priority"
          />
        </div>

        <div className="missions-three-grid">
          {MISSIONS.map((mission) => (
            <div key={mission.id} className="dossier-stack-wrap dossier-card-anim">
              <div className="dossier-paper-back" aria-hidden="true" />
              <SpotlightCard
                as="article"
                enableTilt
                maxTilt={4}
                cursorLabel="EXECUTE"
                className="dossier-mission-card"
              >
                <div className="dossier-img-wrap">
                  <span className="dossier-num-box">{mission.index}</span>
                  <span className="dossier-tag-pill">{mission.tag}</span>
                  <img
                    src={`${import.meta.env.BASE_URL}${mission.image}`}
                    alt={mission.title}
                    className="dossier-card-img"
                  />
                </div>

                <div className="dossier-card-body">
                  <h3 className="dossier-card-title">{mission.title}</h3>
                  <p className="dossier-card-sub">{mission.subtitle}</p>

                  <div className="dossier-card-foot">
                    <div className="difficulty-block">
                      <span className="diff-label">MISSION DIFFICULTY:</span>
                      <span className="diff-stars" aria-label={`${mission.stars} of 5 stars`}>
                        {'★'.repeat(mission.stars)}
                        {'☆'.repeat(5 - mission.stars)}
                      </span>
                    </div>

                    <MagneticButton
                      type="button"
                      className="btn-gold btn-xs"
                      cursorLabel="BRIEF"
                      onClick={() => setSelectedMission(mission)}
                    >
                      EXECUTE MISSION
                    </MagneticButton>
                  </div>
                </div>
              </SpotlightCard>
            </div>
          ))}
        </div>
      </div>

      {selectedMission && (
        <div className="mr-modal" role="dialog" aria-modal="true" aria-labelledby="mission-modal-title">
          <div className="mr-modal-backdrop" onClick={() => setSelectedMission(null)} />
          <div className="mr-modal-card">
            <div className="mr-modal-head">
              <div>
                <span className="mr-eyebrow">MISSION {selectedMission.index} // BRIEFING</span>
                <h2 id="mission-modal-title">{selectedMission.title}</h2>
              </div>
              <button
                type="button"
                className="mr-modal-close"
                aria-label="Close mission modal"
                onClick={() => setSelectedMission(null)}
              >
                &times;
              </button>
            </div>
            <div className="mr-modal-body">
              <div className="mr-reel-preview">
                <img
                  src={`${import.meta.env.BASE_URL}${selectedMission.image}`}
                  alt={selectedMission.title}
                />
              </div>
              <p>{selectedMission.details}</p>
              <div className="modal-stack-row">
                {selectedMission.stack.map((tech) => (
                  <span key={tech} className="mr-tech-chip">
                    {tech}
                  </span>
                ))}
              </div>
              <button
                type="button"
                className="btn-gold"
                onClick={() => setSelectedMission(null)}
              >
                CLOSE BRIEFING
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
