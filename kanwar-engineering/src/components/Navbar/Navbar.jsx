import { useEffect, useState } from 'react';
import { Link, NavLink } from 'react-router-dom';
import { Menu, X, ChevronDown, Zap } from 'lucide-react';
import { navigation } from '../../data/navigation';
import { useStartProject } from '../../context/StartProjectContext';
import './Navbar.css';

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeDropdown, setActiveDropdown] = useState(null);
  const [mobileExpanded, setMobileExpanded] = useState(null);
  const { openModal } = useStartProject();
  const closeMobileMenu = () => { setMobileOpen(false); setActiveDropdown(null); };

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? 'hidden' : '';
    return () => { document.body.style.overflow = ''; };
  }, [mobileOpen]);

  return (
    <header className={`navbar ${scrolled ? 'navbar--scrolled' : ''}`}>
      {/* Top energy line */}
      <div className="navbar__energy-line" aria-hidden="true" />

      <div className="container navbar__inner">
        {/* Logo */}
        <Link to="/" className="navbar__logo" aria-label="Tejas Power Engineering home">
          <span className="navbar__logo-icon">
            <Zap size={18} strokeWidth={2.5} />
          </span>
          <span className="navbar__logo-text">
            <span className="navbar__logo-main">TEJAS POWER</span>
            <span className="navbar__logo-sub">Engineering</span>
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
                  onFocus={() => item.dropdown && setActiveDropdown(item.label)}
                >
                  {item.label}
                  {item.dropdown && <ChevronDown size={13} className="navbar__chevron" />}
                </NavLink>

                {item.dropdown && (
                  <div className={`navbar__dropdown ${activeDropdown === item.label ? 'navbar__dropdown--open' : ''}`}>
                    <div className="navbar__dropdown-inner">
                      {item.dropdown.map((sub) => (
                        <Link key={sub.label} to={sub.path} onClick={closeMobileMenu} className="navbar__dropdown-link">
                          <span className="navbar__dropdown-dot" />
                          {sub.label}
                        </Link>
                      ))}
                    </div>
                  </div>
                )}
              </li>
            ))}
          </ul>
        </nav>

        <button onClick={() => { closeMobileMenu(); openModal(); }} className="btn btn--primary navbar__cta">
          Start a project
        </button>

        <button
          className={`navbar__hamburger ${mobileOpen ? 'navbar__hamburger--open' : ''}`}
          onClick={() => setMobileOpen((o) => !o)}
          aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
          aria-controls="mobile-navigation"
          aria-expanded={mobileOpen}
        >
          {mobileOpen ? <X size={20} /> : <Menu size={20} />}
        </button>
      </div>

      {/* Mobile Menu */}
      <div id="mobile-navigation" className={`mobile-menu ${mobileOpen ? 'mobile-menu--open' : ''}`} aria-hidden={!mobileOpen}>
        <nav className="mobile-menu__panel" aria-label="Mobile navigation">
          <p className="mobile-menu__eyebrow">Navigate</p>
          <ul className="mobile-menu__list">
            {navigation.map((item, index) => (
              <li key={item.label} className="mobile-menu__item" style={{ '--item-delay': `${index * 45}ms` }}>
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
                          <Link to={sub.path} onClick={closeMobileMenu} className="mobile-menu__sub-link">
                            <span className="mobile-menu__sub-dot" />
                            {sub.label}
                          </Link>
                        </li>
                      ))}
                    </ul>
                  </>
                ) : (
                  <NavLink
                    to={item.path}
                    onClick={closeMobileMenu}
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
            <p>Let&apos;s power your next project.</p>
            <button onClick={() => { closeMobileMenu(); openModal(); }} className="btn btn--primary" style={{ width: '100%', justifyContent: 'center' }}>
              Start a project
            </button>
          </div>
        </nav>
      </div>
    </header>
  );
}
