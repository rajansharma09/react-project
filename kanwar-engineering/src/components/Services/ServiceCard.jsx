import { Link } from 'react-router-dom';
import { ArrowRight, Zap, Cpu, Building2, Shield, Activity, Sun, BarChart2, AlertTriangle, ClipboardCheck, Network, Factory, FileText } from 'lucide-react';
import { useTilt } from '../../hooks/useAnimations';
import './ServiceCard.css';

const iconMap = { Zap, Cpu, Building2, Shield, Activity, Sun, BarChart2, AlertTriangle, ClipboardCheck, Network, Factory, FileText };

export default function ServiceCard({ icon, title, description, slug }) {
  const Icon = iconMap[icon] || Zap;
  const tiltRef = useTilt(6);

  return (
    <article className="service-card tilt-card" ref={tiltRef} data-stagger>
      <div className="service-card__glow" aria-hidden="true" />
      <div className="service-card__top">
        <div className="service-card__icon">
          <Icon size={22} strokeWidth={1.8} />
        </div>
        <div className="service-card__corner-tl" />
        <div className="service-card__corner-br" />
      </div>
      <h3 className="service-card__title">{title}</h3>
      <p className="service-card__desc">{description}</p>
      <Link to={`/services/${slug}`} className="service-card__link">
        Learn More <ArrowRight size={13} />
      </Link>
    </article>
  );
}
