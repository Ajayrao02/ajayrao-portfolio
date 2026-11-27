import { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowRight, ArrowUpRight, Check, Github, Sparkles } from 'lucide-react';
import { PROJECTS } from '../../data/projects';
import { BrowserMockup } from '../../components/common/BrowserMockup';
import { TechIcon } from '../../components/common/TechIcon';
import { useReducedMotionSafe } from '../../hooks/useReducedMotionSafe';
import './Projects.css';

function ProjectRow({ project, index }) {
  const { reduced } = useReducedMotionSafe();
  const [activeShot, setActiveShot] = useState('primary');
  const isFlagship = project.featured;
  const isReversed = !isFlagship && index % 2 === 0;

  const currentSrc =
    activeShot === 'secondary' && project.images.secondary
      ? project.images.secondary
      : project.images.primary;
  const currentAlt =
    activeShot === 'secondary' && project.images.secondaryAlt
      ? project.images.secondaryAlt
      : project.images.primaryAlt;

  const urlDisplay = project.liveUrl
    ? project.liveUrl.replace(/^https?:\/\//, '').replace(/\/$/, '')
    : `github.com/Ajayrao02/${project.slug}`;

  return (
    <motion.article
      className={`project-showcase bento-card ${isFlagship ? 'is-flagship' : ''} ${
        isReversed ? 'is-reversed' : ''
      }`}
      style={{
        '--project-accent': project.accent,
        '--project-accent-soft': project.accentSoft,
        '--project-accent-border': project.accentBorder,
      }}
      initial={reduced ? false : { opacity: 0, y: 28 }}
      whileInView={reduced ? undefined : { opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.14 }}
      transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
    >
      {/* Visual Mockup Column */}
      <div className="project-visual-col">
        {isFlagship && (
          <div className="flagship-controls">
            <span className="flagship-pill font-mono">
              <Sparkles size={13} aria-hidden="true" />
              FLAGSHIP BUILD
            </span>
            <div className="shot-switcher" role="group" aria-label="Preview view">
              <button
                type="button"
                className={`shot-tab font-mono ${activeShot === 'primary' ? 'is-active' : ''}`}
                onClick={() => setActiveShot('primary')}
              >
                ATS Report
              </button>
              <button
                type="button"
                className={`shot-tab font-mono ${activeShot === 'secondary' ? 'is-active' : ''}`}
                onClick={() => setActiveShot('secondary')}
              >
                Workspace
              </button>
            </div>
          </div>
        )}

        <BrowserMockup
          desktopSrc={currentSrc}
          desktopAlt={currentAlt}
          mobileSrc={project.images.mobile}
          mobileAlt={project.images.mobileAlt}
          urlLabel={urlDisplay}
          accent={project.accent}
          eager={isFlagship}
        />
      </div>

      {/* Editorial Details Column */}
      <div className="project-info-col">
        <div className="project-meta-top">
          <span className="project-number font-display" aria-hidden="true">
            {project.number}
          </span>
          <span className="project-category font-mono">{project.category}</span>
        </div>

        <div>
          <h3 className="project-title">{project.title}</h3>
          <p className="project-subtitle font-mono">{project.subtitle}</p>
        </div>

        <p className="project-desc">{project.description}</p>

        <ul className="project-features">
          {project.features.slice(0, isFlagship ? 4 : 3).map((feat) => (
            <li key={feat}>
              <span className="feat-check" aria-hidden="true">
                <Check size={13} />
              </span>
              <span>{feat}</span>
            </li>
          ))}
        </ul>

        <div className="project-tech-row" aria-label="Technologies used">
          {project.technologies.map((tech) => (
            <span key={tech} className="project-tech-badge font-mono">
              <TechIcon name={tech} size={14} />
              <span>{tech}</span>
            </span>
          ))}
        </div>

        <div className="project-actions">
          <Link to={`/projects/${project.slug}`} className="project-btn-case">
            <span>View Case Study</span>
            <ArrowRight size={16} aria-hidden="true" />
          </Link>

          {project.liveUrl && (
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="project-btn-live"
            >
              <span>Live Demo</span>
              <ArrowUpRight size={16} className="ext-arrow" aria-hidden="true" />
            </a>
          )}

          <a
            href={project.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="project-btn-github"
          >
            <Github size={16} aria-hidden="true" />
            <span>Source Code</span>
            <ArrowUpRight size={14} className="ext-arrow" aria-hidden="true" />
          </a>
        </div>
      </div>
    </motion.article>
  );
}

export function Projects() {
  const { reduced } = useReducedMotionSafe();

  return (
    <section id="projects" className="section">
      <div className="container">
        <motion.div
          className="section-header"
          initial={reduced ? false : { opacity: 0, y: 22 }}
          whileInView={reduced ? undefined : { opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
        >
          <span className="section-kicker">03 / SELECTED WORK</span>
          <h2 className="section-title">From ideas to real-world experiences.</h2>
          <p className="section-subtitle">
            A selection of projects that reflect my passion for development, problem-solving,
            and creating meaningful digital experiences.
          </p>
        </motion.div>

        <div className="projects-stack">
          {PROJECTS.map((project, index) => (
            <ProjectRow key={project.slug} project={project} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
}
