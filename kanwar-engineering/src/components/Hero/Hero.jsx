import { Link } from 'react-router-dom';
import { ArrowRight, ChevronDown, Zap, Activity, Shield } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
import './Hero.css';

const metrics = [
  { value: 150, suffix: '+', label: 'Projects delivered' },
  { value: 20,  suffix: '+', label: 'Years experience' },
  { value: 12,  suffix: '',  label: 'States served' },
];

const process = ['Brief', 'Study', 'Design', 'Commission'];

function HeroMetric({ value, suffix, label }) {
  const [count, setCount] = useState(0);
  const ref = useRef(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    let raf;
    const obs = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return;
      obs.disconnect();
      if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) { setCount(value); return; }
      const start = performance.now();
      const dur = 1400;
      const tick = (now) => {
        const p = Math.min((now - start) / dur, 1);
        setCount(Math.round(value * (1 - (1 - p) ** 4)));
        if (p < 1) raf = requestAnimationFrame(tick);
      };
      raf = requestAnimationFrame(tick);
    }, { threshold: 0.5 });
    obs.observe(el);
    return () => { obs.disconnect(); cancelAnimationFrame(raf); };
  }, [value]);
  return (
    <div className="hero__metric" ref={ref}>
      <span className="hero__metric-value">{count}<span className="hero__metric-suffix">{suffix}</span></span>
      <span className="hero__metric-label">{label}</span>
    </div>
  );
}

export default function Hero() {
  const [mousePos, setMousePos] = useState({ x: -9999, y: -9999 });
  const heroRef = useRef(null);

  useEffect(() => {
    const hero = heroRef.current;
    if (!hero) return;
    const onMove = (e) => {
      const rect = hero.getBoundingClientRect();
      setMousePos({ x: e.clientX - rect.left, y: e.clientY - rect.top });
    };
    const onLeave = () => setMousePos({ x: -9999, y: -9999 });
    hero.addEventListener('mousemove', onMove, { passive: true });
    hero.addEventListener('mouseleave', onLeave);
    return () => { hero.removeEventListener('mousemove', onMove); hero.removeEventListener('mouseleave', onLeave); };
  }, []);

  return (
    <section className="hero" aria-label="Power engineering introduction" ref={heroRef}>
      {/* Radial spotlight following mouse */}
      <div
        className="hero__spotlight"
        style={{ '--mx': `${mousePos.x}px`, '--my': `${mousePos.y}px` }}
        aria-hidden="true"
      />

      <div className="container hero__shell">
        {/* Top bar */}
        <div className="hero__topbar">
          <div className="hero__topbar-left">
            <span className="hero__status-dot" />
            <span>Tejas Power Engineering</span>
          </div>
          <div className="hero__topbar-right">
            <span>India · Electrical Systems</span>
            <span className="hero__topbar-sep">|</span>
            <span>Est. 2004</span>
          </div>
        </div>

        {/* Main stage */}
        <div className="hero__stage">
          <div className="hero__text">
            <span className="hero__eyebrow fade-up">
              <Zap size={11} /> Power systems · 01
            </span>
            <h1 className="hero__title fade-up fade-up-delay-1">
              Engineering<br />
              <span className="hero__title-accent">beyond</span><br />
              limits.
            </h1>
            <p className="hero__subtitle fade-up fade-up-delay-2">
              Clear, resilient electrical systems for India&apos;s industrial and infrastructure
              projects — from study through commissioning.
            </p>
            <div className="hero__actions fade-up fade-up-delay-3">
              <Link to="/projects" className="btn btn--primary">
                View projects <ArrowRight size={15} />
              </Link>
              <Link to="/contact" className="btn btn--outline">
                Start a brief
              </Link>
            </div>

            {/* Capability tags */}
            <div className="hero__tags fade-up fade-up-delay-3">
              {['Power Studies', 'Substation Design', 'Protection & Control', 'Renewables'].map((t) => (
                <span key={t} className="hero__tag">{t}</span>
              ))}
            </div>
          </div>

          {/* Visual panel */}
          <div className="hero__visual">
            <div className="hero__visual-frame">
              <div className="hero__visual-corner hero__visual-corner--tl" />
              <div className="hero__visual-corner hero__visual-corner--tr" />
              <div className="hero__visual-corner hero__visual-corner--bl" />
              <div className="hero__visual-corner hero__visual-corner--br" />
              <div className="hero__visual-label">
                <span className="hero__visual-dot" />
                <span>System study / live</span>
              </div>
              <img
                src="https://images.unsplash.com/photo-1473341304170-971dccb5ac1e?w=1200&q=85"
                alt="High voltage electrical substation at dusk"
                loading="eager"
              />
              <div className="hero__visual-overlay" />
              <div className="hero__visual-caption">
                <Activity size={12} />
                <span>Power infrastructure · India</span>
              </div>
              {/* Floating data chips */}
              <div className="hero__chip hero__chip--1">
                <Shield size={11} />
                <span>Protection Active</span>
              </div>
              <div className="hero__chip hero__chip--2">
                <Zap size={11} />
                <span>33kV System</span>
              </div>
            </div>
          </div>
        </div>

        {/* Metrics row */}
        <div className="hero__data">
          {metrics.map((m) => <HeroMetric key={m.label} {...m} />)}
          <div className="hero__data-note">
            Disciplined power engineering<br />for complex environments.
          </div>
        </div>

        {/* Process track */}
        <div className="hero__process">
          <div className="hero__process-head">
            <span>Project cycle</span>
            <span>From clarity to commissioning</span>
          </div>
          <div className="hero__process-track">
            {process.map((step, i) => (
              <div className="hero__process-step" key={step} data-active={i < 2}>
                <span className="hero__process-node">{String(i + 1).padStart(2, '0')}</span>
                <strong>{step}</strong>
              </div>
            ))}
          </div>
        </div>
      </div>

      <a href="#services" className="hero__scroll" aria-label="Scroll to services">
        <span>Scroll to explore</span>
        <ChevronDown size={16} />
      </a>
    </section>
  );
}
