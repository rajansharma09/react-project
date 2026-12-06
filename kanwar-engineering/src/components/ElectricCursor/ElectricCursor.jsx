import { useEffect, useRef, useState } from 'react';
import './ElectricCursor.css';

export default function ElectricCursor() {
  const dotRef = useRef(null);
  const ringRef = useRef(null);
  const trailRef = useRef([]);
  const posRef = useRef({ x: -200, y: -200 });
  const ringPosRef = useRef({ x: -200, y: -200 });
  const [isHovering, setIsHovering] = useState(false);
  const [isClicking, setIsClicking] = useState(false);
  const rafRef = useRef(null);

  useEffect(() => {
    // Only on non-touch devices
    if (window.matchMedia('(hover: none)').matches) return;

    const onMove = (e) => { posRef.current = { x: e.clientX, y: e.clientY }; };
    const onDown = () => setIsClicking(true);
    const onUp = () => setIsClicking(false);
    const onEnter = (e) => {
      const el = e.target;
      if (el.closest('a,button,[role="button"],.service-card,.project-card,.industry-card')) {
        setIsHovering(true);
      }
    };
    const onLeave = (e) => {
      const el = e.target;
      if (el.closest('a,button,[role="button"],.service-card,.project-card,.industry-card')) {
        setIsHovering(false);
      }
    };

    document.addEventListener('mousemove', onMove, { passive: true });
    document.addEventListener('mousedown', onDown);
    document.addEventListener('mouseup', onUp);
    document.addEventListener('mouseover', onEnter);
    document.addEventListener('mouseout', onLeave);

    const animate = () => {
      const dot = dotRef.current;
      const ring = ringRef.current;
      if (!dot || !ring) { rafRef.current = requestAnimationFrame(animate); return; }

      // Dot follows instantly
      dot.style.transform = `translate(${posRef.current.x}px, ${posRef.current.y}px)`;

      // Ring lags behind (lerp)
      ringPosRef.current.x += (posRef.current.x - ringPosRef.current.x) * 0.12;
      ringPosRef.current.y += (posRef.current.y - ringPosRef.current.y) * 0.12;
      ring.style.transform = `translate(${ringPosRef.current.x}px, ${ringPosRef.current.y}px)`;

      rafRef.current = requestAnimationFrame(animate);
    };
    rafRef.current = requestAnimationFrame(animate);

    return () => {
      document.removeEventListener('mousemove', onMove);
      document.removeEventListener('mousedown', onDown);
      document.removeEventListener('mouseup', onUp);
      document.removeEventListener('mouseover', onEnter);
      document.removeEventListener('mouseout', onLeave);
      cancelAnimationFrame(rafRef.current);
    };
  }, []);

  // Don't render on touch devices
  if (typeof window !== 'undefined' && window.matchMedia('(hover: none)').matches) return null;

  return (
    <>
      <div
        ref={dotRef}
        className={`ec-dot ${isClicking ? 'ec-dot--click' : ''}`}
        aria-hidden="true"
      />
      <div
        ref={ringRef}
        className={`ec-ring ${isHovering ? 'ec-ring--hover' : ''} ${isClicking ? 'ec-ring--click' : ''}`}
        aria-hidden="true"
      />
    </>
  );
}
