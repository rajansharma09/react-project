import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import SectionHeading from '../SectionHeading/SectionHeading';
import ProjectCard from './ProjectCard';
import { projects } from '../../data/projects';
import './Projects.css';

export default function Projects({ limit }) {
  const displayed = limit ? projects.slice(0, limit) : projects;

  return (
    <section className="section projects">
      <div className="container">
        <SectionHeading
          eyebrow="Our Work"
          title="Featured Projects"
          subtitle="A selection of engineering projects delivered across India's industrial and infrastructure sectors."
          align="center"
        />
        <div className="projects__grid">
          {displayed.map((p) => (
            <ProjectCard key={p.id} {...p} />
          ))}
        </div>
        {limit && (
          <div className="projects__cta">
            <Link to="/projects" className="btn btn--outline-dark">
              View All Projects <ArrowRight size={16} />
            </Link>
          </div>
        )}
      </div>
    </section>
  );
}
