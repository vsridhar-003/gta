import React, { useEffect, useMemo, useRef, useState } from 'react';
import gsap from 'gsap';
import { FrostedFolderLookbook } from '@/components/ui/frosted-folder-lookbook';
import { SplitWords } from './MotionPrimitives';
import { prefersReducedMotion, revealLeft, revealScale, staggerText } from '../utils/gsapAnimations';

export default function LookbookSection() {
  const sectionRef = useRef(null);
  const [folderOpen, setFolderOpen] = useState(false);

  const lookbookSheets = useMemo(() => {
    const base = import.meta.env.BASE_URL;
    return [
      {
        image: `${base}assets/hero-maya.png`,
        alt: 'Sunset Boulevard custom coupe concept keyframe',
        code: 'LOOK 01',
        title: 'Sunset Coupe',
        detail: 'Creative Direction'
      },
      {
        image: `${base}assets/project-cyber.png`,
        alt: 'Cyber Heist real-time WebGL automotive showcase',
        code: 'LOOK 02',
        title: 'Cyber Heist',
        detail: 'Three.js / WebGL'
      },
      {
        image: `${base}assets/project-street.png`,
        alt: 'Street Sense computer vision smart city dashboard',
        code: 'LOOK 03',
        title: 'Street Sense',
        detail: 'AI Vision / Node'
      },
      {
        image: `${base}assets/project-neural.png`,
        alt: 'Neural Drift audio-reactive 3D shader environment',
        code: 'LOOK 04',
        title: 'Neural Drift',
        detail: 'GLSL Audio Studio'
      }
    ];
  }, []);

  useEffect(() => {
    if (prefersReducedMotion()) return undefined;

    const ctx = gsap.context(() => {
      revealLeft('.lookbook-head-anim', sectionRef.current, { x: -30 });
      staggerText('.lookbook-title-word', sectionRef.current, {
        y: '110%',
        stagger: 0.06,
        duration: 0.65
      });

      revealScale('.lookbook-stage-anim', '.arsenal-lookbook-shell', {
        scale: 0.96,
        duration: 0.85
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section id="lookbook" ref={sectionRef} className="mr-section mr-section-divider">
      <div className="container">
        <div className="mr-section-head lookbook-head-anim arsenal-head-split">
          <div className="head-title-block">
            <h2 className="mr-section-title">
              <SplitWords text="07 // CREATIVE ARCHIVE" wordClass="lookbook-title-word" />
            </h2>
            <span className="mr-bracket-sub">[FROSTED LOOKBOOK // INTERACTIVE DOSSIER]</span>
          </div>

          <div className={`arsenal-seal-pill${folderOpen ? ' is-open' : ''}`}>
            <span className="seal-led" aria-hidden="true" />
            <span>{folderOpen ? 'FILE UNSEALED // 4 PRINTS ON TABLE' : 'FILE SEALED // CLICK FOLDER TO OPEN'}</span>
          </div>
        </div>

        <div className="arsenal-lookbook-shell lookbook-stage-anim">
          <span className="bp-crosshair c-tl" aria-hidden="true">+</span>
          <span className="bp-crosshair c-tr" aria-hidden="true">+</span>
          <span className="bp-crosshair c-bl" aria-hidden="true">+</span>
          <span className="bp-crosshair c-br" aria-hidden="true">+</span>

          <FrostedFolderLookbook
            title="FILE 01"
            subtitle="Creative Direction Archive"
            line="Agustina Taelynn · 2026"
            footer="Handle with care"
            wordmark="FOLIO"
            sheets={lookbookSheets}
            openLabel="Open file"
            closeLabel="Close file"
            tint="#62c8d4"
            paper="#f3f7f9"
            background="#080d14"
            height="clamp(460px, 64svh, 620px)"
            onOpenChange={setFolderOpen}
          />
        </div>
      </div>
    </section>
  );
}
