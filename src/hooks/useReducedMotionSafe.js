import { useEffect, useState } from 'react';

export function useReducedMotionSafe() {
  const [reduced, setReduced] = useState(false);
  const [isTouch, setIsTouch] = useState(false);

  useEffect(() => {
    const motionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    const pointerQuery = window.matchMedia('(pointer: coarse)');

    const sync = () => {
      setReduced(motionQuery.matches);
      setIsTouch(pointerQuery.matches);
    };

    sync();
    motionQuery.addEventListener('change', sync);
    pointerQuery.addEventListener('change', sync);
    return () => {
      motionQuery.removeEventListener('change', sync);
      pointerQuery.removeEventListener('change', sync);
    };
  }, []);

  return { reduced, isTouch };
}
