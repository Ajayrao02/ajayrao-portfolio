import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { MonogramLogo } from './MonogramLogo';
import { useReducedMotionSafe } from '../../hooks/useReducedMotionSafe';

/**
 * Brief, refined AR monogram entrance reveal. Automatically skipped for reduced-motion users.
 */
export function PageReveal() {
  const { reduced } = useReducedMotionSafe();
  const [visible, setVisible] = useState(() => !reduced);

  useEffect(() => {
    if (reduced) {
      setVisible(false);
      return undefined;
    }
    const timer = window.setTimeout(() => setVisible(false), 780);
    return () => window.clearTimeout(timer);
  }, [reduced]);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          aria-hidden="true"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, y: -18 }}
          transition={{ duration: 0.42, ease: [0.22, 1, 0.36, 1] }}
          style={{
            position: 'fixed',
            inset: 0,
            zIndex: 150,
            display: 'grid',
            placeItems: 'center',
            backgroundColor: 'var(--bg-primary)',
            pointerEvents: 'none',
          }}
        >
          <motion.div
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0.96, opacity: 0 }}
            transition={{ duration: 0.35 }}
            style={{
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              gap: '0.75rem',
            }}
          >
            <MonogramLogo size={58} animate />
            <span
              className="font-mono"
              style={{
                fontSize: '0.72rem',
                letterSpacing: '0.2em',
                color: 'var(--text-secondary)',
                textTransform: 'uppercase',
              }}
            >
              AJAY RAO // PORTFOLIO
            </span>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
