import { MARQUEE_TECHS } from '../../data/skills';
import { TechIcon } from '../../components/common/TechIcon';
import { useReducedMotionSafe } from '../../hooks/useReducedMotionSafe';
import './TechMarquee.css';

export function TechMarquee() {
  const { reduced } = useReducedMotionSafe();

  if (reduced) {
    return (
      <section className="marquee-section" aria-label="Core Technologies">
        <div className="container">
          <ul className="marquee-static-grid">
            {MARQUEE_TECHS.map((tech) => (
              <li key={tech.name} className="marquee-pill">
                <TechIcon name={tech.icon} size={20} />
                <span>{tech.name}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>
    );
  }

  return (
    <section className="marquee-section" aria-label="Core Technologies">
      <div className="marquee-viewport">
        <div className="marquee-track">
          {[0, 1].map((dupIdx) => (
            <div className="marquee-group" key={dupIdx} aria-hidden={dupIdx === 1}>
              {MARQUEE_TECHS.map((tech) => (
                <div key={`${dupIdx}-${tech.name}`} className="marquee-pill">
                  <TechIcon name={tech.icon} size={20} />
                  <span>{tech.name}</span>
                </div>
              ))}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
