import { useEffect, useRef, useState } from 'react';
import { CheckCircle, Award, Users, Target, X, ArrowRight } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import SectionHeading from '../components/SectionHeading/SectionHeading';
import Stats from '../components/Stats/Stats';
import CTA from '../components/CTA/CTA';
import './About.css';

const values = [
  {
    icon: Target,
    title: "Technical Rigour",
    desc: "Every deliverable is engineered to the highest technical standards, with thorough analysis and documentation.",
    detail: {
      heading: "What Technical Rigour Means to Us",
      body: [
        "At Tejas Power Engineering, technical rigour is not a buzzword — it is the foundation of every study, drawing, and report we produce. Our engineers follow structured design processes, peer-review all critical deliverables, and apply recognised calculation methodologies before any document leaves our office.",
        "We use industry-standard software tools for power system analysis, protection coordination, earthing design, and cable sizing. Every assumption is documented, every result is verified, and every deliverable is traceable back to its source data.",
        "This approach means our clients receive engineering they can rely on — whether it is a load flow study for a new substation, a protection settings schedule for a critical feeder, or a full electrical design package for a greenfield industrial plant.",
      ],
      points: [
        "Structured design and calculation methodology",
        "Peer review of all critical deliverables",
        "Industry-standard software tools",
        "Full documentation and traceability",
        "Verification against applicable IS / IEC / IEEE standards",
      ],
    },
  },
  {
    icon: CheckCircle,
    title: "Standards Compliance",
    desc: "Our work is designed with applicable IS, IEC, and CEA standards in mind, ensuring regulatory alignment.",
    detail: {
      heading: "Engineering to Recognised Standards",
      body: [
        "India's electrical engineering landscape is governed by a layered framework of standards — from Bureau of Indian Standards (BIS/IS) codes and IEC international standards to CEA Technical Standards and state DISCOM requirements. Navigating this framework correctly is essential for project approvals, safety, and long-term reliability.",
        "Our team stays current with applicable standards and integrates compliance considerations from the earliest stages of design. We do not treat standards as a checklist — we understand the engineering intent behind each requirement and apply it appropriately to the specific project context.",
        "Where Indian and international standards differ or overlap, we identify the governing requirement and document our approach clearly, giving clients and their approving authorities full confidence in the engineering basis.",
      ],
      points: [
        "IS / BIS standards for electrical installations",
        "IEC standards for equipment and systems",
        "CEA Technical Standards and Regulations",
        "State DISCOM and utility technical requirements",
        "NBC 2016 electrical provisions",
        "IEEE guidelines where applicable",
      ],
    },
  },
  {
    icon: Users,
    title: "Client Partnership",
    desc: "We work closely with clients from concept through commissioning, providing clear communication at every stage.",
    detail: {
      heading: "A Collaborative Engineering Relationship",
      body: [
        "We believe the best engineering outcomes come from genuine collaboration between the consultant and the client. From the first brief through to commissioning sign-off, we keep our clients informed, involved, and in control of their projects.",
        "Our project communication is clear and jargon-free. We explain technical decisions in terms that make sense to project managers, procurement teams, and site engineers — not just fellow electrical engineers. When issues arise, we raise them early and present practical options rather than problems.",
        "Many of our clients return to us for successive projects because they value the continuity of working with a team that already understands their facilities, standards, and preferences. We take that trust seriously.",
      ],
      points: [
        "Regular project updates and milestone reporting",
        "Clear, jargon-free technical communication",
        "Early identification and escalation of issues",
        "Responsive to client queries and design changes",
        "Long-term relationships built on trust and delivery",
      ],
    },
  },
  {
    icon: Award,
    title: "Engineering Excellence",
    desc: "Our team brings deep domain expertise across power systems, protection, and industrial electrical engineering.",
    detail: {
      heading: "Deep Domain Expertise",
      body: [
        "Tejas Power Engineering was built around specialist electrical engineering expertise — not general consultancy. Our core team has hands-on experience across power system studies, substation engineering, protection and control, industrial electrical design, and renewable energy integration.",
        "This depth of expertise means we can take on technically complex projects that generalist firms find challenging — arc flash studies for live industrial facilities, protection coordination for multi-source networks, earthing design for high-fault-level substations, and grid interconnection studies for large renewable energy plants.",
        "We invest in continuous professional development and stay current with evolving standards, software tools, and industry practices. Our goal is to be the most technically capable electrical engineering consultancy our clients work with.",
      ],
      points: [
        "Specialist power systems and protection expertise",
        "Experience across HT, EHV, and LT systems",
        "Industrial, infrastructure, and renewable energy sectors",
        "Continuous professional development",
        "Complex, technically demanding project capability",
      ],
    },
  },
];

