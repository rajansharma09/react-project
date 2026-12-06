import { useState, useEffect } from 'react';
import ElectricCanvas from '../ElectricCanvas/ElectricCanvas';
import './GlobalElectricBg.css';

export default function GlobalElectricBg() {
  const [mousePos, setMousePos] = useState({ x: -9999, y: -9999 });

  useEffect(() => {
    const onMove = (e) => setMousePos({ x: e.clientX, y: e.clientY });
    const onLeave = () => setMousePos({ x: -9999, y: -9999 });
    window.addEventListener('mousemove', onMove, { passive: true });
    document.addEventListener('mouseleave', onLeave);
    return () => {
      window.removeEventListener('mousemove', onMove);
      document.removeEventListener('mouseleave', onLeave);
    };
  }, []);

  return (
    <div className="global-electric-bg" aria-hidden="true">
      <ElectricCanvas mousePos={mousePos} intensity={1} />
    </div>
  );
}
