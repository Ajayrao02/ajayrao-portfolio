import { useEffect, useState } from 'react';
import { useReducedMotionSafe } from '../../hooks/useReducedMotionSafe';

export function AmbientSpotlight() {
  const { reduced, isTouch } = useReducedMotionSafe();
  const [pos, setPos] = useState({ x: -500, y: -500 });

  useEffect(() => {
    if (reduced || isTouch) return undefined;
    let rafId = 0;

    const onMove = (e) => {
      cancelAnimationFrame(rafId);
      rafId = requestAnimationFrame(() => {
        setPos({ x: e.clientX, y: e.clientY });
      });
    };

    window.addEventListener('pointermove', onMove, { passive: true });
    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('pointermove', onMove);
    };
  }, [reduced, isTouch]);

  if (reduced || isTouch) return null;

  return (
    <div
      aria-hidden="true"
      style={{
        position: 'fixed',
        inset: 0,
        pointerEvents: 'none',
        zIndex: 1,
        background: `radial-gradient(560px circle at ${pos.x}px ${pos.y}px, rgba(var(--accent-rgb), 0.055), transparent 65%)`,
      }}
    />
  );
}