function ValueModal({ value, onClose }) {
  const { icon: Icon, detail } = value;
  const panelRef = useRef(null);
  const closeButtonRef = useRef(null);

  useEffect(() => {
    const panel = panelRef.current;
    if (!panel) return undefined;

    const onKeyDown = (event) => {
      if (event.key === 'Escape') {
        event.stopPropagation();
        onClose();
        return;
      }

      if (event.key !== 'Tab') return;
      const focusable = panel.querySelectorAll(
        'button:not([disabled]), a[href], input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])'
      );
      if (!focusable.length) {
        event.preventDefault();
        panel.focus();
        return;
      }

      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    };

    closeButtonRef.current?.focus();
    document.addEventListener('keydown', onKeyDown);
    return () => document.removeEventListener('keydown', onKeyDown);
  }, [onClose]);

  return (
    <motion.div
      className="value-modal-backdrop"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.2 }}
      onClick={onClose}
    >
      <motion.div
        ref={panelRef}
        className="value-modal-panel"
        initial={{ opacity: 0, y: 36, scale: 0.96 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        exit={{ opacity: 0, y: 20, scale: 0.97 }}
        transition={{ duration: 0.28, ease: [0.2, 0.75, 0.25, 1] }}
        onClick={(e) => e.stopPropagation()}
        role="dialog"
        aria-modal="true"
        aria-labelledby="value-modal-title"
        tabIndex={-1}
      >
        <button ref={closeButtonRef} className="value-modal-close" onClick={onClose} aria-label="Close"><X size={18} /></button>

        <div className="value-modal-header">
          <div className="value-modal-icon"><Icon size={26} /></div>
          <div>
            <p className="value-modal-eyebrow">Our Approach</p>
            <h2 id="value-modal-title" className="value-modal-title">{detail.heading}</h2>
          </div>
        </div>

        <div className="value-modal-body">
          <div className="value-modal-text">
            {detail.body.map((para, i) => <p key={i}>{para}</p>)}
          </div>

          <div className="value-modal-points">
            <p className="value-modal-points-label">Key Principles</p>
            <ul>
              {detail.points.map((pt) => (
                <li key={pt}>
                  <ArrowRight size={13} />
                  <span>{pt}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
}

export default function About() {
  const [activeValue, setActiveValue] = useState(null);
  const previousFocusRef = useRef(null);

  useEffect(() => {
    const els = document.querySelectorAll('.reveal');
    const obs = new IntersectionObserver(
      (entries) => entries.forEach((e) => { if (e.isIntersecting) e.target.classList.add('visible'); }),
      { threshold: 0.12 }
    );
    els.forEach((el) => obs.observe(el));
    return () => obs.disconnect();
  }, []);

  // Lock scroll when modal open
  useEffect(() => {
    if (!activeValue) {
      document.body.style.overflow = '';
      previousFocusRef.current?.focus();
      return undefined;
    }

    document.body.style.overflow = 'hidden';
    return () => { document.body.style.overflow = ''; };
  }, [activeValue]);

  const openValue = (value) => {
    previousFocusRef.current = document.activeElement;
    setActiveValue(value);
  };

  return (
    <main>
      {/* Page Hero */}
      <section className="page-hero">
        <div className="page-hero__bg">
          <img src="https://images.unsplash.com/photo-1581092160607-ee22621dd758?w=1600&q=80" alt="Engineering team" loading="eager" />
          <div className="page-hero__overlay" />
        </div>
        <div className="container page-hero__content">
          <span className="page-hero__eyebrow">About Us</span>
          <h1 className="page-hero__title">India's Trusted Electrical Engineering Partner</h1>
          <p className="page-hero__subtitle">Specialist consultancy delivering power engineering solutions across India's industrial and infrastructure sectors.</p>
        </div>
      </section>

      {/* Story */}
      <section className="section">
        <div className="container about-page__inner">
          <div className="about-page__image reveal">
            <img src="https://images.unsplash.com/photo-1504328345606-18bbc8c9d7d1?w=700&q=80" alt="Power substation" loading="lazy" />
          </div>
          <div className="about-page__text reveal">
            <SectionHeading eyebrow="Our Story" title="Engineering Expertise Built Over Decades" />
            <p>Tejas Power Engineering is a specialist electrical and power engineering consultancy with over two decades of experience serving India's industrial, infrastructure, and energy sectors.</p>
            <br />
            <p>Founded by experienced electrical engineers, the firm has grown to serve clients across 12+ Indian states, delivering technically rigorous engineering solutions for complex power systems, substations, industrial plants, and renewable energy projects.</p>
            <br />
            <p>Our team brings deep expertise in power system studies, protection and control, HT/LT design, and utility coordination — providing clients with reliable, standards-aligned engineering from concept through commissioning.</p>
          </div>
        </div>
      </section>

      <Stats />

      {/* Values */}
      <section className="section section--gray">
        <div className="container">
          <SectionHeading eyebrow="Our Approach" title="What Drives Our Engineering" align="center"
            subtitle="Click any card to learn more about how we work." />
          <div className="values-grid">
            {values.map((v) => {
              const Icon = v.icon;
              return (
                <button
                  key={v.title}
                  className="value-card value-card--clickable reveal"
                  onClick={() => openValue(v)}
                  aria-label={`Learn more about ${v.title}`}
                >
                  <div className="value-card__icon"><Icon size={26} /></div>
                  <h3 className="value-card__title">{v.title}</h3>
                  <p className="value-card__desc">{v.desc}</p>
                  <span className="value-card__cta">Read more <ArrowRight size={12} /></span>
                </button>
              );
            })}
          </div>
        </div>
      </section>

      <CTA />

      {/* Modal */}
      <AnimatePresence>
        {activeValue && <ValueModal value={activeValue} onClose={() => setActiveValue(null)} />}
      </AnimatePresence>
    </main>
  );
}
