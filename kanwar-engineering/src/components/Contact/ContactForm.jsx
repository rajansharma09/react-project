import { useState } from 'react';
import { Send, CheckCircle } from 'lucide-react';
import './ContactForm.css';

const serviceOptions = [
  "Power System Studies",
  "Electrical Engineering Design",
  "Substation Engineering",
  "Protection & Control",
  "HT/LT System Design",
  "Renewable Energy Integration",
  "Power Quality Analysis",
  "Earthing & Lightning Protection",
  "Electrical Safety Audits",
  "Utility & DISCOM Coordination",
  "Industrial Electrical Engineering",
  "Project Engineering & Consultancy",
  "Other",
];

const initialForm = { name: '', company: '', email: '', phone: '', location: '', service: '', message: '' };
const WEB3FORMS_KEY = '630f3fd5-2c6d-4842-b72d-2b940a15c70f'; 
const contactEmail = 'rajan231155cst@sdbc.ac.in';

export default function ContactForm() {
  const [form, setForm] = useState(initialForm);
  const [errors, setErrors] = useState({});
  const [submitted, setSubmitted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState('');

  const validate = () => {
    const e = {};
    if (!form.name.trim()) e.name = 'Name is required';
    if (!form.email.trim() || !/\S+@\S+\.\S+/.test(form.email)) e.email = 'Valid email is required';
    if (!form.phone.trim() || !/^[0-9+\-\s]{8,15}$/.test(form.phone)) e.phone = 'Valid phone number is required';
    if (!form.service) e.service = 'Please select a service';
    if (!form.message.trim()) e.message = 'Message is required';
    return e;
  };

  const handleChange = (e) => {
    setForm((f) => ({ ...f, [e.target.name]: e.target.value }));
    if (errors[e.target.name]) setErrors((er) => ({ ...er, [e.target.name]: '' }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const e2 = validate();
    if (Object.keys(e2).length) { setErrors(e2); return; }

    setIsSubmitting(true);
    setSubmitError('');
    try {
      const response = await fetch(`https://formsubmit.co/ajax/${contactEmail}`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({
          ...form,
          _subject: `New enquiry from ${form.name}`,
          _replyto: form.email,
        }),
      });
      const result = await response.json();
      if (!response.ok || result.success === 'false') {
        throw new Error('The message could not be sent. Please try again.');
      }
      setSubmitted(true);
    } catch {
      setSubmitError('We could not send your message. Please try again or email rajan231155cst@sdbc.ac.in.');
    } finally {
      setIsSubmitting(false);
    }
  };

  if (submitted) {
    return (
      <div className="contact-form__success">
        <CheckCircle size={48} className="contact-form__success-icon" />
        <h3>Thank You for Your Enquiry</h3>
        <p>We have received your message and will get back to you within 1–2 business days.</p>
        <button className="btn btn--primary" onClick={() => { setSubmitted(false); setForm(initialForm); }}>
          Send Another Enquiry
        </button>
      </div>
    );
  }

  return (
    <form className="contact-form" onSubmit={handleSubmit} noValidate>
      <p className="contact-form__intro">Tell us a little about the brief and we&apos;ll route your enquiry to the right engineering specialist.</p>
      <div className="contact-form__row">
        <div className="contact-form__field">
          <label htmlFor="name">Full Name *</label>
          <input id="name" name="name" type="text" value={form.name} onChange={handleChange} placeholder="Your full name" aria-invalid={Boolean(errors.name)} aria-describedby={errors.name ? 'name-error' : undefined} />
          {errors.name && <span id="name-error" className="contact-form__error">{errors.name}</span>}
        </div>
        <div className="contact-form__field">
          <label htmlFor="company">Company / Organisation</label>
          <input id="company" name="company" type="text" value={form.company} onChange={handleChange} placeholder="Company name" />
        </div>
      </div>
      <div className="contact-form__row">
        <div className="contact-form__field">
          <label htmlFor="email">Email Address *</label>
          <input id="email" name="email" type="email" value={form.email} onChange={handleChange} placeholder="your@email.com" aria-invalid={Boolean(errors.email)} aria-describedby={errors.email ? 'email-error' : undefined} />
          {errors.email && <span id="email-error" className="contact-form__error">{errors.email}</span>}
        </div>
        <div className="contact-form__field">
          <label htmlFor="phone">Phone Number *</label>
          <input id="phone" name="phone" type="tel" value={form.phone} onChange={handleChange} placeholder="+91 XXXXX XXXXX" aria-invalid={Boolean(errors.phone)} aria-describedby={errors.phone ? 'phone-error' : undefined} />
          {errors.phone && <span id="phone-error" className="contact-form__error">{errors.phone}</span>}
        </div>
      </div>
      <div className="contact-form__row">
        <div className="contact-form__field">
          <label htmlFor="location">Location / City</label>
          <input id="location" name="location" type="text" value={form.location} onChange={handleChange} placeholder="City, State" />
        </div>
        <div className="contact-form__field">
          <label htmlFor="service">Service Required *</label>
          <select id="service" name="service" value={form.service} onChange={handleChange} aria-invalid={Boolean(errors.service)} aria-describedby={errors.service ? 'service-error' : undefined}>
            <option value="">Select a service</option>
            {serviceOptions.map((s) => <option key={s} value={s}>{s}</option>)}
          </select>
          {errors.service && <span id="service-error" className="contact-form__error">{errors.service}</span>}
        </div>
      </div>
      <div className="contact-form__field">
        <label htmlFor="message">Project Details / Message *</label>
        <textarea id="message" name="message" rows={5} value={form.message} onChange={handleChange} placeholder="Briefly describe your project or enquiry..." aria-invalid={Boolean(errors.message)} aria-describedby={errors.message ? 'message-error' : undefined} />
        {errors.message && <span id="message-error" className="contact-form__error">{errors.message}</span>}
      </div>
      {submitError && <p className="contact-form__error" role="alert">{submitError}</p>}
      <button type="submit" className="btn btn--primary contact-form__submit" disabled={isSubmitting} aria-busy={isSubmitting}>
        {isSubmitting ? 'Sending...' : 'Send Enquiry'} <Send size={16} />
      </button>
    </form>
  );
}
