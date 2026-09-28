import { useEffect } from 'react';
import { CheckCircle, Award, Users, Target } from 'lucide-react';
import SectionHeading from '../components/SectionHeading/SectionHeading';
import Stats from '../components/Stats/Stats';
import CTA from '../components/CTA/CTA';
import './PageStyles.css';

const values = [
  { icon: Target, title: "Technical Rigour", desc: "Every deliverable is engineered to the highest technical standards, with thorough analysis and documentation." },
  { icon: CheckCircle, title: "Standards Compliance", desc: "Our work is designed with applicable IS, IEC, and CEA standards in mind, ensuring regulatory alignment." },
  { icon: Users, title: "Client Partnership", desc: "We work closely with clients from concept through commissioning, providing clear communication at every stage." },
  { icon: Award, title: "Engineering Excellence", desc: "Our team brings deep domain expertise across power systems, protection, and industrial electrical engineering." },
];

export default function About() {
  useEffect(() => {
    const els = document.querySelectorAll('.reveal');
    const obs = new IntersectionObserver(
      (entries) => entries.forEach((e) => { if (e.isIntersecting) e.target.classList.add('visible'); }),
      { threshold: 0.12 }
    );
    els.forEach((el) => obs.observe(el));
    return () => obs.disconnect();
  }, []);

  return (
    <main>
      {/* Page Hero */}
      <section className="page-hero">
        <div className="page-hero__bg">
          <img src="https://images.unsplash.com/photo-1581092160607-ee22621dd758?w=1600&q=80" alt="Engineering team" loading="eager" />
          <div className="page-hero__overlay" />
        </div>
        <div className="container page-hero__content">
          <span className="page-hero__eyebrow">About Us</span>
          <h1 className="page-hero__title">India's Trusted Electrical Engineering Partner</h1>
          <p className="page-hero__subtitle">Specialist consultancy delivering power engineering solutions across India's industrial and infrastructure sectors.</p>
        </div>
      </section>

      {/* Story */}
      <section className="section">
        <div className="container about-page__inner">
          <div className="about-page__image reveal">
            <img src="https://images.unsplash.com/photo-1504328345606-18bbc8c9d7d1?w=700&q=80" alt="Power substation" loading="lazy" />
          </div>
          <div className="about-page__text reveal">
            <SectionHeading eyebrow="Our Story" title="Engineering Expertise Built Over Decades" />
            <p>Kanwar Engineering is a specialist electrical and power engineering consultancy with over two decades of experience serving India's industrial, infrastructure, and energy sectors.</p>
            <br />
            <p>Founded by experienced electrical engineers, the firm has grown to serve clients across 12+ Indian states, delivering technically rigorous engineering solutions for complex power systems, substations, industrial plants, and renewable energy projects.</p>
            <br />
            <p>Our team brings deep expertise in power system studies, protection and control, HT/LT design, and utility coordination — providing clients with reliable, standards-aligned engineering from concept through commissioning.</p>
          </div>
        </div>
      </section>

      <Stats />

      {/* Values */}
      <section className="section section--gray">
        <div className="container">
          <SectionHeading eyebrow="Our Approach" title="What Drives Our Engineering" align="center" />
          <div className="values-grid">
            {values.map(({ icon: Icon, title, desc }) => (
              <div key={title} className="value-card reveal">
                <div className="value-card__icon"><Icon size={28} /></div>
                <h3 className="value-card__title">{title}</h3>
                <p className="value-card__desc">{desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <CTA />
    </main>
  );
}
