import { Link } from 'react-router-dom';
import { ArrowRight, Phone } from 'lucide-react';
import './CTA.css';

export default function CTA() {
  return (
    <section className="cta-section">
      <div className="cta-section__bg">
        <img
          src="https://images.unsplash.com/photo-1497435334941-8c899ee9e8e9?w=1600&q=80"
          alt="Power transmission lines at sunset"
          loading="lazy"
        />
        <div className="cta-section__overlay" />
      </div>
      <div className="container cta-section__content">
        <div className="cta-section__eyebrow">Let&apos;s Build Together</div>
        <h2 className="cta-section__title">Ready to Start Your Engineering Project?</h2>
        <p className="cta-section__subtitle">
          Talk to our team about your power system or electrical engineering requirements.
          We work with clients across India from concept through to commissioning.
        </p>
        <div className="cta-section__actions">
          <Link to="/contact" className="btn btn--primary">
            Get In Touch <ArrowRight size={16} />
          </Link>
          <a href="tel:+919039481286" className="btn btn--outline">
            <Phone size={16} /> Call Us
          </a>
        </div>
      </div>
    </section>
  );
}
