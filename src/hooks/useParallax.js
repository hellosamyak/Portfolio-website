import { useCallback } from 'react';
import { useMotionValue, useReducedMotion } from 'framer-motion';

export default function useParallax() {
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const reduceMotion = useReducedMotion();
  const onPointerMove = useCallback((event) => {
    if (reduceMotion || event.pointerType === 'touch') return;
    const bounds = event.currentTarget.getBoundingClientRect();
    const horizontal = ((event.clientX - bounds.left) / bounds.width) * 2 - 1;
    const vertical = ((event.clientY - bounds.top) / bounds.height) * 2 - 1;
    x.set(-horizontal);
    y.set(-vertical);
  }, [reduceMotion, x, y]);
  const reset = useCallback(() => { x.set(0); y.set(0); }, [x, y]);
  return { x, y, onPointerMove, onPointerLeave: reset, reduceMotion };
}
