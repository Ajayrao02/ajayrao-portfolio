import { useEffect } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  Check,
  Github,
  Layers,
  ShieldAlert,
  Target,
} from 'lucide-react';
import { PROJECTS, getProjectBySlug } from '../data/projects';
import { BrowserMockup } from '../components/common/BrowserMockup';
import { TechIcon } from '../components/common/TechIcon';
import { useReducedMotionSafe } from '../hooks/useReducedMotionSafe';
import './ProjectCaseStudyPage.css';

export function ProjectCaseStudyPage() {
  const { slug } = useParams();
  const navigate = useNavigate();
  const { reduced } = useReducedMotionSafe();

  const project = getProjectBySlug(slug);
  const currentIndex = PROJECTS.findIndex((p) => p.slug === slug);
  const nextProject =
    currentIndex >= 0 ? PROJECTS[(currentIndex + 1) % PROJECTS.length] : PROJECTS[0];

  useEffect(() => {
    if (window.__lenis) {
      window.__lenis.scrollTo(0, { immediate: true });
    } else {
      window.scrollTo({ top: 0, behavior: 'instant' });
    }
  }, [slug]);

  if (!project) {
    return (
      <main id="main-content" className="case-not-found container">
        <h1>Project Not Found</h1>
        <p>The requested case study could not be located.</p>
        <Link to="/" className="btn-primary">
          <ArrowLeft size={16} aria-hidden="true" />
          <span>Back to Portfolio</span>
        </Link>
      </main>
    );
  }

  const urlDisplay = project.liveUrl
    ? project.liveUrl.replace(/^https?:\/\//, '').replace(/\/$/, '')
    : `github.com/Ajayrao02/${project.slug}`;

  return (
    <main
      id="main-content"
      className="case-study-page"
      style={{
        '--project-accent': project.accent,
        '--project-accent-soft': project.accentSoft,
        '--project-accent-border': project.accentBorder,
      }}
    >
      <div className="container">
        <button
          type="button"
          className="case-back-btn font-mono"
          onClick={() => navigate('/', { state: { scrollTo: 'projects' } })}
        >
          <ArrowLeft size={15} aria-hidden="true" />
          <span>BACK TO SELECTED WORK</span>
        </button>

        {/* Case Study Header */}
        <motion.header
          className="case-hero"
          initial={reduced ? false : { opacity: 0, y: 20 }}
          animate={reduced ? undefined : { opacity: 1, y: 0 }}
          transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
        >
          <div className="case-kicker-row">
            <span className="case-num font-display">{project.number}</span>
            <span className="case-cat font-mono">{project.category}</span>
          </div>

          <h1 className="case-title">{project.title}</h1>
          <p className="case-subtitle">{project.description}</p>

          <div className="case-cta-bar">
            {project.liveUrl && (
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="project-btn-case"
              >
                <span>Open Live Demo</span>
                <ArrowUpRight size={16} aria-hidden="true" />
              </a>
            )}
            <a
              href={project.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="project-btn-github"
            >
              <Github size={16} aria-hidden="true" />
              <span>GitHub Repository</span>
              <ArrowUpRight size={15} aria-hidden="true" />
            </a>
          </div>
        </motion.header>

        {/* Primary Browser Showcase */}
        <section className="case-showcase">
          <BrowserMockup
            desktopSrc={project.images.primary}
            desktopAlt={project.images.primaryAlt}
            mobileSrc={project.images.mobile}
            mobileAlt={project.images.mobileAlt}
            urlLabel={urlDisplay}
            accent={project.accent}
            eager
          />
        </section>

        {/* Overview, Problem & Solution Bento */}
        <section className="case-bento-grid">
          <article className="bento-card case-card-wide">
            <span className="case-section-label font-mono">01 // OVERVIEW</span>
            <h2>Project Context</h2>
            <p>{project.caseStudy.overview}</p>
          </article>

          <article className="bento-card case-card">
            <div className="case-icon-head">
              <Target size={18} aria-hidden="true" />
              <span className="case-section-label font-mono">02 // PROBLEM</span>
            </div>
            <h3>Problem Statement</h3>
            <p>{project.caseStudy.problem}</p>
          </article>

          <article className="bento-card case-card">
            <div className="case-icon-head">
              <Layers size={18} aria-hidden="true" />
              <span className="case-section-label font-mono">03 // SOLUTION</span>
            </div>
            <h3>Proposed Solution</h3>
            <p>{project.caseStudy.solution}</p>
          </article>
        </section>

        {/* Implemented Features & Verified Tech Stack */}
        <section className="case-details-grid">
          <article className="bento-card case-panel">
            <span className="case-section-label font-mono">04 // IMPLEMENTED FEATURES</span>
            <h3>Verified Capabilities</h3>
            <ul className="case-feature-list">
              {project.features.map((feat) => (
                <li key={feat}>
                  <span className="feat-check" aria-hidden="true">
                    <Check size={13} />
                  </span>
                  <span>{feat}</span>
                </li>
              ))}
            </ul>
          </article>

          <article className="bento-card case-panel">
            <span className="case-section-label font-mono">05 // TECHNICAL ARCHITECTURE</span>
            <h3>Architecture &amp; Stack</h3>
            <ul className="case-arch-list">
              {project.caseStudy.architecture.map((line) => (
                <li key={line}>{line}</li>
              ))}
            </ul>
            <div className="case-tech-grid">
              {project.technologies.map((tech) => (
                <span key={tech} className="project-tech-badge font-mono">
                  <TechIcon name={tech} size={15} />
                  <span>{tech}</span>
                </span>
              ))}
            </div>
          </article>
        </section>

        {/* Secondary UI Screenshot & Engineering Challenge */}
        <section className="case-secondary-grid">
          {project.images.secondary && (
            <div className="bento-card case-gallery-card">
              <span className="case-section-label font-mono">06 // INTERFACE DETAIL</span>
              <div className="case-secondary-img">
                <img
                  src={project.images.secondary}
                  alt={project.images.secondaryAlt || project.images.primaryAlt}
                  loading="lazy"
                  decoding="async"
                />
              </div>
            </div>
          )}

          <article className="bento-card case-challenge-card">
            <div className="case-icon-head">
              <ShieldAlert size={18} aria-hidden="true" />
              <span className="case-section-label font-mono">07 // ENGINEERING CHALLENGES</span>
            </div>
            <h3>Key Implementation Challenge</h3>
            <p>{project.caseStudy.challenges}</p>
          </article>
        </section>

        {/* Next Project Navigation */}
        <section className="case-next-wrap">
          <Link to={`/projects/${nextProject.slug}`} className="bento-card case-next-card">
            <div>
              <span className="font-mono case-next-kicker">NEXT CASE STUDY</span>
              <h2 className="case-next-title">
                {nextProject.number} — {nextProject.title}
              </h2>
              <p className="case-next-cat font-mono">{nextProject.category}</p>
            </div>
            <span className="case-next-arrow" aria-hidden="true">
              <ArrowRight size={22} />
            </span>
          </Link>
        </section>
      </div>
    </main>
  );
}
