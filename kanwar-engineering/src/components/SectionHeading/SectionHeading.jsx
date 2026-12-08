import { useEffect, useRef } from 'react';
import './SectionHeading.css';

export default function SectionHeading({ eyebrow, title, subtitle, align = 'left' }) {
  const ref = useRef(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const obs = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) { el.classList.add('sh--visible'); obs.disconnect(); } },
      { threshold: 0.2 }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, []);

  return (
    <div ref={ref} className={`section-heading sh sh--${align}`}>
      {eyebrow && <span className="sh__eyebrow">{eyebrow}</span>}
      <h2 className="sh__title">{title}</h2>
      {subtitle && <p className="sh__subtitle">{subtitle}</p>}
    </div>
  );
}
