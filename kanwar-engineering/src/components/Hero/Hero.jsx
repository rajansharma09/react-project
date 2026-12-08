import { Link } from 'react-router-dom';
import { ArrowRight, ChevronDown, Zap, Activity, Shield, Cpu, TrendingUp } from 'lucide-react';
import { lazy, Suspense, useEffect, useRef, useState } from 'react';
import { useMagnet, useParallax } from '../../hooks/useAnimations';
import './Hero.css';

const HeroPowerScene = lazy(() => import('./HeroPowerScene'));

const metrics = [
  { value: 150, suffix: '+', label: 'Projects Delivered' },
  { value: 20,  suffix: '+', label: 'Years Experience' },
  { value: 12,  suffix: '',  label: 'States Served' },
];

const tags = ['Power Studies', 'Substation Design', 'Protection & Control', 'Renewables', 'HT/LT Systems'];

function HeroMetric({ value, suffix, label }) {
  return (
    <div className="hero__metric">
      <span className="hero__metric-value">{value}<span className="hero__metric-suffix">{suffix}</span></span>
      <span className="hero__metric-label">{label}</span>
    </div>
  );
}

export default function Hero() {
  const [ready, setReady] = useState(false);
  const heroRef = useRef(null);
  const spotlightRef = useRef(null);
  const visualRef = useRef(null);
  const imgRef = useParallax(0.12);
  const btn1Ref = useMagnet(0.4);
  const btn2Ref = useMagnet(0.4);

  // Trigger entrance after first paint
  useEffect(() => {
    const t = setTimeout(() => setReady(true), 80);
    return () => clearTimeout(t);
  }, []);

  // Mouse spotlight
  useEffect(() => {
    const hero = heroRef.current;
    if (!hero || window.matchMedia('(pointer: coarse), (prefers-reduced-motion: reduce)').matches) return;
    const onMove = (e) => {
      const r = hero.getBoundingClientRect();
      const spotlight = spotlightRef.current;
      if (!spotlight) return;
      spotlight.style.setProperty('--mx', `${e.clientX - r.left}px`);
      spotlight.style.setProperty('--my', `${e.clientY - r.top}px`);
    };
    const onLeave = () => {
      spotlightRef.current?.style.setProperty('--mx', '-9999px');
      spotlightRef.current?.style.setProperty('--my', '-9999px');
    };
    hero.addEventListener('mousemove', onMove, { passive: true });
    hero.addEventListener('mouseleave', onLeave);
    return () => { hero.removeEventListener('mousemove', onMove); hero.removeEventListener('mouseleave', onLeave); };
  }, []);

  return (
    <section className={`hero ${ready ? 'hero--ready' : ''}`} aria-label="Power engineering introduction" ref={heroRef}>

      {/* Dynamic spotlight */}
      <div
        ref={spotlightRef}
        className="hero__spotlight"
        style={{ '--mx': '-9999px', '--my': '-9999px' }}
        aria-hidden="true"
      />

      {/* Ambient orbs */}
      <div className="hero__orb hero__orb--1" aria-hidden="true" />
      <div className="hero__orb hero__orb--2" aria-hidden="true" />
      <div className="hero__orb hero__orb--3" aria-hidden="true" />

      {/* Noise grain overlay */}
      <div className="hero__grain" aria-hidden="true" />

      <div className="container hero__container">

        {/* ── Status bar ── */}
        <div className="hero__statusbar hero__entrance hero__entrance--1">
          <div className="hero__status-left">
            <span className="hero__status-dot" />
            <span className="hero__status-text">Tejas Power Engineering</span>
            <span className="hero__status-sep" />
            <span className="hero__status-text">India · Electrical Systems</span>
          </div>
          <div className="hero__status-right">
            <span className="hero__status-badge"><Cpu size={10} />Est. 2004</span>
            <span className="hero__status-badge hero__status-badge--active">
              <span className="hero__status-dot hero__status-dot--sm" />
              Available for Projects
            </span>
          </div>
        </div>

        {/* ── Main grid ── */}
        <div className="hero__grid">

          {/* Left — text */}
          <div className="hero__text">

            <div className="hero__eyebrow hero__entrance hero__entrance--2">
              <Zap size={11} />
              <span>Power Systems Engineering</span>
              <span className="hero__eyebrow-line" />
              <span>01 / 04</span>
            </div>

            {/* Cinematic line-clip title */}
            <h1 className="hero__title">
              <span className="line-wrap">
                <span className={`line-inner ${ready ? 'is-visible' : ''}`} style={{ transitionDelay: '0.1s' }}>Engineering</span>
              </span>
              <span className="line-wrap">
                <span className={`line-inner hero__title-gradient-line ${ready ? 'is-visible' : ''}`} style={{ transitionDelay: '0.22s' }}>
                  <span className="hero__title-gradient">beyond</span>
                </span>
              </span>
              <span className="line-wrap">
                <span className={`line-inner ${ready ? 'is-visible' : ''}`} style={{ transitionDelay: '0.34s' }}>limits.</span>
              </span>
            </h1>

            <p className="hero__subtitle hero__entrance hero__entrance--3">
              Clear, resilient electrical systems for India&apos;s industrial and infrastructure
              projects — from power study through commissioning.
            </p>

            <div className="hero__actions hero__entrance hero__entrance--4">
              <span ref={btn1Ref} className="magnet-wrap">
                <Link to="/projects" className="btn btn--primary hero__btn-primary">
                  View Projects <ArrowRight size={15} />
                </Link>
              </span>
              <span ref={btn2Ref} className="magnet-wrap">
                <Link to="/contact" className="btn btn--outline">
                  Start a Brief
                </Link>
              </span>
            </div>

            <div className="hero__tags hero__entrance hero__entrance--5">
              {tags.map((t, i) => (
                <span key={t} className="hero__tag" style={{ transitionDelay: `${i * 55}ms` }}>{t}</span>
              ))}
            </div>
          </div>

          {/* Right — visual */}
          <div className="hero__visual hero__entrance hero__entrance--2">
            <div className="hero__visual-frame" ref={visualRef}>
              <div className="hero__corner hero__corner--tl" />
              <div className="hero__corner hero__corner--tr" />
              <div className="hero__corner hero__corner--bl" />
              <div className="hero__corner hero__corner--br" />
              <div className="hero__scanline" aria-hidden="true" />

              <div className="hero__visual-label">
                <span className="hero__status-dot hero__status-dot--sm" />
                <span>System Study / Live</span>
              </div>

              <div className="hero__img-wrap" ref={imgRef}>
                <img
                  src="https://images.unsplash.com/photo-1473341304170-971dccb5ac1e?w=1400&q=90"
                  alt="High voltage electrical substation at dusk"
                  loading="eager"
                  className="hero__visual-img"
                />
              </div>
              <div className="hero__power-scene" aria-hidden="true">
                <Suspense fallback={null}>
                  <HeroPowerScene interactionRef={visualRef} />
                </Suspense>
              </div>
              <div className="hero__visual-overlay" />

              <div className="hero__visual-caption">
                <Activity size={11} />
                <span>Power Infrastructure · India</span>
              </div>

              <div className="hero__chip hero__chip--1"><Shield size={11} /><span>Protection Active</span></div>
              <div className="hero__chip hero__chip--2"><Zap size={11} /><span>33kV System</span></div>
              <div className="hero__chip hero__chip--3"><TrendingUp size={11} /><span>99.8% Uptime</span></div>
            </div>
          </div>
        </div>

        {/* ── Metrics ── */}
        <div className="hero__metrics hero__entrance hero__entrance--5">
          {metrics.map((m) => <HeroMetric key={m.label} {...m} />)}
          <div className="hero__metrics-divider" />
          <div className="hero__metrics-note">
            <span>Disciplined power engineering</span>
            <span>for complex environments.</span>
          </div>
        </div>

        {/* ── Process ── */}
        <div className="hero__process hero__entrance hero__entrance--6">
          <span className="hero__process-label">Project Cycle</span>
          <div className="hero__process-track">
            {['Brief', 'Study', 'Design', 'Commission'].map((step, i) => (
              <div key={step} className={`hero__process-step ${i < 2 ? 'hero__process-step--done' : i === 2 ? 'hero__process-step--active' : ''}`}>
                <div className="hero__process-node">{i < 2 && <span className="hero__process-check">✓</span>}</div>
                <span>{step}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      <a href="#services" className="hero__scroll" aria-label="Scroll to services">
        <span>Explore</span>
        <ChevronDown size={15} />
      </a>
    </section>
  );
}
