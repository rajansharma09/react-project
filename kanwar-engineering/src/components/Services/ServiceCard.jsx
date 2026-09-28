import { Link } from 'react-router-dom';
import { ArrowRight, Zap, Cpu, Building2, Shield, Activity, Sun, BarChart2, AlertTriangle, ClipboardCheck, Network, Factory, FileText } from 'lucide-react';
import './ServiceCard.css';

const iconMap = { Zap, Cpu, Building2, Shield, Activity, Sun, BarChart2, AlertTriangle, ClipboardCheck, Network, Factory, FileText };

export default function ServiceCard({ icon, title, description, slug }) {
  const Icon = iconMap[icon] || Zap;
  return (
    <article className="service-card">
      <div className="service-card__icon">
        <Icon size={26} />
      </div>
      <h3 className="service-card__title">{title}</h3>
      <p className="service-card__desc">{description}</p>
      <Link to={`/services/${slug}`} className="service-card__link">
        Learn More <ArrowRight size={14} />
      </Link>
    </article>
  );
}
