import { Link } from 'react-router-dom';
import { CheckCircle, ArrowRight } from 'lucide-react';
import SectionHeading from '../SectionHeading/SectionHeading';
import './About.css';

const highlights = [
  "Specialist electrical engineering consultancy",
  "Designed with IS, IEC, and CEA standards in mind",
  "Serving clients across 12+ Indian states",
  "Experienced team of licensed electrical engineers",
  "End-to-end project support from concept to commissioning",
];

export default function About({ compact = false }) {
  return (
    <section className="section about">
      <div className="container about__inner">
        <div className="about__image-wrap reveal">
          <img
            src="https://images.unsplash.com/photo-1581092160607-ee22621dd758?w=700&q=80"
            alt="Electrical engineers reviewing power system design"
            className="about__image"
            loading="lazy"
          />
          <div className="about__image-badge">
            <span className="about__badge-num">20+</span>
            <span className="about__badge-text">Years of<br />Engineering Excellence</span>
          </div>
        </div>

        <div className="about__content reveal">
          <SectionHeading
            eyebrow="About Us"
            title="India's Trusted Electrical Engineering Partner"
            subtitle="We are a specialist electrical and power engineering consultancy committed to delivering technically rigorous, standards-compliant engineering solutions for India's growing industrial and infrastructure sectors."
          />

          <ul className="about__list">
            {highlights.map((item) => (
              <li key={item} className="about__list-item">
                <CheckCircle size={18} className="about__check" />
                <span>{item}</span>
              </li>
            ))}
          </ul>

          {!compact && (
            <div className="about__actions">
              <Link to="/about" className="btn btn--primary">
                Learn More About Us <ArrowRight size={16} />
              </Link>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
