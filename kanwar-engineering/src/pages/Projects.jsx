import { useEffect, useMemo, useState } from 'react';
import { Search, SlidersHorizontal, Zap } from 'lucide-react';
import SectionHeading from '../components/SectionHeading/SectionHeading';
import ProjectCard from '../components/Projects/ProjectCard';
import CTA from '../components/CTA/CTA';
import { projects } from '../data/projects';
import { useStartProject } from '../context/StartProjectContext';
import './PageStyles.css';
import './Projects.css';

export default function ProjectsPage() {
  const [activeTag, setActiveTag] = useState('All');
  const [query, setQuery] = useState('');
  const { openModal } = useStartProject();

  const tags = ['All', ...new Set(projects.map(({ tag }) => tag))];

  const filteredProjects = useMemo(() => projects.filter((p) => {
    const matchesTag = activeTag === 'All' || p.tag === activeTag;
    const searchable = `${p.title} ${p.location} ${p.industry} ${p.description} ${p.services.join(' ')}`.toLowerCase();
    return matchesTag && searchable.includes(query.trim().toLowerCase());
  }), [activeTag, query]);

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
      {/* Hero */}
      <section className="page-hero projects-page-hero">
        <div className="page-hero__bg">
          <img src="https://images.unsplash.com/photo-1509391366360-2e959784a276?w=1600&q=80" alt="Solar power plant" loading="eager" />
          <div className="page-hero__overlay" />
          {/* Electric grid overlay */}
          <div className="projects-hero-grid" aria-hidden="true" />
        </div>
        <div className="container page-hero__content">
          <span className="page-hero__eyebrow">Our Work</span>
          <h1 className="page-hero__title">Featured Engineering Projects.</h1>
          <p className="page-hero__subtitle">
            A selection of electrical engineering projects delivered across India's industrial and infrastructure sectors.
          </p>
          <button className="btn btn--primary projects-hero-cta" onClick={openModal}>
            <Zap size={15} /> Start Your Project
          </button>
        </div>
      </section>

      {/* Projects grid */}
      <section className="section projects-page-section">
        <div className="container">
          <SectionHeading
            eyebrow="Project Archive"
            title="Engineering Delivered Across India"
            subtitle="Explore representative work by sector. Open any project to review its scope, location, and specialist services."
            align="center"
          />

          {/* Controls */}
          <div className="project-controls reveal">
            <div className="project-controls__left">
              <span className="project-controls__label"><SlidersHorizontal size={14} /> Filter</span>
              <div className="project-filters" role="group" aria-label="Filter by category">
                {tags.map((tag) => (
                  <button
                    key={tag}
                    type="button"
                    className={`project-filter ${activeTag === tag ? 'project-filter--active' : ''}`}
                    onClick={() => setActiveTag(tag)}
                    aria-pressed={activeTag === tag}
                  >
                    {tag}
                  </button>
                ))}
              </div>
            </div>
            <label className="project-search">
              <Search size={15} />
              <span className="sr-only">Search projects</span>
              <input
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search projects…"
                type="search"
              />
            </label>
          </div>

          <div className="projects-page__meta">
            <span>{filteredProjects.length} {filteredProjects.length === 1 ? 'project' : 'projects'} shown</span>
            <span>Click a card for full details</span>
          </div>

          {filteredProjects.length ? (
            <div className="projects-page__grid">
              {filteredProjects.map((p) => <ProjectCard key={p.id} {...p} />)}
            </div>
          ) : (
            <div className="project-empty">
              <p>No projects match that filter.</p>
              <button type="button" className="btn btn--outline" onClick={() => { setActiveTag('All'); setQuery(''); }}>
                Clear filters
              </button>
            </div>
          )}

          {/* Start project prompt */}
          <div className="projects-start-prompt reveal">
            <div className="projects-start-prompt__inner">
              <div className="projects-start-prompt__icon"><Zap size={22} /></div>
              <div>
                <h3>Have a project in mind?</h3>
                <p>Tell us what you need and our engineering team will get back to you within 1 business day.</p>
              </div>
              <button className="btn btn--primary" onClick={openModal}>
                Start a Project
              </button>
            </div>
          </div>
        </div>
      </section>

      <CTA />
    </main>
  );
}
