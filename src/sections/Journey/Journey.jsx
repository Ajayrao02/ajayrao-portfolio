import { useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { JOURNEY_ITEMS } from '../../data/journey';
import { useReducedMotionSafe } from '../../hooks/useReducedMotionSafe';
import './Journey.css';

gsap.registerPlugin(ScrollTrigger);

export function Journey() {
  const lineRef = useRef(null);
  const trackRef = useRef(null);
  const { reduced } = useReducedMotionSafe();

  useEffect(() => {
    if (reduced || !lineRef.current || !trackRef.current) return undefined;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        lineRef.current,
        { scaleY: 0 },
        {
          scaleY: 1,
          ease: 'none',
          scrollTrigger: {
            trigger: trackRef.current,
            start: 'top 72%',
            end: 'bottom 78%',
            scrub: 0.6,
          },
        }
      );
    });

    return () => ctx.revert();
  }, [reduced]);

  return (
    <section id="journey" className="section">
      <div className="container">
        <motion.div
          className="section-header"
          initial={reduced ? false : { opacity: 0, y: 22 }}
          whileInView={reduced ? undefined : { opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
        >
          <span className="section-kicker">04 / MY JOURNEY</span>
          <h2 className="section-title">Always learning. Always building.</h2>
          <p className="section-subtitle">
            Academic foundation and self-driven engineering progression from diploma studies to
            full React.js and frontend development.
          </p>
        </motion.div>

        <div ref={trackRef} className="journey-timeline">
          <div className="timeline-rail" aria-hidden="true">
            <div ref={lineRef} className="timeline-progress" />
          </div>

          <div className="journey-list">
            {JOURNEY_ITEMS.map((item, index) => (
              <motion.article
                key={item.id}
                className={`journey-item bento-card ${item.current ? 'is-current' : ''}`}
                initial={reduced ? false : { opacity: 0, x: -16 }}
                whileInView={reduced ? undefined : { opacity: 1, x: 0 }}
                viewport={{ once: true, amount: 0.22 }}
                transition={{
                  duration: 0.55,
                  delay: index * 0.05,
                  ease: [0.22, 1, 0.36, 1],
                }}
              >
                <span className="timeline-node" aria-hidden="true">
                  <span className="timeline-node-core" />
                </span>

                <div className="journey-item-top">
                  <span className="journey-period font-mono">{item.period}</span>
                  <span className="journey-tag font-mono">{item.tag}</span>
                </div>

                <h3 className="journey-title">{item.title}</h3>
                <p className="journey-org font-mono">{item.organization}</p>
                <p className="journey-desc">{item.description}</p>

                <div className="journey-highlights">
                  {item.highlights.map((h) => (
                    <span key={h} className="journey-pill font-mono">
                      {h}
                    </span>
                  ))}
                </div>
              </motion.article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
