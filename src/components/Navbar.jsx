import { useEffect, useRef, useState } from 'react';
import { NavLink, useLocation } from 'react-router-dom';
import { Menu, X, GraduationCap } from 'lucide-react';
import { schoolInfo } from '../data/schoolData';
import './Navbar.css';

const navLinks = [
  { to: '/', label: 'Home', end: true },
  { to: '/about', label: 'About Us' },
  { to: '/academics', label: 'Academics' },
  { to: '/admissions', label: 'Admissions' },
  { to: '/contact', label: 'Contact Us' },
];

export default function Navbar() {
  const headerRef = useRef(null);
  const innerRef = useRef(null);
  const menuRef = useRef(null);
  const [isWide, setIsWide] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const location = useLocation();

  // Close mobile popover when navigating to a new route
  useEffect(() => {
    const menuEl = menuRef.current;
    if (menuEl && menuEl.matches(':popover-open')) {
      try {
        menuEl.hidePopover();
      } catch {
        // Ignore if popover is not active
      }
    }
  }, [location.pathname]);

  // Track native popover toggle events to reflect button icon/label state
  useEffect(() => {
    const menuEl = menuRef.current;
    if (!menuEl) return;
    const handleToggle = (event) => {
      setMenuOpen(event.newState === 'open');
    };
    menuEl.addEventListener('toggle', handleToggle);
    return () => menuEl.removeEventListener('toggle', handleToggle);
  }, []);

  // Dynamically measure whether the inline header fits without wrapping or clipping
  useEffect(() => {
    const headerEl = headerRef.current;
    const innerEl = innerRef.current;
    const menuEl = menuRef.current;
    if (!headerEl || !innerEl || !menuEl) return;

    let lastMeasuredWidth = 0;
    let rafId = 0;

    const measure = () => {
      const currentWidth = headerEl.clientWidth;
      const wasWide = headerEl.classList.contains('is-wide');
      // When collapsed, only re-measure if header grew wider to avoid layout thrash
      if (!wasWide && currentWidth <= lastMeasuredWidth && lastMeasuredWidth !== 0) {
        return;
      }
      lastMeasuredWidth = currentWidth;

      const wasOpen = !wasWide && menuEl.matches(':popover-open');
      headerEl.classList.add('is-measuring', 'is-wide');
      menuEl.removeAttribute('popover');

      const fits = innerEl.scrollWidth <= innerEl.clientWidth + 1;

      if (!fits) {
        headerEl.classList.remove('is-wide');
        menuEl.setAttribute('popover', 'auto');
        if (wasOpen) {
          try {
            menuEl.showPopover();
          } catch {
            // Ignore
          }
        }
      } else if (wasOpen) {
        setMenuOpen(false);
      }

      setIsWide(fits);
      cancelAnimationFrame(rafId);
      rafId = requestAnimationFrame(() => {
        headerEl.classList.remove('is-measuring');
      });
    };

    measure();
    if (document.fonts?.ready) {
      document.fonts.ready.then(measure);
    }

    const observer = new ResizeObserver(measure);
    observer.observe(headerEl);
    observer.observe(menuEl);

    return () => {
      cancelAnimationFrame(rafId);
      observer.disconnect();
    };
  }, []);

  return (
    <header
      ref={headerRef}
      className={`site-header${isWide ? ' is-wide' : ''}`}
    >
      <div className="top-announcement">
        <div className="container top-announcement-inner">
          <span>{schoolInfo.affiliation}</span>
          <span>Admissions Open for Academic Year 2027–28</span>
        </div>
      </div>

      <div className="container header-bar">
        <div ref={innerRef} className="header-inner">
          <NavLink className="site-logo" to="/">
            <span className="logo-emblem" aria-hidden="true">
              <GraduationCap size={22} strokeWidth={2.1} />
            </span>
            <span className="logo-text">
              <span className="logo-title">{schoolInfo.shortName}</span>
              <span className="logo-subtitle">School &bull; Est. 2004</span>
            </span>
          </NavLink>

          <nav className="site-nav" aria-label="Primary">
            <button
              className="menu-button"
              type="button"
              popoverTarget="site-menu"
              popoverTargetAction="toggle"
              aria-controls="site-menu"
              aria-expanded={menuOpen}
            >
              {menuOpen ? <X size={20} aria-hidden="true" /> : <Menu size={20} aria-hidden="true" />}
              <span>{menuOpen ? 'Close' : 'Menu'}</span>
            </button>

            <ul ref={menuRef} id="site-menu" className="site-menu" popover="auto">
              {navLinks.map((item) => (
                <li key={item.to}>
                  <NavLink
                    to={item.to}
                    end={item.end}
                    className={({ isActive }) => `nav-link${isActive ? ' is-active' : ''}`}
                  >
                    {item.label}
                  </NavLink>
                </li>
              ))}
              <li className="nav-cta-item">
                <NavLink to="/admissions" className="btn btn-primary nav-cta">
                  Apply for 2027–28
                </NavLink>
              </li>
            </ul>
          </nav>
        </div>
      </div>
    </header>
  );
}
