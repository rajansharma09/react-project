import { useEffect } from 'react';
import SectionHeading from '../components/SectionHeading/SectionHeading';
import ServiceCard from '../components/Services/ServiceCard';
import ServiceFinder from '../components/ServiceFinder/ServiceFinder';
import CTA from '../components/CTA/CTA';
import { services } from '../data/services';

export default function ServicesPage() {
  useEffect(() => {
    const els = document.querySelectorAll('.reveal');
    const obs = new IntersectionObserver(
      (entries) => entries.forEach((e) => { if (e.isIntersecting) e.target.classList.add('visible'); }),
      { threshold: 0.1 }
    );
    els.forEach((el) => obs.observe(el));
    return () => obs.disconnect();
  }, []);

  return (
    <main>
      <section className="page-hero">
        <div className="page-hero__bg">
          <img src="https://images.unsplash.com/photo-1621905251189-08b45d6a269e?w=1600&q=80" alt="Electrical substation" loading="eager" />
          <div className="page-hero__overlay" />
        </div>
        <div className="container page-hero__content">
          <span className="page-hero__eyebrow">What We Do</span>
          <h1 className="page-hero__title">Our Engineering Services</h1>
          <p className="page-hero__subtitle">Comprehensive electrical and power engineering solutions for India's industrial and infrastructure sectors.</p>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <SectionHeading
            eyebrow="Services"
            title="Full Range of Electrical Engineering Capabilities"
            subtitle="From power system studies to full project engineering, our team delivers technically rigorous solutions aligned with Indian and international standards."
            align="center"
          />
          <ServiceFinder />
          <div className="services-page__grid">
            {services.map((s) => <ServiceCard key={s.id} {...s} />)}
          </div>
        </div>
      </section>

      <section className="section section--gray">
        <div className="container standards-section">
          <SectionHeading eyebrow="Standards" title="Engineering to Recognised Standards" align="center" />
          <div className="standards-grid">
            {['IS / BIS Standards', 'IEC Standards', 'CEA Regulations', 'IEEE Guidelines', 'DISCOM Requirements', 'NBC Electrical'].map((s) => (
              <div key={s} className="standard-badge">{s}</div>
            ))}
          </div>
          <p className="standards-note">Designed with applicable Indian and international electrical standards in mind. Specific compliance requirements are assessed on a project-by-project basis.</p>
        </div>
      </section>

      <CTA />
    </main>
  );
}
