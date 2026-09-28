import { useState, useEffect, useRef } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { Menu, X, ChevronDown, Zap } from 'lucide-react';
import { navigation } from '../../data/navigation';
import './Navbar.css';

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeDropdown, setActiveDropdown] = useState(null);
  const [mobileExpanded, setMobileExpanded] = useState(null);
  const location = useLocation();
  const dropdownRef = useRef(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
    setActiveDropdown(null);
  }, [location]);

  useEffect(() => {
    if (mobileOpen) document.body.style.overflow = 'hidden';
    else document.body.style.overflow = '';
    return () => { document.body.style.overflow = ''; };
  }, [mobileOpen]);

  return (
    <header className={`navbar ${scrolled ? 'navbar--scrolled' : ''}`}>
      <div className="container navbar__inner">
        {/* Logo */}
        <Link to="/" className="navbar__logo">
          <span className="navbar__logo-icon"><Zap size={22} /></span>
          <span className="navbar__logo-text">
            <span className="navbar__logo-main">KANWAR</span>
            <span className="navbar__logo-sub">ENGINEERING</span>
          </span>
        </Link>

        {/* Desktop Nav */}
        <nav className="navbar__nav" aria-label="Main navigation">
          <ul className="navbar__list">
            {navigation.map((item) => (
              <li
                key={item.label}
                className="navbar__item"
                onMouseEnter={() => item.dropdown && setActiveDropdown(item.label)}
                onMouseLeave={() => setActiveDropdown(null)}
              >
                <NavLink
                  to={item.path}
                  className={({ isActive }) => `navbar__link ${isActive ? 'navbar__link--active' : ''}`}
                  end={item.path === '/'}
                >
                  {item.label}
                  {item.dropdown && <ChevronDown size={14} className="navbar__chevron" />}
                </NavLink>

                {item.dropdown && (
                  <div className={`navbar__dropdown ${activeDropdown === item.label ? 'navbar__dropdown--open' : ''}`}>
                    {item.dropdown.map((sub) => (
                      <Link key={sub.label} to={sub.path} className="navbar__dropdown-link">
                        {sub.label}
                      </Link>
                    ))}
                  </div>
                )}
              </li>
            ))}
          </ul>
        </nav>

        <Link to="/contact" className="btn btn--primary navbar__cta">Get In Touch</Link>

        {/* Hamburger */}
        <button
          className="navbar__hamburger"
          onClick={() => setMobileOpen(!mobileOpen)}
          aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
          aria-expanded={mobileOpen}
        >
          {mobileOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Mobile Menu */}
      <div className={`mobile-menu ${mobileOpen ? 'mobile-menu--open' : ''}`} aria-hidden={!mobileOpen}>
        <nav>
          <ul className="mobile-menu__list">
            {navigation.map((item) => (
              <li key={item.label} className="mobile-menu__item">
                {item.dropdown ? (
                  <>
                    <button
                      className="mobile-menu__link mobile-menu__toggle"
                      onClick={() => setMobileExpanded(mobileExpanded === item.label ? null : item.label)}
                      aria-expanded={mobileExpanded === item.label}
                    >
                      {item.label}
                      <ChevronDown size={16} className={`mobile-menu__chevron ${mobileExpanded === item.label ? 'rotated' : ''}`} />
                    </button>
                    <ul className={`mobile-menu__sub ${mobileExpanded === item.label ? 'mobile-menu__sub--open' : ''}`}>
                      {item.dropdown.map((sub) => (
                        <li key={sub.label}>
                          <Link to={sub.path} className="mobile-menu__sub-link">{sub.label}</Link>
                        </li>
                      ))}
                    </ul>
                  </>
                ) : (
                  <NavLink
                    to={item.path}
                    className={({ isActive }) => `mobile-menu__link ${isActive ? 'mobile-menu__link--active' : ''}`}
                    end={item.path === '/'}
                  >
                    {item.label}
                  </NavLink>
                )}
              </li>
            ))}
          </ul>
          <div className="mobile-menu__footer">
            <Link to="/contact" className="btn btn--primary" style={{ width: '100%', justifyContent: 'center' }}>
              Get In Touch
            </Link>
          </div>
        </nav>
      </div>
    </header>
  );
}
