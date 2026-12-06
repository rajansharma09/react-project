import { BrowserRouter, Link, Route, Routes, useLocation } from 'react-router-dom';
import { useEffect } from 'react';
import { ArrowLeft } from 'lucide-react';
import Navbar from './components/Navbar/Navbar';
import Footer from './components/Footer/Footer';
import SiteUtilities from './components/SiteUtilities/SiteUtilities';
import ElectricCursor from './components/ElectricCursor/ElectricCursor';
import GlobalElectricBg from './components/ElectricCanvas/GlobalElectricBg';
import { StartProjectProvider } from './context/StartProjectContext';
import Home from './pages/Home';
import About from './pages/About';
import ServicesPage from './pages/Services';
import ServiceDetail from './pages/ServiceDetail';
import IndustriesPage from './pages/Industries';
import ProjectsPage from './pages/Projects';
import Contact from './pages/Contact';
import './App.css';

const pageTitles = {
  '/': 'Power Engineering Solutions',
  '/about': 'About',
  '/services': 'Engineering Services',
  '/industries': 'Industries',
  '/projects': 'Engineering Projects',
  '/contact': 'Contact',
};

function ScrollAndMeta() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo({ top: 0, left: 0, behavior: 'instant' });
    const key = pathname.startsWith('/services/') ? '/services' : pathname;
    document.title = pageTitles[key]
      ? `${pageTitles[key]} | Tejas Power Engineering`
      : 'Tejas Power Engineering';
  }, [pathname]);
  return null;
}

function NotFound() {
  return (
    <main className="not-found">
      <div className="container not-found__inner">
        <p className="not-found__eyebrow">404 — Lost connection</p>
        <h1>This route isn&apos;t part of the grid.</h1>
        <p>Let&apos;s get you back to the engineering work that matters.</p>
        <Link className="btn btn--primary" to="/"><ArrowLeft size={16} /> Back to home</Link>
      </div>
    </main>
  );
}

function Layout() {
  return (
    <>
      <ScrollAndMeta />
      <GlobalElectricBg />
      <ElectricCursor />
      <SiteUtilities />
      <Navbar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/services" element={<ServicesPage />} />
        <Route path="/services/:slug" element={<ServiceDetail />} />
        <Route path="/industries" element={<IndustriesPage />} />
        <Route path="/projects" element={<ProjectsPage />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="*" element={<NotFound />} />
      </Routes>
      <Footer />
    </>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <StartProjectProvider>
        <Layout />
      </StartProjectProvider>
    </BrowserRouter>
  );
}
