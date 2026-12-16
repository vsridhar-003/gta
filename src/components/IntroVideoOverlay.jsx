import React, { useCallback, useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { prefersReducedMotion } from '../utils/gsapAnimations';

export default function IntroVideoOverlay({ onRevealStart, onComplete }) {
  const overlayRef = useRef(null);
  const videoWrapRef = useRef(null);
  const flashRef = useRef(null);
  const videoRef = useRef(null);
  const finishedRef = useRef(false);

  const [muted, setMuted] = useState(true);
  const [needsManualPlay, setNeedsManualPlay] = useState(false);
  const [progress, setProgress] = useState(0);

  const videoSrc = `${import.meta.env.BASE_URL}assets/intro-gta.mp4`;

  const triggerExit = useCallback(() => {
    if (finishedRef.current) return;
    finishedRef.current = true;

    if (onRevealStart) onRevealStart();

    if (prefersReducedMotion() || !overlayRef.current) {
      if (onComplete) onComplete();
      return;
    }

    const tl = gsap.timeline({
      onComplete: () => {
        if (onComplete) onComplete();
      }
    });

    tl.to(flashRef.current, {
      opacity: 0.85,
      duration: 0.14,
      ease: 'power2.out'
    })
      .to(
        videoWrapRef.current,
        {
          scale: 1.16,
          filter: 'brightness(1.45)',
          opacity: 0,
          duration: 0.72,
          ease: 'expo.inOut'
        },
        0.04
      )
      .to(
        overlayRef.current,
        {
          opacity: 0,
          duration: 0.65,
          ease: 'power2.inOut'
        },
        0.18
      )
      .to(
        flashRef.current,
        {
          opacity: 0,
          duration: 0.55,
          ease: 'power3.out'
        },
        0.16
      );
  }, [onComplete, onRevealStart]);

  useEffect(() => {
    if (prefersReducedMotion()) {
      triggerExit();
      return undefined;
    }

    window.scrollTo(0, 0);
    document.body.style.overflow = 'hidden';

    const videoEl = videoRef.current;
    if (videoEl) {
      videoEl.play().catch(() => {
        setNeedsManualPlay(true);
      });
    }

    const onKey = (e) => {
      if (e.key === 'Escape' || e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        triggerExit();
      }
    };
    window.addEventListener('keydown', onKey);

    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKey);
    };
  }, [triggerExit]);

  const handleManualPlay = () => {
    const videoEl = videoRef.current;
    if (!videoEl) return;
    videoEl
      .play()
      .then(() => setNeedsManualPlay(false))
      .catch(() => triggerExit());
  };

  const handleToggleAudio = () => {
    const videoEl = videoRef.current;
    const nextMuted = !muted;
    setMuted(nextMuted);
    if (videoEl) {
      videoEl.muted = nextMuted;
      if (!nextMuted && videoEl.paused) {
        videoEl.play().catch(() => {});
      }
    }
  };

  const handleTimeUpdate = () => {
    const videoEl = videoRef.current;
    if (!videoEl || !videoEl.duration) return;
    setProgress(Math.min(100, (videoEl.currentTime / videoEl.duration) * 100));
  };

  return (
    <div
      ref={overlayRef}
      className="intro-video-overlay"
      role="dialog"
      aria-modal="true"
      aria-label="GTA Cinematic Intro Video"
    >
      <div ref={flashRef} className="intro-flash-veil" aria-hidden="true" />

      <div ref={videoWrapRef} className="intro-video-stage">
        <video
          ref={videoRef}
          className="intro-video-player"
          src={videoSrc}
          autoPlay
          playsInline
          muted={muted}
          preload="auto"
          onTimeUpdate={handleTimeUpdate}
          onEnded={triggerExit}
          onError={triggerExit}
        />

        <div className="intro-vignette" aria-hidden="true" />

        <div className="intro-hud-top">
          <div className="intro-live-pill">
            <span className="intro-rec-dot" aria-hidden="true" />
            <span>AT // INCOMING TRANSMISSION</span>
          </div>
          <span className="intro-code-tag">VICE ARCHIVE REEL</span>
        </div>

        {needsManualPlay && (
          <div className="intro-center-prompt">
            <button
              type="button"
              className="btn-gold btn-striped intro-play-cta"
              onClick={handleManualPlay}
            >
              &#9654; LAUNCH MISSION INTRO
            </button>
          </div>
        )}

        <div className="intro-hud-bottom">
          <div className="intro-controls-row">
            <button
              type="button"
              className="intro-ctrl-btn"
              onClick={handleToggleAudio}
              aria-pressed={!muted}
            >
              {muted ? 'UNMUTE AUDIO' : 'AUDIO: LIVE'}
            </button>

            <button
              type="button"
              className="btn-gold intro-skip-btn"
              onClick={triggerExit}
            >
              SKIP INTRO [ENTER] &rarr;
            </button>
          </div>

          <div className="intro-progress-rail" aria-hidden="true">
            <div className="intro-progress-fill" style={{ width: `${progress}%` }} />
          </div>
        </div>
      </div>
    </div>
  );
}
