import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import SectionHeading from '../SectionHeading/SectionHeading';
import ServiceCard from './ServiceCard';
import { services } from '../../data/services';
import { useStaggerReveal } from '../../hooks/useAnimations';
import './Services.css';

export default function Services({ limit }) {
  const displayed = limit ? services.slice(0, limit) : services;
  const gridRef = useStaggerReveal(65, 0.05);

  return (
    <section className="section section--gray services" id="services">
      <div className="container">
        <SectionHeading
          eyebrow="What We Do"
          title="Our Engineering Services"
          subtitle="Comprehensive electrical and power engineering solutions for India's industrial and infrastructure sectors."
          align="center"
        />
        <div className="services__grid" ref={gridRef}>
          {displayed.map((s) => <ServiceCard key={s.id} {...s} />)}
        </div>
        {limit && (
          <div className="services__cta">
            <Link to="/services" className="btn btn--outline-dark">
              View All Services <ArrowRight size={16} />
            </Link>
          </div>
        )}
      </div>
    </section>
  );
}
