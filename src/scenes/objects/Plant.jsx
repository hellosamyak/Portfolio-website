import { motion, useReducedMotion } from 'framer-motion'; // eslint-disable-line no-unused-vars

export default function Plant() {
  const reduce = useReducedMotion();
  return <g className="room-plant" aria-label="A leafy plant beside the desk">
    <path d="M393 695h144l-16 116q-55 35-112 0z" fill="var(--door)" stroke="var(--structure)" strokeWidth="6" />
    <path d="M399 718h132" stroke="var(--accent-soft)" strokeWidth="8" />
    <motion.g style={{ transformOrigin: '464px 700px' }} animate={reduce ? { rotate: 0 } : { rotate: [0, 1.3, 0, -1.3, 0] }} transition={{ duration: 6.2, repeat: Infinity, ease: 'easeInOut' }}>
      <path d="M465 707V550m0 94q-55-18-72-70m72 27q44-18 65-61m-65 13q-35-24-39-64m39 123q44-8 62-41" fill="none" stroke="var(--structure)" strokeWidth="8" strokeLinecap="round" />
      <path d="M394 632q-49-16-38-58 43 0 51 44zm69-51q2-50 47-52 8 41-36 59zm-26-35q-44-26-23-66 37 16 29 58zm53 63q27-42 64-21-10 40-54 39z" fill="var(--accent-soft)" stroke="var(--structure)" strokeWidth="5" strokeLinejoin="round" />
      <path d="M392 620q-24-17-22-34m104 3q21-19 33-31m-64-16q-10-23-6-39m76 95q20-14 31-12" fill="none" stroke="var(--ink)" strokeWidth="3" opacity=".42" />
    </motion.g>
  </g>;
}
