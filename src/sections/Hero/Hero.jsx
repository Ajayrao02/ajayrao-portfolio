import { useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import {
  ArrowDown,
  ArrowUpRight,
  Code2,
  FileDown,
  Github,
  Linkedin,
  MapPin,
  Sparkles,
} from 'lucide-react';
import { PROFILE } from '../../data/profile';
import { useReducedMotionSafe } from '../../hooks/useReducedMotionSafe';
import { MagneticButton } from '../../components/common/MagneticButton';
import './Hero.css';

gsap.registerPlugin(ScrollTrigger);

export function Hero({ onOpenResume }) {
  const portraitRef = useRef(null);
  const { reduced, isTouch } = useReducedMotionSafe();

  useEffect(() => {
    if (reduced || isTouch || !portraitRef.current) return undefined;

    const ctx = gsap.context(() => {
      gsap.to(portraitRef.current, {
        yPercent: -6,
        ease: 'none',
        scrollTrigger: {
          trigger: '#home',
          start: 'top top',
          end: 'bottom top',
          scrub: 0.8,
        },
      });
    });

    return () => ctx.revert();
  }, [reduced, isTouch]);

  const handleResume = () => {
    if (PROFILE.resume.available) {
      const link = document.createElement('a');
      link.href = PROFILE.resume.url;
      link.download = PROFILE.resume.fileName;
      link.click();
    } else {
      onOpenResume();
    }
  };

  const scrollToProjects = () => {
    document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth' });
  };

  const scrollToAbout = () => {
    document.getElementById('about')?.scrollIntoView({ behavior: 'smooth' });
  };

  const containerMotion = reduced
    ? {}
    : {
        initial: { opacity: 0 },
        animate: { opacity: 1 },
        transition: { staggerChildren: 0.09, delayChildren: 0.12 },
      };

  const itemMotion = reduced
    ? {}
    : {
        initial: { opacity: 0, y: 22 },
        animate: { opacity: 1, y: 0 },
        transition: { duration: 0.65, ease: [0.22, 1, 0.36, 1] },
      };

  return (
    <section id="home" className="hero-section bg-arch-grid">
      <div className="hero-radial-glow" aria-hidden="true" />

      <div className="container hero-grid">
        {/* Left Column — Editorial Typography & CTAs */}
        <motion.div className="hero-content" {...containerMotion}>
          <motion.div className="hero-badge font-mono" {...itemMotion}>
            <span className="hero-badge-dot" aria-hidden="true" />
            <span>{PROFILE.availabilityBadge}</span>
          </motion.div>

          <motion.p className="hero-intro" {...itemMotion}>
            {PROFILE.headlineLead}
          </motion.p>

          <motion.h1 className="hero-title" {...itemMotion}>
            I build <span className="hero-title-accent">digital experiences</span> that
            make an <span className="hero-title-accent">impact.</span>
          </motion.h1>

          <motion.p className="hero-description" {...itemMotion}>
            {PROFILE.heroSupporting}
          </motion.p>

          <motion.div className="hero-cta-row" {...itemMotion}>
            <MagneticButton
              type="button"
              className="btn-primary"
              onClick={scrollToProjects}
            >
              <span>Explore My Work</span>
              <ArrowUpRight size={17} aria-hidden="true" />
            </MagneticButton>

            {PROFILE.resume.available ? (
              <MagneticButton
                as="a"
                href={PROFILE.resume.url}
                download={PROFILE.resume.fileName}
                className="btn-secondary"
              >
                <FileDown size={17} aria-hidden="true" />
                <span>Download Resume</span>
              </MagneticButton>
            ) : (
              <MagneticButton
                type="button"
                className="btn-secondary"
                onClick={handleResume}
              >
                <FileDown size={17} aria-hidden="true" />
                <span>Download Resume</span>
              </MagneticButton>
            )}
          </motion.div>

          <motion.div className="hero-meta-bar" {...itemMotion}>
            <a
              href={PROFILE.socials.github}
              target="_blank"
              rel="noopener noreferrer"
              className="hero-meta-chip"
            >
              <Github size={15} aria-hidden="true" />
              <span>GitHub</span>
              <ArrowUpRight size={13} className="meta-arrow" aria-hidden="true" />
            </a>

            {PROFILE.socials.linkedin && (
              <a
                href={PROFILE.socials.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="hero-meta-chip"
              >
                <Linkedin size={15} aria-hidden="true" />
                <span>LinkedIn</span>
                <ArrowUpRight size={13} className="meta-arrow" aria-hidden="true" />
              </a>
            )}

            <div className="hero-location font-mono">
              <MapPin size={14} aria-hidden="true" />
              <span>{PROFILE.location}</span>
            </div>
          </motion.div>
        </motion.div>

        {/* Right Column — Editorial Dark Portrait Composition */}
        <motion.div
          className="hero-portrait-column"
          initial={reduced ? false : { opacity: 0, scale: 0.96, y: 18 }}
          animate={reduced ? undefined : { opacity: 1, scale: 1, y: 0 }}
          transition={{ duration: 0.85, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
        >
          <div className="portrait-stage">
            {/* Corner registration marks */}
            <span className="reg-mark reg-tl" aria-hidden="true" />
            <span className="reg-mark reg-tr" aria-hidden="true" />
            <span className="reg-mark reg-bl" aria-hidden="true" />
            <span className="reg-mark reg-br" aria-hidden="true" />

            {/* Technical grid & lime rim backdrop inside frame */}
            <div className="portrait-grid-bg" aria-hidden="true" />
            <div className="portrait-rim-glow" aria-hidden="true" />

            <div className="portrait-header font-mono">
              <span>IDENTITY // 00</span>
              <span className="portrait-status">
                <span className="status-led" aria-hidden="true" />
                ONLINE
              </span>
            </div>

            <div ref={portraitRef} className="portrait-image-wrap">
              <picture>
                <source srcSet={PROFILE.portrait.webp} type="image/webp" />
                <img
                  src={PROFILE.portrait.fallback}
                  alt={PROFILE.portrait.alt}
                  className="portrait-img"
                  width={463}
                  height={539}
                  loading="eager"
                  fetchPriority="high"
                />
              </picture>
              <div className="portrait-bottom-fade" aria-hidden="true" />
            </div>

            {/* Floating Editorial Labels */}
            <div className="floating-tag tag-top-left font-mono">
              <Code2 size={13} aria-hidden="true" />
              <span>React Developer</span>
            </div>

            <div className="floating-tag tag-bottom-right font-mono">
              <Sparkles size={13} aria-hidden="true" />
              <span>Creative Developer</span>
            </div>

            <div className="portrait-footer font-mono">
              <span>{PROFILE.education.shortDegree}</span>
              <span>{PROFILE.education.university}</span>
            </div>
          </div>
        </motion.div>
      </div>

      {/* Scroll Down Indicator */}
      <button
        type="button"
        className="hero-scroll-indicator font-mono"
        onClick={scrollToAbout}
        aria-label="Scroll to About section"
      >
        <span>SCROLL</span>
        <span className="scroll-line-track" aria-hidden="true">
          <ArrowDown size={14} className="scroll-arrow-bob" />
        </span>
      </button>
    </section>
  );
}
