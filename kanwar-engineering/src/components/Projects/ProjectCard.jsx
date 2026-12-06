import { useState } from 'react';
import { MapPin, X, ArrowRight } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import './ProjectCard.css';

export default function ProjectCard({ title, location, industry, description, services, image, tag }) {
  const [open, setOpen] = useState(false);

  return (
    <>
      <article className="project-card" onClick={() => setOpen(true)} role="button" tabIndex={0}
        onKeyDown={(e) => e.key === 'Enter' && setOpen(true)}>
        <div className="project-card__image-wrap">
          <img src={image} alt={title} className="project-card__image" loading="lazy" />
          <div className="project-card__image-overlay" />
          <span className="project-card__tag">{tag}</span>
          <div className="project-card__corner project-card__corner--tl" />
          <div className="project-card__corner project-card__corner--br" />
        </div>
        <div className="project-card__body">
          <div className="project-card__meta">
            <MapPin size={12} />
            <span>{location}</span>
            <span className="project-card__sep">·</span>
            <span>{industry}</span>
          </div>
          <h3 className="project-card__title">{title}</h3>
          <p className="project-card__desc">{description}</p>
          <div className="project-card__services">
            {services.slice(0, 2).map((s) => (
              <span key={s} className="project-card__service-tag">{s}</span>
            ))}
          </div>
          <span className="project-card__cta">
            View details <ArrowRight size={12} />
          </span>
        </div>
        <div className="project-card__glow" aria-hidden="true" />
      </article>

      {/* Modal */}
      <AnimatePresence>
        {open && (
          <motion.div
            className="project-modal"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={() => setOpen(false)}
            role="dialog"
            aria-modal="true"
            aria-label={title}
          >
            <motion.div
              className="project-modal__panel"
              initial={{ opacity: 0, y: 32, scale: 0.97 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 16, scale: 0.98 }}
              transition={{ duration: 0.28, ease: [0.2, 0.75, 0.25, 1] }}
              onClick={(e) => e.stopPropagation()}
            >
              <button className="project-modal__close" onClick={() => setOpen(false)} aria-label="Close">
                <X size={18} />
              </button>
              <div className="project-modal__image-wrap">
                <img src={image} alt={title} loading="lazy" />
                <div className="project-modal__image-overlay" />
                <span className="project-modal__tag">{tag}</span>
              </div>
              <div className="project-modal__content">
                <div className="project-modal__meta">
                  <MapPin size={13} /><span>{location}</span>
                  <span className="project-card__sep">·</span><span>{industry}</span>
                </div>
                <h2 className="project-modal__title">{title}</h2>
                <p className="project-modal__desc">{description}</p>
                <div className="project-modal__services-label">Services provided</div>
                <ul className="project-modal__services">
                  {services.map((s) => <li key={s}>{s}</li>)}
                </ul>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
