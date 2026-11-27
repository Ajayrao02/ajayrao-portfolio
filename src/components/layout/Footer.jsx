import { useLocation, useNavigate } from 'react-router-dom';
import { ArrowUp, Github, Linkedin } from 'lucide-react';
import { NAV_LINKS, PROFILE } from '../../data/profile';
import { MonogramLogo } from '../common/MonogramLogo';
import { MagneticButton } from '../common/MagneticButton';
import './Footer.css';

export function Footer() {
  const year = new Date().getFullYear();
  const location = useLocation();
  const navigate = useNavigate();

  const handleLink = (id) => {
    if (location.pathname !== '/') {
      navigate('/', { state: { scrollTo: id } });
      return;
    }
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
  };

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="site-footer">
      <div className="footer-accent-line" aria-hidden="true" />
      <div className="container footer-inner">
        <div className="footer-top">
          <div className="footer-brand">
            <MonogramLogo size={40} />
            <div>
              <p className="footer-name font-display">{PROFILE.name}</p>
              <p className="footer-role">Frontend &amp; React.js Developer</p>
            </div>
          </div>

          <nav className="footer-nav" aria-label="Footer navigation">
            {NAV_LINKS.map((link) => (
              <button
                key={link.id}
                type="button"
                className="footer-nav-link"
                onClick={() => handleLink(link.id)}
              >
                {link.label}
              </button>
            ))}
          </nav>

          <div className="footer-right-actions">
            <a
              href={PROFILE.socials.github}
              target="_blank"
              rel="noopener noreferrer"
              className="footer-icon-btn"
              aria-label="Ajay Rao on GitHub"
            >
              <Github size={18} />
            </a>
            {PROFILE.socials.linkedin && (
              <a
                href={PROFILE.socials.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="footer-icon-btn"
                aria-label="Ajay Rao on LinkedIn"
              >
                <Linkedin size={18} />
              </a>
            )}
            <MagneticButton
              type="button"
              className="footer-top-btn"
              onClick={scrollToTop}
              aria-label="Back to top"
            >
              <span>Top</span>
              <ArrowUp size={15} aria-hidden="true" />
            </MagneticButton>
          </div>
        </div>

        <div className="footer-bottom">
          <p className="footer-copy font-mono">
            © {year} {PROFILE.name}. All rights reserved.
          </p>
          <p className="footer-built font-mono">Designed &amp; Built by Ajay Rao</p>
        </div>
      </div>
    </footer>
  );
}
