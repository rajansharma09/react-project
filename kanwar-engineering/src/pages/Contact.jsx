import { MapPin, Phone, Mail, Clock } from 'lucide-react';
import SectionHeading from '../components/SectionHeading/SectionHeading';
import ContactForm from '../components/Contact/ContactForm';
import './PageStyles.css';
import './Contact.css';

const contactInfo = [
  { icon: MapPin, label: "Office Address", value: "[Office Address Placeholder]\nNew Delhi, India — 110001" },
  { icon: Phone, label: "Phone", value: "+91 9039481286"
    
    , href: "tel:+919039481286"},
  { icon: Mail, label: "Email", value: "rajan231155cst@sdbc.ac.in", href: "mailto:rajan231155cst@sdbc.ac.in" },
  { icon: Clock, label: "Business Hours", value: "Monday – Friday: 9:00 AM – 6:00 PM IST" },
];

export default function Contact() {
  return (
    <main>
      <section className="page-hero">
        <div className="page-hero__bg">
          <img src="https://images.unsplash.com/photo-1497435334941-8c899ee9e8e9?w=1600&q=80" alt="Power lines" loading="eager" />
          <div className="page-hero__overlay" />
        </div>
        <div className="container page-hero__content">
          <span className="page-hero__eyebrow">Get In Touch</span>
          <h1 className="page-hero__title">Contact Our Engineering Team</h1>
          <p className="page-hero__subtitle">Discuss your project requirements with our specialist electrical engineering team.</p>
        </div>
      </section>

      <section className="section">
        <div className="container contact-page__inner">
          <div className="contact-page__info">
            <SectionHeading eyebrow="Contact" title="Let's Discuss Your Project" subtitle="Fill in the form and our team will get back to you within 1–2 business days." />
            <div className="contact-info-list">
              {contactInfo.map(({ icon: Icon, label, value, href }) => (
                <div key={label} className="contact-info-item">
                  <div className="contact-info-item__icon"><Icon size={20} /></div>
                  <div>
                    <span className="contact-info-item__label">{label}</span>
                    {href
                      ? <a href={href} className="contact-info-item__value contact-info-item__link">{value}</a>
                      : <span className="contact-info-item__value" style={{ whiteSpace: 'pre-line' }}>{value}</span>
                    }
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="contact-page__form">
            <ContactForm />
          </div>
        </div>
      </section>
    </main>
  );
}
