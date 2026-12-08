import { useEffect, useRef } from 'react';

/* ─── useReveal ──────────────────────────────────────────────────────────────
   Adds .is-visible to ref element when it enters the viewport.
*/
export function useReveal(threshold = 0.14) {
  const ref = useRef(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const obs = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) { el.classList.add('is-visible'); obs.disconnect(); } },
      { threshold }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, [threshold]);
  return ref;
}

/* ─── useStaggerReveal ───────────────────────────────────────────────────────
   Watches a container and stagger-reveals all [data-stagger] children.
*/
export function useStaggerReveal(staggerMs = 75, threshold = 0.08) {
  const ref = useRef(null);
  useEffect(() => {
    const container = ref.current;
    if (!container) return;
    const children = Array.from(container.querySelectorAll('[data-stagger]'));
    children.forEach((el, i) => { el.style.transitionDelay = `${i * staggerMs}ms`; });
    const obs = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          children.forEach((el) => el.classList.add('is-visible'));
          obs.disconnect();
        }
      },
      { threshold }
    );
    obs.observe(container);
    return () => obs.disconnect();
  }, [staggerMs, threshold]);
  return ref;
}

/* ─── useMagnet ──────────────────────────────────────────────────────────────
   Subtle magnetic pull on hover. Skipped on touch devices.
*/
export function useMagnet(strength = 0.36) {
  const ref = useRef(null);
  useEffect(() => {
    const el = ref.current;
    if (!el || window.matchMedia('(pointer: coarse)').matches) return;
    const onMove = (e) => {
      const r = el.getBoundingClientRect();
      const dx = (e.clientX - (r.left + r.width / 2)) * strength;
      const dy = (e.clientY - (r.top + r.height / 2)) * strength;
      el.style.transform = `translate(${dx}px,${dy}px)`;
    };
    const onLeave = () => { el.style.transform = ''; };
    el.addEventListener('mousemove', onMove);
    el.addEventListener('mouseleave', onLeave);
    return () => { el.removeEventListener('mousemove', onMove); el.removeEventListener('mouseleave', onLeave); };
  }, [strength]);
  return ref;
}

/* ─── useParallax ────────────────────────────────────────────────────────────
   Translates element on scroll by factor of its viewport offset.
*/
export function useParallax(factor = 0.16) {
  const ref = useRef(null);
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const el = ref.current;
    if (!el) return;
    const update = () => {
      const r = el.getBoundingClientRect();
      const offset = (r.top + r.height / 2 - window.innerHeight / 2) * factor;
      el.style.transform = `translateY(${offset}px)`;
    };
    window.addEventListener('scroll', update, { passive: true });
    update();
    return () => window.removeEventListener('scroll', update);
  }, [factor]);
  return ref;
}

/* ─── useTilt ────────────────────────────────────────────────────────────────
   3-D card tilt on hover. Skipped on touch devices.
*/
export function useTilt(maxDeg = 7) {
  const ref = useRef(null);
  useEffect(() => {
    const el = ref.current;
    if (!el || window.matchMedia('(pointer: coarse)').matches) return;
    const onMove = (e) => {
      const r = el.getBoundingClientRect();
      const x = (e.clientX - r.left) / r.width - 0.5;
      const y = (e.clientY - r.top) / r.height - 0.5;
      el.style.transform = `perspective(900px) rotateY(${x * maxDeg}deg) rotateX(${-y * maxDeg}deg) translateZ(6px)`;
      el.style.transition = 'transform 0.1s ease';
    };
    const onLeave = () => {
      el.style.transform = '';
      el.style.transition = 'transform 0.6s cubic-bezier(0.16,1,0.3,1)';
    };
    el.addEventListener('mousemove', onMove);
    el.addEventListener('mouseleave', onLeave);
    return () => { el.removeEventListener('mousemove', onMove); el.removeEventListener('mouseleave', onLeave); };
  }, [maxDeg]);
  return ref;
}

