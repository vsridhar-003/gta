import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { CASE_FILES } from '../data/portfolioData';
import { SplitWords, SpotlightCard } from './MotionPrimitives';
import {
  prefersReducedMotion,
  revealLeft,
  revealMask,
  revealScale,
  staggerText
} from '../utils/gsapAnimations';

export default function RapSheetSection() {
  const sectionRef = useRef(null);

  useEffect(() => {
    if (prefersReducedMotion()) return undefined;

    const ctx = gsap.context(() => {
      staggerText('.rap-title-word', sectionRef.current, {
        y: '110%',
        stagger: 0.06,
        duration: 0.65
      });

      revealMask('.rap-binder-shell', sectionRef.current, { duration: 0.95 });

      gsap.utils.toArray('.case-file-anim').forEach((row) => {
        revealLeft(row, row, { x: -24, duration: 0.7 });
      });

      revealScale('.case-polaroid-anim', '.rap-binder-shell', {
        scale: 0.88,
        y: 12,
        stagger: 0.14,
        duration: 0.68
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section id="rap-sheet" ref={sectionRef} className="mr-section mr-section-divider">
      <div className="container">
        <div className="mr-centered-head">
          <h2 className="mr-section-title">
            <SplitWords text="04 // CAREER RAP SHEET" wordClass="rap-title-word" />
          </h2>
          <span className="mr-bracket-sub">[OPERATIVE DOSSIER]</span>
        </div>

        <div className="rap-binder-wrap">
          <div className="rap-binder-shell">
            <span className="binder-tape" aria-hidden="true" />
            <span className="binder-side-tab" aria-hidden="true">
              CLASSIFICATION
            </span>
            <img
              src={`${import.meta.env.BASE_URL}assets/sprites/stamp-approved.png`}
              alt="Approved"
              className="binder-approved-stamp"
            />

            <div className="case-files-list">
              {CASE_FILES.map((file) => (
                <SpotlightCard
                  key={file.id}
                  as="article"
                  className="case-file-row case-file-anim"
                  cursorLabel="FILE"
                >
                  <div className="case-file-copy">
                    <div className="case-file-top">
                      <h3 className="case-file-title">{file.header}</h3>
                      <span className={`case-status-tag tone-${file.statusTone}`}>
                        {file.status}
                      </span>
                    </div>
                    <p className="case-file-summary">{file.summary}</p>
                  </div>

                  <div className="case-polaroid case-polaroid-anim" aria-hidden="true">
                    <span className="case-paperclip" />
                    <img
                      src={`${import.meta.env.BASE_URL}${file.photo}`}
                      alt=""
                    />
                  </div>
                </SpotlightCard>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
