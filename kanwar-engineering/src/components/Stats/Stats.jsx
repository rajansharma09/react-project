import { useStaggerReveal } from '../../hooks/useAnimations';
import { stats } from '../../data/navigation';
import './Stats.css';

function StatItem({ value, label }) {
  return (
    <div className="stat-item" data-stagger>
      <span className="stat-item__value">{value}</span>
      <span className="stat-item__label">{label}</span>
    </div>
  );
}

export default function Stats() {
  const gridRef = useStaggerReveal(90, 0.1);
  return (
    <section className="stats section--dark">
      <div className="container stats__grid" ref={gridRef}>
        {stats.map((s) => <StatItem key={s.id} {...s} />)}
      </div>
    </section>
  );
}
