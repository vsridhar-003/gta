import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import {
  hoverTilt,
  isFinePointer,
  magneticButton,
  prefersReducedMotion,
  scrambleText
} from '../utils/gsapAnimations';

/**
 * Masked SplitText-style word & character components (StrictMode safe)
 */
export function SplitChars({ text, className = '', charClass = 'split-char' }) {
  return (
    <span className={className} aria-label={text}>
      {text.split('').map((char, idx) => (
        <span key={idx} className="split-mask" aria-hidden="true">
          <span className={charClass}>{char === ' ' ? '\u00A0' : char}</span>
        </span>
      ))}
    </span>
  );
}

export function SplitWords({ text, className = '', wordClass = 'split-word' }) {
  return (
    <span className={className} aria-label={text}>
      {text.split(' ').map((word, idx, arr) => (
        <React.Fragment key={idx}>
          <span className="split-mask" aria-hidden="true">
            <span className={wordClass}>{word}</span>
          </span>
          {idx < arr.length - 1 ? ' ' : ''}
        </React.Fragment>
      ))}
    </span>
  );
}

/**
 * MagneticButton — Cursor-attracted interactive CTA wrapper
 */
export function MagneticButton({
  as = 'button',
  children,
  className = '',
  strength = 0.34,
  cursorLabel = 'SELECT',
  ...props
}) {
  const btnRef = useRef(null);

  useEffect(() => {
    const el = btnRef.current;
    if (!el) return undefined;
    return magneticButton(el, strength);
  }, [strength]);

  const Tag = as;
  return (
    <Tag ref={btnRef} className={`magnetic-target ${className}`} data-cursor={cursorLabel} {...props}>
      <span className="magnetic-inner">{children}</span>
    </Tag>
  );
}

/**
 * SpotlightCard — React Bits / 21st.dev style radial spotlight + optional 3D tilt
 */
export function SpotlightCard({
  as = 'div',
  children,
  className = '',
  enableTilt = false,
  maxTilt = 5,
  cursorLabel,
  ...props
}) {
  const cardRef = useRef(null);

  useEffect(() => {
    const el = cardRef.current;
    if (!el || prefersReducedMotion() || !isFinePointer()) return undefined;

    if (enableTilt) {
      return hoverTilt(el, maxTilt);
    }

    const onMove = (e) => {
      const rect = el.getBoundingClientRect();
      const px = ((e.clientX - rect.left) / rect.width) * 100;
      const py = ((e.clientY - rect.top) / rect.height) * 100;
      el.style.setProperty('--spot-x', `${px.toFixed(1)}%`);
      el.style.setProperty('--spot-y', `${py.toFixed(1)}%`);
    };

    el.addEventListener('mousemove', onMove);
    return () => el.removeEventListener('mousemove', onMove);
  }, [enableTilt, maxTilt]);

  const Tag = as;
  return (
    <Tag
      ref={cardRef}
      className={`spotlight-card ${className}`}
      data-cursor={cursorLabel}
      {...props}
    >
      <span className="spotlight-glow" aria-hidden="true" />
      {children}
    </Tag>
  );
}

/**
 * ScrambleText — Cipher-style character decode when text changes or on hover
 */
export function ScrambleText({ text, className = '', scrambleOnHover = false }) {
  const spanRef = useRef(null);

  useEffect(() => {
    if (!spanRef.current) return undefined;
    return scrambleText(spanRef.current, text, 420);
  }, [text]);

  const handleMouseEnter = () => {
    if (scrambleOnHover && spanRef.current) {
      scrambleText(spanRef.current, text, 360);
    }
  };

  return (
    <span ref={spanRef} className={className} onMouseEnter={handleMouseEnter}>
      {text}
    </span>
  );
}

/**
 * CustomCursor — Desktop HUD reticle cursor driven by gsap.quickTo (disabled on touch)
 */
export function CustomCursor() {
  const ringRef = useRef(null);
  const dotRef = useRef(null);
  const labelRef = useRef(null);

  useEffect(() => {
    if (prefersReducedMotion() || !isFinePointer()) return undefined;

    const ring = ringRef.current;
    const dot = dotRef.current;
    const label = labelRef.current;
    if (!ring || !dot || !label) return undefined;

    const ringX = gsap.quickTo(ring, 'x', { duration: 0.28, ease: 'power3.out' });
    const ringY = gsap.quickTo(ring, 'y', { duration: 0.28, ease: 'power3.out' });
    const dotX = gsap.quickTo(dot, 'x', { duration: 0.08, ease: 'none' });
    const dotY = gsap.quickTo(dot, 'y', { duration: 0.08, ease: 'none' });

    const onMove = (e) => {
      ring.classList.add('is-visible');
      dot.classList.add('is-visible');
      ringX(e.clientX);
      ringY(e.clientY);
      dotX(e.clientX);
      dotY(e.clientY);

      const target = e.target.closest('[data-cursor], a, button');
      const cursorTag = target?.getAttribute('data-cursor');
      if (cursorTag) {
        ring.classList.add('has-label');
        label.textContent = cursorTag;
      } else if (target) {
        ring.classList.remove('has-label');
        ring.classList.add('is-interactive');
        label.textContent = '';
      } else {
        ring.classList.remove('has-label', 'is-interactive');
        label.textContent = '';
      }
    };

    const onLeave = () => {
      ring.classList.remove('is-visible', 'has-label', 'is-interactive');
      dot.classList.remove('is-visible');
    };

    window.addEventListener('mousemove', onMove, { passive: true });
    document.addEventListener('mouseleave', onLeave);

    return () => {
      window.removeEventListener('mousemove', onMove);
      document.removeEventListener('mouseleave', onLeave);
    };
  }, []);

  return (
    <>
      <div ref={ringRef} className="hud-cursor-ring" aria-hidden="true">
        <span ref={labelRef} className="hud-cursor-label" />
      </div>
      <div ref={dotRef} className="hud-cursor-dot" aria-hidden="true" />
    </>
  );
}
