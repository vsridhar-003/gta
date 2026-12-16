import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export function prefersReducedMotion() {
  if (typeof window === 'undefined' || !window.matchMedia) return false;
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
}

export function isFinePointer() {
  if (typeof window === 'undefined' || !window.matchMedia) return false;
  return window.matchMedia('(pointer: fine)').matches;
}

/**
 * Motion Pattern: revealUp
 */
export function revealUp(targets, trigger, options = {}) {
  if (prefersReducedMotion()) return null;
  const {
    y = 32,
    duration = 0.8,
    stagger = 0.09,
    start = 'top 86%',
    ease = 'expo.out'
  } = options;

  return gsap.from(targets, {
    y,
    opacity: 0,
    duration,
    stagger,
    ease,
    clearProps: 'transform,opacity',
    scrollTrigger: {
      trigger,
      start,
      once: true
    }
  });
}

/**
 * Motion Pattern: revealLeft
 */
export function revealLeft(targets, trigger, options = {}) {
  if (prefersReducedMotion()) return null;
  const {
    x = -46,
    duration = 0.82,
    stagger = 0.1,
    start = 'top 85%',
    ease = 'power3.out'
  } = options;

  return gsap.from(targets, {
    x,
    opacity: 0,
    duration,
    stagger,
    ease,
    clearProps: 'transform,opacity',
    scrollTrigger: {
      trigger,
      start,
      once: true
    }
  });
}

/**
 * Motion Pattern: revealRight
 */
export function revealRight(targets, trigger, options = {}) {
  if (prefersReducedMotion()) return null;
  const {
    x = 46,
    duration = 0.82,
    stagger = 0.1,
    start = 'top 85%',
    ease = 'power3.out'
  } = options;

  return gsap.from(targets, {
    x,
    opacity: 0,
    duration,
    stagger,
    ease,
    clearProps: 'transform,opacity',
    scrollTrigger: {
      trigger,
      start,
      once: true
    }
  });
}

/**
 * Motion Pattern: revealScale
 */
export function revealScale(targets, trigger, options = {}) {
  if (prefersReducedMotion()) return null;
  const {
    scale = 0.9,
    y = 20,
    duration = 0.78,
    stagger = 0.1,
    start = 'top 86%',
    ease = 'back.out(1.35)'
  } = options;

  return gsap.from(targets, {
    scale,
    y,
    opacity: 0,
    duration,
    stagger,
    ease,
    clearProps: 'transform,opacity',
    scrollTrigger: {
      trigger,
      start,
      once: true
    }
  });
}

/**
 * Motion Pattern: revealMask (horizontal or vertical clip-path wipe)
 */
export function revealMask(target, trigger, options = {}) {
  if (prefersReducedMotion()) return null;
  const {
    direction = 'up',
    duration = 0.95,
    start = 'top 85%',
    ease = 'expo.out'
  } = options;

  const fromClip =
    direction === 'right'
      ? 'inset(0 100% 0 0)'
      : direction === 'left'
        ? 'inset(0 0 0 100%)'
        : 'inset(0 0 100% 0)';

  return gsap.fromTo(
    target,
    { clipPath: fromClip, opacity: 0.35 },
    {
      clipPath: 'inset(0 0 0% 0)',
      opacity: 1,
      duration,
      ease,
      clearProps: 'clipPath,opacity',
      scrollTrigger: {
        trigger,
        start,
        once: true
      }
    }
  );
}

/**
 * Motion Pattern: staggerText (SplitText-style masked character/word reveal)
 */
export function staggerText(targets, trigger = null, options = {}) {
  if (prefersReducedMotion()) return null;
  const {
    y = '115%',
    duration = 0.75,
    stagger = 0.028,
    ease = 'expo.out',
    start = 'top 86%'
  } = options;

  const config = {
    y,
    opacity: 0,
    duration,
    stagger,
    ease,
    clearProps: 'transform,opacity'
  };

  if (trigger) {
    config.scrollTrigger = {
      trigger,
      start,
      once: true
    };
  }

  return gsap.from(targets, config);
}

/**
 * Motion Pattern: imageParallax
 */
export function imageParallax(target, trigger, options = {}) {
  if (prefersReducedMotion()) return null;
  const { yPercent = -12, scale = 1.08, start = 'top bottom', end = 'bottom top' } = options;

  return gsap.fromTo(
    target,
    { yPercent: -yPercent * 0.5, scale },
    {
      yPercent: yPercent * 0.5,
      scale: 1,
      ease: 'none',
      scrollTrigger: {
        trigger,
        start,
        end,
        scrub: 0.65
      }
    }
  );
}

