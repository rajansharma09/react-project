import { useEffect } from 'react';
import Hero from '../components/Hero/Hero';
import Services from '../components/Services/Services';
import About from '../components/About/About';
import Stats from '../components/Stats/Stats';
import Industries from '../components/Industries/Industries';
import Projects from '../components/Projects/Projects';
import CTA from '../components/CTA/CTA';

function useReveal() {
  useEffect(() => {
    const els = document.querySelectorAll('.reveal');
    const obs = new IntersectionObserver(
      (entries) => entries.forEach((e) => { if (e.isIntersecting) e.target.classList.add('visible'); }),
      { threshold: 0.12 }
    );
    els.forEach((el) => obs.observe(el));
    return () => obs.disconnect();
  }, []);
}

export default function Home() {
  useReveal();
  return (
    <main>
      <Hero />
      <Services limit={8} />
      <Stats />
      <About />
      <Industries />
      <Projects limit={3} />
      <CTA />
    </main>
  );
}
