import { Link } from 'react-router-dom';
import { ArrowRight, ChevronDown } from 'lucide-react';
import './Hero.css';

export default function Hero() {
  return (
    <section className="hero" aria-label="Hero">
      <div className="hero__bg">
        <img
          src="https://images.unsplash.com/photo-1473341304170-971dccb5ac1e?w=1920&q=85"
          alt="High voltage electrical substation at dusk"
          className="hero__bg-img"
          loading="eager"
        />
        <div className="hero__overlay" />
      </div>

      <div className="container hero__content">
        <div className="hero__text">
          <span className="hero__eyebrow fade-up">Electrical & Power Engineering</span>
          <h1 className="hero__title fade-up fade-up-delay-1">
            Engineering Powering<br />
            <span className="hero__title-accent">India's Industrial Future</span>
          </h1>
          <p className="hero__subtitle fade-up fade-up-delay-2">
            Specialist electrical engineering consultancy delivering power system studies,
            substation design, protection & control, and industrial electrical solutions
            across India.
          </p>
          <div className="hero__actions fade-up fade-up-delay-3">
            <Link to="/services" className="btn btn--primary">
              Explore Our Services <ArrowRight size={16} />
            </Link>
            <Link to="/contact" className="btn btn--outline">
              Contact Our Team
            </Link>
          </div>
        </div>

        <div className="hero__badges fade-up fade-up-delay-3">
          <div className="hero__badge">
            <span className="hero__badge-value">150+</span>
            <span className="hero__badge-label">Projects</span>
          </div>
          <div className="hero__badge-divider" />
          <div className="hero__badge">
            <span className="hero__badge-value">20+</span>
            <span className="hero__badge-label">Years Experience</span>
          </div>
          <div className="hero__badge-divider" />
          <div className="hero__badge">
            <span className="hero__badge-value">12</span>
            <span className="hero__badge-label">States Served</span>
          </div>
        </div>
      </div>

      <a href="#services" className="hero__scroll" aria-label="Scroll down">
        <ChevronDown size={20} />
      </a>
    </section>
  );
}
