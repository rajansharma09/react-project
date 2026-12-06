import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, ArrowRight, ArrowLeft, CheckCircle, Zap, Send } from 'lucide-react';
import './StartProject.css';

const SERVICES = [
  'Power System Studies',
  'Electrical Engineering Design',
  'Substation Engineering',
  'Protection & Control',
  'HT/LT System Design',
  'Renewable Energy Integration',
  'Power Quality Analysis',
  'Earthing & Lightning Protection',
  'Electrical Safety Audits',
  'Utility & DISCOM Coordination',
  'Industrial Electrical Engineering',
  'Project Engineering & Consultancy',
];

const BUDGETS = [
  'Under ₹5 Lakhs',
  '₹5 – ₹20 Lakhs',
  '₹20 – ₹50 Lakhs',
  '₹50 Lakhs – ₹1 Crore',
  'Above ₹1 Crore',
  'To be discussed',
];

const TIMELINES = [
  'Urgent (< 2 weeks)',
  '1 – 3 months',
  '3 – 6 months',
  '6 – 12 months',
  'Flexible / ongoing',
];

const STEPS = ['Project Type', 'Details', 'Contact', 'Review'];

const empty = {
  services: [],
  projectTitle: '',
  description: '',
  location: '',
  budget: '',
  timeline: '',
  name: '',
  company: '',
  email: '',
  phone: '',
};

function StepDots({ current, total }) {
  return (
    <div className="sp-steps">
      {Array.from({ length: total }).map((_, i) => (
        <div key={i} className={`sp-step-dot ${i === current ? 'sp-step-dot--active' : ''} ${i < current ? 'sp-step-dot--done' : ''}`} />
      ))}
    </div>
  );
}

