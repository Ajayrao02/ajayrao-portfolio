import { useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { Lock } from 'lucide-react';
import { useReducedMotionSafe } from '../../hooks/useReducedMotionSafe';
import './BrowserMockup.css';

export function BrowserMockup({
  desktopSrc,
  desktopAlt,
  mobileSrc,
  mobileAlt,
  urlLabel,
  accent,
  showMobile = true,
  eager = false,
}) {
  const containerRef = useRef(null);
  const [tilt, setTilt] = useState({ rx: 0, ry: 0 });
  const { reduced, isTouch } = useReducedMotionSafe();

  const handleMove = (e) => {
    if (reduced || isTouch || !containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width - 0.5;
    const py = (e.clientY - rect.top) / rect.height - 0.5;
    setTilt({ rx: -py * 4.5, ry: px * 4.5 });
  };

  const resetTilt = () => setTilt({ rx: 0, ry: 0 });

  return (
    <motion.div
      ref={containerRef}
      className="mockup-stage"
      onMouseMove={handleMove}
      onMouseLeave={resetTilt}
      initial={reduced ? false : { opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
      style={{
        '--project-accent': accent,
        transform: `perspective(1200px) rotateX(${tilt.rx}deg) rotateY(${tilt.ry}deg)`,
      }}
    >
      <div className="mockup-ambient" aria-hidden="true" />

      {/* Desktop Browser Window */}
      <div className="browser-window">
        <div className="browser-chrome">
          <div className="browser-dots" aria-hidden="true">
            <span />
            <span />
            <span />
          </div>
          <div className="browser-address">
            <Lock size={11} aria-hidden="true" />
            <span>{urlLabel}</span>
          </div>
        </div>
        <div className="browser-viewport">
          <img
            src={desktopSrc}
            alt={desktopAlt}
            loading={eager ? 'eager' : 'lazy'}
            decoding="async"
            width={1440}
            height={900}
          />
        </div>
      </div>

      {/* Overlapping Mobile Frame */}
      {showMobile && mobileSrc && (
        <div className="mobile-frame" aria-hidden="true">
          <div className="mobile-notch" />
          <div className="mobile-screen">
            <img
              src={mobileSrc}
              alt={mobileAlt || desktopAlt}
              loading="lazy"
              decoding="async"
              width={640}
              height={1385}
            />
          </div>
        </div>
      )}
    </motion.div>
  );
}
