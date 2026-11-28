import { motion, useReducedMotion } from 'framer-motion'; // eslint-disable-line no-unused-vars

export default function ZigzagArrow({ alreadySeen = false }) {
  const reduce = useReducedMotion();
  return <svg className="zigzag-arrow" viewBox="0 0 560 190" aria-hidden="true">
    <motion.path pathLength="1" strokeDasharray="1 1" d="M8 160c60-28 94-19 130-54l-17-16 52-7-18 47-8-17c-37 42-76 32-126 65m124-48c49-50 77-26 117-61l-15-14 48-8-16 43-9-15c-40 39-74 30-118 70m109-53c43-42 74-14 111-48l-13-13 47-8-13 43-10-15c-32 30-67 24-108 59" initial={reduce || alreadySeen ? { strokeDashoffset: 0 } : { strokeDashoffset: 1 }} animate={{ strokeDashoffset: 0 }} transition={{ duration: reduce || alreadySeen ? 0.01 : 1.25, delay: reduce || alreadySeen ? 0 : 0.3, ease: 'easeOut' }} />
  </svg>;
}
