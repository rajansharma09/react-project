import { useEffect } from 'react';
import SectionHeading from '../components/SectionHeading/SectionHeading';
import Industries from '../components/Industries/Industries';
import CTA from '../components/CTA/CTA';
import './PageStyles.css';

export default function IndustriesPage() {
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
          <img src="https://images.unsplash.com/photo-1518709268805-4e9042af9f23?w=1600&q=80" alt="Industrial plant" loading="eager" />
          <div className="page-hero__overlay" />
        </div>
        <div className="container page-hero__content">
          <span className="page-hero__eyebrow">Sectors We Serve</span>
          <h1 className="page-hero__title">Industries We Work With</h1>
          <p className="page-hero__subtitle">Our electrical engineering expertise spans a wide range of India's industrial and infrastructure sectors.</p>
        </div>
      </section>

      <Industries />
      <CTA />
    </main>
  );
}
