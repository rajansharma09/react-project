import { useEffect } from 'react';
import SectionHeading from '../components/SectionHeading/SectionHeading';
import ProjectCard from '../components/Projects/ProjectCard';
import CTA from '../components/CTA/CTA';
import { projects } from '../data/projects';
import './PageStyles.css';

export default function ProjectsPage() {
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
          <img src="https://images.unsplash.com/photo-1509391366360-2e959784a276?w=1600&q=80" alt="Solar power plant" loading="eager" />
          <div className="page-hero__overlay" />
        </div>
        <div className="container page-hero__content">
          <span className="page-hero__eyebrow">Our Work</span>
          <h1 className="page-hero__title">Featured Engineering Projects</h1>
          <p className="page-hero__subtitle">A selection of electrical engineering projects delivered across India's industrial and infrastructure sectors.</p>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <SectionHeading
            eyebrow="Projects"
            title="Engineering Delivered Across India"
            subtitle="These representative projects illustrate the range and depth of our electrical engineering capabilities. Project details are indicative — contact us to discuss your specific requirements."
            align="center"
          />
          <div className="projects-page__grid">
            {projects.map((p) => <ProjectCard key={p.id} {...p} />)}
          </div>
        </div>
      </section>

      <CTA />
    </main>
  );
}
