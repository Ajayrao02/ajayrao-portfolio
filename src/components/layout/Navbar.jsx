import { useEffect, useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { AnimatePresence, motion, useScroll, useSpring } from 'framer-motion';
import { FileDown, Menu, Moon, Sun, X } from 'lucide-react';
import { NAV_LINKS, PROFILE } from '../../data/profile';
import { useActiveSection } from '../../hooks/useActiveSection';
import { MonogramLogo } from '../common/MonogramLogo';
import './Navbar.css';

const SECTION_IDS = NAV_LINKS.map((l) => l.id);

export function Navbar({ theme, onToggleTheme, onOpenResume }) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();
  const isHome = location.pathname === '/';

  const activeSection = useActiveSection(isHome ? SECTION_IDS : []);
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 220,
    damping: 30,
    restDelta: 0.001,
  });

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 36);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
  }, [location.pathname]);

  const handleNavClick = (id) => {
    setMobileOpen(false);
    if (!isHome) {
      navigate('/', { state: { scrollTo: id } });
      return;
    }
    const target = document.getElementById(id);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleResumeClick = () => {
    if (PROFILE.resume.available) {
      const a = document.createElement('a');
      a.href = PROFILE.resume.url;
      a.download = PROFILE.resume.fileName;
      a.click();
    } else {
      onOpenResume();
    }
  };

  return (
    <>
      {/* Thin Page Scroll Progress Indicator */}
      <motion.div className="scroll-progress-bar" style={{ scaleX }} aria-hidden="true" />

      <header className={`navbar-wrapper ${scrolled ? 'is-scrolled' : ''}`}>
        <nav className="navbar-pill" aria-label="Primary navigation">
          {/* Custom AR Monogram */}
          <button
            type="button"
            className="navbar-brand"
            onClick={() => handleNavClick('home')}
            aria-label="Ajay Rao Home"
          >
            <MonogramLogo size={32} />
            <span className="navbar-brand-name font-display">Ajay Rao</span>
          </button>

          {/* Desktop Center Links */}
          <ul className="navbar-links">
            {NAV_LINKS.map((item) => {
              const isActive = isHome && activeSection === item.id;
              return (
                <li key={item.id}>
                  <button
                    type="button"
                    onClick={() => handleNavClick(item.id)}
                    className={`navbar-link ${isActive ? 'is-active' : ''}`}
                    aria-current={isActive ? 'page' : undefined}
                  >
                    {isActive && (
                      <motion.span
                        layoutId="nav-active-pill"
                        className="navbar-active-bg"
                        transition={{ type: 'spring', stiffness: 360, damping: 32 }}
                      />
                    )}
                    <span className="navbar-link-label">{item.label}</span>
                  </button>
                </li>
              );
            })}
          </ul>

          {/* Right Actions */}
          <div className="navbar-actions">
            <button
              type="button"
              className="theme-toggle-btn"
              onClick={onToggleTheme}
              aria-label={`Switch to ${theme === 'dark' ? 'light' : 'dark'} theme`}
              title={`Switch to ${theme === 'dark' ? 'light' : 'dark'} theme`}
            >
              {theme === 'dark' ? <Sun size={16} /> : <Moon size={16} />}
            </button>

            {PROFILE.resume.available ? (
              <a
                href={PROFILE.resume.url}
                download={PROFILE.resume.fileName}
                className="navbar-resume-btn"
              >
                <FileDown size={15} aria-hidden="true" />
                <span>Resume</span>
              </a>
            ) : (
              <button
                type="button"
                className="navbar-resume-btn"
                onClick={handleResumeClick}
              >
                <FileDown size={15} aria-hidden="true" />
                <span>Resume</span>
              </button>
            )}

            <button
              type="button"
              className="mobile-menu-btn"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-expanded={mobileOpen}
              aria-label="Toggle navigation menu"
            >
              {mobileOpen ? <X size={20} /> : <Menu size={20} />}
            </button>
          </div>
        </nav>

        {/* Mobile Drawer */}
        <AnimatePresence>
          {mobileOpen && (
            <motion.div
              className="mobile-drawer"
              initial={{ opacity: 0, y: -12, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -10, scale: 0.98 }}
              transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
            >
              <ul className="mobile-drawer-list">
                {NAV_LINKS.map((item, idx) => {
                  const isActive = isHome && activeSection === item.id;
                  return (
                    <li key={item.id}>
                      <button
                        type="button"
                        onClick={() => handleNavClick(item.id)}
                        className={`mobile-drawer-link ${isActive ? 'is-active' : ''}`}
                      >
                        <span className="font-mono mobile-idx">0{idx + 1}</span>
                        <span>{item.label}</span>
                      </button>
                    </li>
                  );
                })}
              </ul>
              <div className="mobile-drawer-footer">
                {PROFILE.resume.available ? (
                  <a
                    href={PROFILE.resume.url}
                    download={PROFILE.resume.fileName}
                    className="btn-primary mobile-resume-cta"
                    onClick={() => setMobileOpen(false)}
                  >
                    <FileDown size={16} aria-hidden="true" />
                    <span>Download Resume</span>
                  </a>
                ) : (
                  <button
                    type="button"
                    className="btn-primary mobile-resume-cta"
                    onClick={() => {
                      setMobileOpen(false);
                      handleResumeClick();
                    }}
                  >
                    <FileDown size={16} aria-hidden="true" />
                    <span>Resume Status</span>
                  </button>
                )}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </header>
    </>
  );
}