/**
 * Motion Pattern: scrollTimeline (scrubbed progress line / sequence)
 */
export function scrollTimeline(lineTarget, trigger, options = {}) {
  if (prefersReducedMotion()) return null;
  const { start = 'top 76%', end = 'bottom 78%', scrub = 0.55 } = options;

  return gsap.fromTo(
    lineTarget,
    { scaleY: 0 },
    {
      scaleY: 1,
      ease: 'none',
      transformOrigin: 'top center',
      scrollTrigger: {
        trigger,
        start,
        end,
        scrub
      }
    }
  );
}

/**
 * Motion Pattern: magneticButton (quickTo cursor pull on fine pointers)
 */
export function magneticButton(element, strength = 0.34) {
  if (!element || prefersReducedMotion() || !isFinePointer()) return () => {};

  const xTo = gsap.quickTo(element, 'x', { duration: 0.38, ease: 'power3.out' });
  const yTo = gsap.quickTo(element, 'y', { duration: 0.38, ease: 'power3.out' });

  const onMove = (e) => {
    const rect = element.getBoundingClientRect();
    const relX = e.clientX - (rect.left + rect.width / 2);
    const relY = e.clientY - (rect.top + rect.height / 2);
    xTo(relX * strength);
    yTo(relY * strength);
  };

  const onLeave = () => {
    gsap.to(element, {
      x: 0,
      y: 0,
      duration: 0.65,
      ease: 'elastic.out(1, 0.42)',
      overwrite: 'auto'
    });
  };

  element.addEventListener('mousemove', onMove);
  element.addEventListener('mouseleave', onLeave);

  return () => {
    element.removeEventListener('mousemove', onMove);
    element.removeEventListener('mouseleave', onLeave);
    gsap.set(element, { clearProps: 'x,y' });
  };
}

/**
 * Motion Pattern: hoverTilt (3D perspective tilt + spotlight CSS vars)
 */
export function hoverTilt(element, maxTilt = 7) {
  if (!element || prefersReducedMotion() || !isFinePointer()) return () => {};

  const rxTo = gsap.quickTo(element, 'rotationX', { duration: 0.35, ease: 'power2.out' });
  const ryTo = gsap.quickTo(element, 'rotationY', { duration: 0.35, ease: 'power2.out' });

  gsap.set(element, { transformPerspective: 950, transformStyle: 'preserve-3d' });

  const onMove = (e) => {
    const rect = element.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width;
    const py = (e.clientY - rect.top) / rect.height;
    rxTo((0.5 - py) * maxTilt * 2);
    ryTo((px - 0.5) * maxTilt * 2);
    element.style.setProperty('--spot-x', `${(px * 100).toFixed(1)}%`);
    element.style.setProperty('--spot-y', `${(py * 100).toFixed(1)}%`);
  };

  const onLeave = () => {
    gsap.to(element, {
      rotationX: 0,
      rotationY: 0,
      duration: 0.6,
      ease: 'power3.out',
      overwrite: 'auto'
    });
  };

  element.addEventListener('mousemove', onMove);
  element.addEventListener('mouseleave', onLeave);

  return () => {
    element.removeEventListener('mousemove', onMove);
    element.removeEventListener('mouseleave', onLeave);
    gsap.set(element, { clearProps: 'rotationX,rotationY,transformPerspective' });
  };
}

/**
 * React Bits-style Scramble Text effect (imperative DOM text node update, zero re-renders)
 */
const SCRAMBLE_GLYPHS = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789/#*';

export function scrambleText(element, finalText, durationMs = 460) {
  if (!element || prefersReducedMotion()) {
    if (element) element.textContent = finalText;
    return () => {};
  }

  let frameId = 0;
  const start = performance.now();

  const tick = (now) => {
    const progress = Math.min((now - start) / durationMs, 1);
    const lockedCount = Math.floor(progress * finalText.length);

    let out = '';
    for (let i = 0; i < finalText.length; i += 1) {
      const ch = finalText[i];
      if (ch === ' ' || i < lockedCount) {
        out += ch;
      } else {
        out += SCRAMBLE_GLYPHS[Math.floor(Math.random() * SCRAMBLE_GLYPHS.length)];
      }
    }

    element.textContent = out;
    if (progress < 1) {
      frameId = window.requestAnimationFrame(tick);
    } else {
      element.textContent = finalText;
    }
  };

  frameId = window.requestAnimationFrame(tick);
  return () => window.cancelAnimationFrame(frameId);
}
