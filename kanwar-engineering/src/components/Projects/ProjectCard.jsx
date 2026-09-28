import { Link } from 'react-router-dom';
import { MapPin, ArrowRight } from 'lucide-react';
import './ProjectCard.css';

export default function ProjectCard({ id, title, location, industry, description, services, image, tag }) {
  return (
    <article className="project-card">
      <div className="project-card__image-wrap">
        <img src={image} alt={title} className="project-card__image" loading="lazy" />
        <span className="project-card__tag">{tag}</span>
      </div>
      <div className="project-card__body">
        <div className="project-card__meta">
          <MapPin size={13} />
          <span>{location}</span>
          <span className="project-card__dot">·</span>
          <span>{industry}</span>
        </div>
        <h3 className="project-card__title">{title}</h3>
        <p className="project-card__desc">{description}</p>
        <div className="project-card__services">
          {services.slice(0, 2).map((s) => (
            <span key={s} className="project-card__service-tag">{s}</span>
          ))}
        </div>
      </div>
    </article>
  );
}