export default function StartProject({ open, onClose }) {
  const [step, setStep] = useState(0);
  const [form, setForm] = useState(empty);
  const [errors, setErrors] = useState({});
  const [submitted, setSubmitted] = useState(false);

  const set = (key, val) => {
    setForm((f) => ({ ...f, [key]: val }));
    setErrors((e) => ({ ...e, [key]: '' }));
  };

  const toggleService = (s) => {
    setForm((f) => ({
      ...f,
      services: f.services.includes(s) ? f.services.filter((x) => x !== s) : [...f.services, s],
    }));
    setErrors((e) => ({ ...e, services: '' }));
  };

  const validateStep = () => {
    const e = {};
    if (step === 0 && form.services.length === 0) e.services = 'Select at least one service.';
    if (step === 1) {
      if (!form.projectTitle.trim()) e.projectTitle = 'Project title is required.';
      if (!form.description.trim()) e.description = 'Brief description is required.';
      if (!form.budget) e.budget = 'Please select a budget range.';
      if (!form.timeline) e.timeline = 'Please select a timeline.';
    }
    if (step === 2) {
      if (!form.name.trim()) e.name = 'Your name is required.';
      if (!form.email.trim() || !/\S+@\S+\.\S+/.test(form.email)) e.email = 'Valid email is required.';
      if (!form.phone.trim()) e.phone = 'Phone number is required.';
    }
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const next = () => { if (validateStep()) setStep((s) => s + 1); };
  const back = () => setStep((s) => s - 1);

  const handleSubmit = () => {
    // TODO: Replace with real API call / email service
    console.log('Project submission:', form);
    setSubmitted(true);
  };

  const handleClose = () => {
    onClose();
    setTimeout(() => { setStep(0); setForm(empty); setErrors({}); setSubmitted(false); }, 400);
  };

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          className="sp-backdrop"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.22 }}
          onClick={handleClose}
          role="dialog"
          aria-modal="true"
          aria-label="Start a project"
        >
          <motion.div
            className="sp-panel"
            initial={{ opacity: 0, y: 40, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.97 }}
            transition={{ duration: 0.3, ease: [0.2, 0.75, 0.25, 1] }}
            onClick={(e) => e.stopPropagation()}
          >
            {/* Header */}
            <div className="sp-header">
              <div className="sp-header-left">
                <span className="sp-header-icon"><Zap size={16} /></span>
                <div>
                  <p className="sp-header-eyebrow">Tejas Power Engineering</p>
                  <h2 className="sp-header-title">Start a Project</h2>
                </div>
              </div>
              <button className="sp-close" onClick={handleClose} aria-label="Close"><X size={18} /></button>
            </div>

            {!submitted ? (
              <>
                {/* Progress */}
                <div className="sp-progress-bar">
                  <div className="sp-progress-fill" style={{ width: `${((step) / (STEPS.length - 1)) * 100}%` }} />
                </div>
                <div className="sp-progress-labels">
                  {STEPS.map((label, i) => (
                    <span key={label} className={`sp-progress-label ${i === step ? 'active' : ''} ${i < step ? 'done' : ''}`}>
                      {i < step ? <CheckCircle size={11} /> : null}{label}
                    </span>
                  ))}
                </div>

                {/* Steps */}
                <div className="sp-body">
                  <AnimatePresence mode="wait">
                    <motion.div
                      key={step}
                      initial={{ opacity: 0, x: 24 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0, x: -24 }}
                      transition={{ duration: 0.22 }}
                    >
                      {/* STEP 0 — Service selection */}
                      {step === 0 && (
                        <div className="sp-step">
                          <p className="sp-step-desc">Which engineering services do you need? Select all that apply.</p>
                          <div className="sp-service-grid">
                            {SERVICES.map((s) => (
                              <button
                                key={s}
                                type="button"
                                className={`sp-service-chip ${form.services.includes(s) ? 'sp-service-chip--active' : ''}`}
                                onClick={() => toggleService(s)}
                              >
                                {form.services.includes(s) && <CheckCircle size={12} />}
                                {s}
                              </button>
                            ))}
                          </div>
                          {errors.services && <p className="sp-error">{errors.services}</p>}
                        </div>
                      )}

                      {/* STEP 1 — Project details */}
                      {step === 1 && (
                        <div className="sp-step">
                          <p className="sp-step-desc">Tell us about your project so we can prepare the right team.</p>
                          <div className="sp-fields">
                            <div className="sp-field">
                              <label>Project Title *</label>
                              <input value={form.projectTitle} onChange={(e) => set('projectTitle', e.target.value)} placeholder="e.g. 33kV Substation for New Plant" />
                              {errors.projectTitle && <span className="sp-error">{errors.projectTitle}</span>}
                            </div>
                            <div className="sp-field">
                              <label>Project Description *</label>
                              <textarea rows={4} value={form.description} onChange={(e) => set('description', e.target.value)} placeholder="Briefly describe the scope, site, and key requirements..." />
                              {errors.description && <span className="sp-error">{errors.description}</span>}
                            </div>
                            <div className="sp-field">
                              <label>Project Location</label>
                              <input value={form.location} onChange={(e) => set('location', e.target.value)} placeholder="City, State" />
                            </div>
                            <div className="sp-row">
                              <div className="sp-field">
                                <label>Estimated Budget *</label>
                                <div className="sp-chip-group">
                                  {BUDGETS.map((b) => (
                                    <button key={b} type="button"
                                      className={`sp-option-chip ${form.budget === b ? 'sp-option-chip--active' : ''}`}
                                      onClick={() => set('budget', b)}>{b}
                                    </button>
                                  ))}
                                </div>
                                {errors.budget && <span className="sp-error">{errors.budget}</span>}
                              </div>
                              <div className="sp-field">
                                <label>Timeline *</label>
                                <div className="sp-chip-group">
                                  {TIMELINES.map((t) => (
                                    <button key={t} type="button"
                                      className={`sp-option-chip ${form.timeline === t ? 'sp-option-chip--active' : ''}`}
                                      onClick={() => set('timeline', t)}>{t}
                                    </button>
                                  ))}
                                </div>
                                {errors.timeline && <span className="sp-error">{errors.timeline}</span>}
                              </div>
                            </div>
                          </div>
                        </div>
                      )}

                      {/* STEP 2 — Contact */}
                      {step === 2 && (
                        <div className="sp-step">
                          <p className="sp-step-desc">Who should we get back to? We'll respond within 1 business day.</p>
                          <div className="sp-fields">
                            <div className="sp-row">
                              <div className="sp-field">
                                <label>Full Name *</label>
                                <input value={form.name} onChange={(e) => set('name', e.target.value)} placeholder="Your full name" />
                                {errors.name && <span className="sp-error">{errors.name}</span>}
                              </div>
                              <div className="sp-field">
                                <label>Company / Organisation</label>
                                <input value={form.company} onChange={(e) => set('company', e.target.value)} placeholder="Company name" />
                              </div>
                            </div>
                            <div className="sp-row">
                              <div className="sp-field">
                                <label>Email Address *</label>
                                <input type="email" value={form.email} onChange={(e) => set('email', e.target.value)} placeholder="your@email.com" />
                                {errors.email && <span className="sp-error">{errors.email}</span>}
                              </div>
                              <div className="sp-field">
                                <label>Phone Number *</label>
                                <input type="tel" value={form.phone} onChange={(e) => set('phone', e.target.value)} placeholder="+91 XXXXX XXXXX" />
                                {errors.phone && <span className="sp-error">{errors.phone}</span>}
                              </div>
                            </div>
                          </div>
                        </div>
                      )}

                      {/* STEP 3 — Review */}
                      {step === 3 && (
                        <div className="sp-step">
                          <p className="sp-step-desc">Review your submission before sending it to our engineering team.</p>
                          <div className="sp-review">
                            <div className="sp-review-block">
                              <span className="sp-review-label">Services Requested</span>
                              <div className="sp-review-chips">
                                {form.services.map((s) => <span key={s} className="sp-review-chip">{s}</span>)}
                              </div>
                            </div>
                            <div className="sp-review-block">
                              <span className="sp-review-label">Project</span>
                              <p className="sp-review-value">{form.projectTitle}</p>
                              <p className="sp-review-sub">{form.description}</p>
                            </div>
                            <div className="sp-review-row">
                              <div className="sp-review-block">
                                <span className="sp-review-label">Location</span>
                                <p className="sp-review-value">{form.location || '—'}</p>
                              </div>
                              <div className="sp-review-block">
                                <span className="sp-review-label">Budget</span>
                                <p className="sp-review-value">{form.budget}</p>
                              </div>
                              <div className="sp-review-block">
                                <span className="sp-review-label">Timeline</span>
                                <p className="sp-review-value">{form.timeline}</p>
                              </div>
                            </div>
                            <div className="sp-review-row">
                              <div className="sp-review-block">
                                <span className="sp-review-label">Contact</span>
                                <p className="sp-review-value">{form.name}{form.company ? ` · ${form.company}` : ''}</p>
                                <p className="sp-review-sub">{form.email} · {form.phone}</p>
                              </div>
                            </div>
                          </div>
                        </div>
                      )}
                    </motion.div>
                  </AnimatePresence>
                </div>

                {/* Footer nav */}
                <div className="sp-footer">
                  {step > 0
                    ? <button className="btn btn--outline sp-btn-back" onClick={back}><ArrowLeft size={15} /> Back</button>
                    : <span />
                  }
                  {step < STEPS.length - 1
                    ? <button className="btn btn--primary" onClick={next}>Continue <ArrowRight size={15} /></button>
                    : <button className="btn btn--primary sp-btn-submit" onClick={handleSubmit}><Send size={15} /> Submit to Admin</button>
                  }
                </div>
              </>
            ) : (
              /* Success state */
              <div className="sp-success">
                <div className="sp-success-icon"><CheckCircle size={48} /></div>
                <h3>Project Brief Submitted!</h3>
                <p>
                  Thank you, <strong>{form.name}</strong>. Your project brief for <strong>"{form.projectTitle}"</strong> has
                  been sent to our engineering team. We'll review it and get back to you at <strong>{form.email}</strong> within
                  1 business day.
                </p>
                <div className="sp-success-ref">
                  <span className="sp-review-label">Reference ID</span>
                  <span className="sp-success-id">TPE-{Date.now().toString(36).toUpperCase()}</span>
                </div>
                <button className="btn btn--primary" onClick={handleClose}>Close</button>
              </div>
            )}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
