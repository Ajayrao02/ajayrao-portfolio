import { motion } from 'framer-motion';
import { SKILL_CATEGORIES } from '../../data/skills';
import { TechIcon } from '../../components/common/TechIcon';
import { useReducedMotionSafe } from '../../hooks/useReducedMotionSafe';
import './Skills.css';

export function Skills() {
  const { reduced } = useReducedMotionSafe();

  const reveal = reduced
    ? {}
    : {
        initial: { opacity: 0, y: 22 },
        whileInView: { opacity: 1, y: 0 },
        viewport: { once: true, amount: 0.12 },
        transition: { duration: 0.58, ease: [0.22, 1, 0.36, 1] },
      };

  return (
    <section id="skills" className="section">
      <div className="container">
        <motion.div className="section-header" {...reveal}>
          <span className="section-kicker">02 / TECH STACK</span>
          <h2 className="section-title">The tools behind my ideas.</h2>
          <p className="section-subtitle">
            A focused stack spanning component-driven frontend interfaces, core programming
            fundamentals, Python data tooling, and modern deployment workflows.
          </p>
        </motion.div>

        <div className="skills-bento-grid">
          {SKILL_CATEGORIES.map((category, idx) => (
            <motion.article
              key={category.id}
              className={`bento-card skill-category-card ${
                category.span === 'wide' ? 'is-wide' : 'is-standard'
              }`}
              {...(reduced
                ? {}
                : {
                    initial: { opacity: 0, y: 24 },
                    whileInView: { opacity: 1, y: 0 },
                    viewport: { once: true, amount: 0.15 },
                    transition: {
                      duration: 0.55,
                      delay: idx * 0.06,
                      ease: [0.22, 1, 0.36, 1],
                    },
                  })}
            >
              <div className="skill-cat-head">
                <span className="skill-cat-code font-mono">{category.code}</span>
                <div>
                  <h3 className="skill-cat-title">{category.title}</h3>
                  <p className="skill-cat-summary">{category.summary}</p>
                </div>
              </div>

              <ul className="skill-items-grid">
                {category.skills.map((skill) => (
                  <li key={skill.name} className="skill-chip" title={skill.note}>
                    <span className="skill-chip-icon">
                      <TechIcon name={skill.icon} size={22} />
                    </span>
                    <div className="skill-chip-text">
                      <span className="skill-chip-name">{skill.name}</span>
                      <span className="skill-chip-note">{skill.note}</span>
                    </div>
                  </li>
                ))}
              </ul>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
