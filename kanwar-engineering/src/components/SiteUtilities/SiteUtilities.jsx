import { useEffect, useState } from 'react';
import { ArrowUp } from 'lucide-react';
import './SiteUtilities.css';

export default function SiteUtilities() {
  const [progress, setProgress] = useState(0);
  const [showTop, setShowTop] = useState(false);
  useEffect(() => {
    const update = () => { const maxScroll = document.documentElement.scrollHeight - window.innerHeight; setProgress(maxScroll > 0 ? (window.scrollY / maxScroll) * 100 : 0); setShowTop(window.scrollY > 500); };
    update(); window.addEventListener('scroll', update, { passive: true }); return () => window.removeEventListener('scroll', update);
  }, []);
  return <><div className="scroll-progress" aria-hidden="true"><span style={{ transform: `scaleX(${progress / 100})` }} /></div><button className={`back-to-top ${showTop ? 'back-to-top--visible' : ''}`} onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })} aria-label="Back to top"><ArrowUp size={18} /></button></>;
}
