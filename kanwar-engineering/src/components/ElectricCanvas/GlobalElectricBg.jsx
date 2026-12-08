import { useState, useEffect } from 'react';
import ElectricCanvas from '../ElectricCanvas/ElectricCanvas';
import './GlobalElectricBg.css';

export default function GlobalElectricBg() {
  const [canvasEnabled, setCanvasEnabled] = useState(false);

  useEffect(() => {
    const finePointer = window.matchMedia('(hover: hover) and (pointer: fine)');
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
    const updateCanvasPreference = () => {
      setCanvasEnabled(finePointer.matches && !reducedMotion.matches);
    };

    updateCanvasPreference();
    finePointer.addEventListener('change', updateCanvasPreference);
    reducedMotion.addEventListener('change', updateCanvasPreference);
    return () => {
      finePointer.removeEventListener('change', updateCanvasPreference);
      reducedMotion.removeEventListener('change', updateCanvasPreference);
    };
  }, []);

  return (
    <div className="global-electric-bg" aria-hidden="true">
      <div className="global-electric-bg__orb global-electric-bg__orb--1" />
      <div className="global-electric-bg__orb global-electric-bg__orb--2" />
      <div className="global-electric-bg__orb global-electric-bg__orb--3" />
      <div className="global-electric-bg__orb global-electric-bg__orb--4" />
      <div className="global-electric-bg__noise" />
      {canvasEnabled && <ElectricCanvas intensity={1} />}
      <div className="global-electric-bg__vignette" />
    </div>
  );
}
