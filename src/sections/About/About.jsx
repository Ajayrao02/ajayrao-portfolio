import { useState } from 'react';
import { motion } from 'framer-motion';
import { Compass, GraduationCap, MapPin, Quote, Sparkles, Terminal } from 'lucide-react';
import { PROFILE } from '../../data/profile';
import { useReducedMotionSafe } from '../../hooks/useReducedMotionSafe';
import './About.css';

export function About() {
  const [terminalMode, setTerminalMode] = useState('spec'); // 'spec' | 'json'
  const { reduced } = useReducedMotionSafe();

  const reveal = reduced
    ? {}
    : {
        initial: { opacity: 0, y: 24 },
        whileInView: { opacity: 1, y: 0 },
        viewport: { once: true, amount: 0.15 },
        transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] },
      };

  return (
    <section id="about" className="section">
      <div className="container">
        <motion.div className="section-header" {...reveal}>
          <span className="section-kicker">01 / ABOUT ME</span>
          <h2 className="section-title">More than just writing code.</h2>
        </motion.div>

        <div className="about-bento">
          {/* Card 1: Personal Introduction */}
          <motion.article className="bento-card about-intro-card" {...reveal}>
            <div className="about-card-label font-mono">
              <Sparkles size={14} aria-hidden="true" />
              <span>DEVELOPER STORY</span>
            </div>
            <p className="about-intro-text">{PROFILE.about.intro}</p>

            <div className="about-quick-facts">
              <div className="fact-pill">
                <GraduationCap size={16} aria-hidden="true" />
                <div>
                  <span className="fact-k font-mono">EDUCATION</span>
                  <span className="fact-v">
                    {PROFILE.education.shortDegree} · {PROFILE.education.university}
                  </span>
                </div>
              </div>
              <div className="fact-pill">
                <MapPin size={16} aria-hidden="true" />
                <div>
                  <span className="fact-k font-mono">BASED IN</span>
                  <span className="fact-v">{PROFILE.location}</span>
                </div>
              </div>
            </div>
          </motion.article>

          {/* Card 2: Secondary Portrait Framing */}
          <motion.article className="bento-card about-portrait-card" {...reveal}>
            <div className="about-portrait-frame">
              <picture>
                <source srcSet={PROFILE.portrait.webp} type="image/webp" />
                <img
                  src={PROFILE.portrait.fallback}
                  alt="Ajay Rao portrait"
                  loading="lazy"
                  decoding="async"
                  width={463}
                  height={539}
                />
              </picture>
              <div className="about-portrait-overlay" aria-hidden="true" />
            </div>
            <div className="about-portrait-caption">
              <div>
                <p className="font-display about-caption-name">{PROFILE.name}</p>
                <p className="font-mono about-caption-sub">{PROFILE.shortLocation}</p>
              </div>
              <span className="availability-chip font-mono">OPEN TO WORK</span>
            </div>
          </motion.article>

          {/* Card 3: Interactive Developer Terminal Card */}
          <motion.article className="bento-card about-terminal-card" {...reveal}>
            <div className="terminal-topbar">
              <div className="terminal-dots" aria-hidden="true">
                <span />
                <span />
                <span />
              </div>
              <span className="terminal-path font-mono">
                <Terminal size={13} aria-hidden="true" />
                AjayRao/profile
              </span>
              <div className="terminal-tabs" role="tablist" aria-label="Profile format">
                <button
                  type="button"
                  role="tab"
                  aria-selected={terminalMode === 'spec'}
                  className={`term-tab font-mono ${terminalMode === 'spec' ? 'is-active' : ''}`}
                  onClick={() => setTerminalMode('spec')}
                >
                  spec
                </button>
                <button
                  type="button"
                  role="tab"
                  aria-selected={terminalMode === 'json'}
                  className={`term-tab font-mono ${terminalMode === 'json' ? 'is-active' : ''}`}
                  onClick={() => setTerminalMode('json')}
                >
                  json
                </button>
              </div>
            </div>

            {terminalMode === 'spec' ? (
              <dl className="terminal-spec-list font-mono">
                {PROFILE.terminalMeta.map((row) => (
                  <div className="terminal-spec-row" key={row.key}>
                    <dt>{row.key}</dt>
                    <dd className={row.highlight ? 'is-highlight' : ''}>{row.value}</dd>
                  </div>
                ))}
              </dl>
            ) : (
              <pre className="terminal-json font-mono">
                <code>
                  {JSON.stringify(
                    Object.fromEntries(PROFILE.terminalMeta.map((r) => [r.key, r.value])),
                    null,
                    2
                  )}
                </code>
              </pre>
            )}
          </motion.article>

          {/* Card 4: Philosophy & Current Learning Goals */}
          <motion.article className="bento-card about-philosophy-card" {...reveal}>
            <div className="philosophy-block">
              <Quote size={20} className="philosophy-icon" aria-hidden="true" />
              <blockquote className="philosophy-quote font-display">
                “{PROFILE.about.philosophy}”
              </blockquote>
            </div>

            <div className="goals-block">
              <div className="about-card-label font-mono">
                <Compass size={14} aria-hidden="true" />
                <span>CURRENT FOCUS &amp; LEARNING GOALS</span>
              </div>
              <ul className="goals-list">
                {PROFILE.about.learningGoals.map((goal) => (
                  <li key={goal}>{goal}</li>
                ))}
              </ul>
            </div>
          </motion.article>
        </div>
      </div>
    </section>
  );
}
