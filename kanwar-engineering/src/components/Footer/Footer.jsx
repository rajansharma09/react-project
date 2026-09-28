import { Link } from 'react-router-dom';
import { Zap, MapPin, Phone, Mail, ExternalLink } from 'lucide-react';
import { services } from '../../data/services';
import './Footer.css';

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="footer">
      <div className="footer__main">
        <div className="container footer__grid">
          {/* Brand */}
          <div className="footer__brand">
            <Link to="/" className="footer__logo">
              <span className="footer__logo-icon"><Zap size={20} /></span>
              <span className="footer__logo-text">
                <span className="footer__logo-main">KANWAR</span>
                <span className="footer__logo-sub">ENGINEERING</span>
              </span>
            </Link>
            <p className="footer__tagline">
              Specialist electrical and power engineering consultancy serving India's industrial and infrastructure sectors.
            </p>
            <div className="footer__social">
              <a href="#" aria-label="LinkedIn" className="footer__social-link"><ExternalLink size={16} />LinkedIn</a>
              <a href="#" aria-label="Twitter" className="footer__social-link"><ExternalLink size={16} />Twitter</a>
            </div>
          </div>

          {/* Services */}
          <div className="footer__col">
            <h4 className="footer__col-title">Services</h4>
            <ul className="footer__links">
              {services.slice(0, 6).map((s) => (
                <li key={s.id}>
                  <Link to={`/services/${s.slug}`} className="footer__link">{s.title}</Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Company */}
          <div className="footer__col">
            <h4 className="footer__col-title">Company</h4>
            <ul className="footer__links">
              <li><Link to="/about" className="footer__link">About Us</Link></li>
              <li><Link to="/services" className="footer__link">All Services</Link></li>
              <li><Link to="/industries" className="footer__link">Industries</Link></li>
              <li><Link to="/projects" className="footer__link">Projects</Link></li>
              <li><Link to="/contact" className="footer__link">Contact</Link></li>
            </ul>
          </div>

          {/* Contact */}
          <div className="footer__col">
            <h4 className="footer__col-title">Contact</h4>
            <ul className="footer__contact-list">
              <li>
                <MapPin size={15} />
                <span>[Office Address Placeholder]<br />New Delhi, India — 110001</span>
              </li>
              <li>
                <Phone size={15} />
                <a href="tel:+911234567890" className="footer__link">+91 12345 67890</a>
              </li>
              <li>
                <Mail size={15} />
                <a href="mailto:info@kanwarengineering.in" className="footer__link">info@kanwarengineering.in</a>
              </li>
            </ul>
          </div>
        </div>
      </div>

      <div className="footer__bottom">
        <div className="container footer__bottom-inner">
          <p>© {year} Kanwar Engineering Ltd. All rights reserved.</p>
          <p className="footer__disclaimer">
            Designed with applicable Indian and international electrical standards in mind.
          </p>
        </div>
      </div>
    </footer>
  );
}
