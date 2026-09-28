import { useEffect, useRef, useState } from 'react';
import { stats } from '../../data/navigation';
import './Stats.css';

function useCountUp(target, duration = 1800, active) {
  const [count, setCount] = useState(0);
  useEffect(() => {
    if (!active) return;
    const num = parseInt(target.replace(/\D/g, ''));
    const suffix = target.replace(/[0-9]/g, '');
    let start = 0;
    const step = num / (duration / 16);
    const timer = setInterval(() => {
      start = Math.min(start + step, num);
      setCount(Math.floor(start) + suffix);
      if (start >= num) clearInterval(timer);
    }, 16);
    return () => clearInterval(timer);
  }, [active, target, duration]);
  return count || '0';
}

function StatItem({ value, label }) {
  const [active, setActive] = useState(false);
  const ref = useRef(null);
  const count = useCountUp(value, 1800, active);

  useEffect(() => {
    const obs = new IntersectionObserver(([e]) => { if (e.isIntersecting) setActive(true); }, { threshold: 0.5 });
    if (ref.current) obs.observe(ref.current);
    return () => obs.disconnect();
  }, []);

  return (
    <div className="stat-item" ref={ref}>
      <span className="stat-item__value">{count}</span>
      <span className="stat-item__label">{label}</span>
    </div>
  );
}

export default function Stats() {
  return (
    <section className="stats section--dark">
      <div className="container stats__grid">
        {stats.map((s) => <StatItem key={s.id} {...s} />)}
      </div>
    </section>
  );
}
