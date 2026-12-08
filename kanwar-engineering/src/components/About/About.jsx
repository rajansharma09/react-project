import { Link } from 'react-router-dom';
import { CheckCircle, ArrowRight } from 'lucide-react';
import SectionHeading from '../SectionHeading/SectionHeading';
import { useReveal, useStaggerReveal, useMagnet, useParallax } from '../../hooks/useAnimations';
import './About.css';

const highlights = [
  'Specialist electrical engineering consultancy',
  'Designed with IS, IEC, and CEA standards in mind',
  'Serving clients across 12+ Indian states',
  'Experienced team of licensed electrical engineers',
  'End-to-end project support from concept to commissioning',
];

export default function About({ compact = false }) {
  const imgRef    = useReveal(0.12);
  const parallax  = useParallax(0.1);
  const listRef   = useStaggerReveal(70, 0.1);
  const btnRef    = useMagnet(0.38);

  return (
    <section className="section about">
      <div className="container about__inner">

        {/* Image */}
        <div className="about__image-wrap anim-left" ref={imgRef}>
          <div className="about__img-parallax" ref={parallax}>
            <img
              src="https://images.unsplash.com/photo-1581092160607-ee22621dd758?w=800&q=85"
              alt="Electrical engineers reviewing power system design"
              className="about__image"
              loading="lazy"
            />
          </div>
          <div className="about__image-badge">
            <span className="about__badge-num">20+</span>
            <span className="about__badge-text">Years of<br />Engineering Excellence</span>
          </div>
        </div>

        {/* Content */}
        <div className="about__content">
          <SectionHeading
            eyebrow="About Us"
            title="India's Trusted Electrical Engineering Partner"
            subtitle="We are a specialist electrical and power engineering consultancy committed to delivering technically rigorous, standards-compliant engineering solutions for India's growing industrial and infrastructure sectors."
          />

          <ul className="about__list" ref={listRef}>
            {highlights.map((item) => (
              <li key={item} className="about__list-item" data-stagger>
                <CheckCircle size={17} className="about__check" />
                <span>{item}</span>
              </li>
            ))}
          </ul>

          {!compact && (
            <div className="about__actions">
              <span ref={btnRef} className="magnet-wrap">
                <Link to="/about" className="btn btn--primary">
                  Learn More About Us <ArrowRight size={16} />
                </Link>
              </span>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
