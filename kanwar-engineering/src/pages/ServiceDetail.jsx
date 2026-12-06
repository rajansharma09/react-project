import { useEffect } from 'react';
import { useParams, Link, Navigate } from 'react-router-dom';
import { CheckCircle, ArrowRight, ChevronRight, Zap, Cpu, Building2, Shield, Activity, Sun, BarChart2, AlertTriangle, ClipboardCheck, Network, Factory, FileText } from 'lucide-react';
import { services } from '../data/services';
import CTA from '../components/CTA/CTA';
import SectionHeading from '../components/SectionHeading/SectionHeading';
import ServiceCard from '../components/Services/ServiceCard';
import './PageStyles.css';
import './ServiceDetail.css';

const iconMap = { Zap, Cpu, Building2, Shield, Activity, Sun, BarChart2, AlertTriangle, ClipboardCheck, Network, Factory, FileText };

export default function ServiceDetail() {
  const { slug } = useParams();
  const service = services.find((s) => s.slug === slug);

  useEffect(() => {
    const els = document.querySelectorAll('.reveal');
    const obs = new IntersectionObserver(
      (entries) => entries.forEach((e) => { if (e.isIntersecting) e.target.classList.add('visible'); }),
      { threshold: 0.1 }
    );
    els.forEach((el) => obs.observe(el));
    return () => obs.disconnect();
  }, [slug]);

  if (!service) return <Navigate to="/services" replace />;

  const Icon = iconMap[service.icon] || Zap;
  const related = services.filter((s) => s.id !== service.id).slice(0, 3);

  return (
    <main>
      {/* Hero */}
      <section className="page-hero">
        <div className="page-hero__bg">
          <img src={service.heroImage} alt={service.title} loading="eager" />
          <div className="page-hero__overlay" />
        </div>
        <div className="container page-hero__content">
          <nav className="sd-breadcrumb" aria-label="Breadcrumb">
            <Link to="/services" className="sd-breadcrumb__link">Services</Link>
            <ChevronRight size={14} />
            <span>{service.title}</span>
          </nav>
          <div className="sd-hero-icon"><Icon size={32} /></div>
          <h1 className="page-hero__title">{service.title}</h1>
          <p className="page-hero__subtitle">{service.description}</p>
        </div>
      </section>

      {/* Overview + Scope */}
      <section className="section">
        <div className="container sd-body">
          {/* Main content */}
          <div className="sd-main reveal">
            <h2 className="sd-section-title">Service Overview</h2>
            <p className="sd-overview">{service.overview}</p>

            <h2 className="sd-section-title" style={{ marginTop: '40px' }}>Scope of Work</h2>
            <ul className="sd-scope-list">
              {service.scope.map((item) => {
                const [bold, ...rest] = item.split(' — ');
                return (
                  <li key={item} className="sd-scope-item">
                    <CheckCircle size={18} className="sd-scope-check" />
                    <span>
                      <strong>{bold}</strong>
                      {rest.length > 0 && ` — ${rest.join(' — ')}`}
                    </span>
                  </li>
                );
              })}
            </ul>
          </div>

          {/* Sidebar */}
          <aside className="sd-sidebar reveal">
            {/* Deliverables */}
            <div className="sd-card">
              <h3 className="sd-card__title">Key Deliverables</h3>
              <ul className="sd-card__list">
                {service.deliverables.map((d) => (
                  <li key={d} className="sd-card__item">
                    <ArrowRight size={14} className="sd-card__arrow" />
                    <span>{d}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Standards */}
            <div className="sd-card">
              <h3 className="sd-card__title">Applicable Standards</h3>
              <div className="sd-standards">
                {service.standards.map((s) => (
                  <span key={s} className="sd-standard-tag">{s}</span>
                ))}
              </div>
            </div>

            {/* CTA card */}
            <div className="sd-card sd-card--cta">
              <h3 className="sd-card__title">Discuss Your Project</h3>
              <p>Talk to our engineering team about your specific requirements.</p>
              <Link to="/contact" className="btn btn--primary" style={{ width: '100%', justifyContent: 'center', marginTop: '12px' }}>
                Get In Touch <ArrowRight size={16} />
              </Link>
            </div>
          </aside>
        </div>
      </section>

      {/* Related Services */}
      <section className="section section--gray">
        <div className="container">
          <SectionHeading eyebrow="Explore More" title="Related Services" align="center" />
          <div className="sd-related-grid">
            {related.map((s) => <ServiceCard key={s.id} {...s} />)}
          </div>
        </div>
      </section>

      <CTA />
    </main>
  );
}
