import { motion, useReducedMotion } from 'framer-motion'; // eslint-disable-line no-unused-vars

export default function Lamp() {
  const reduce = useReducedMotion();
  return <g className="desk-lamp" aria-label="A glowing desk lamp" transform="translate(-90 0)">
    <motion.ellipse cx="1134" cy="548" rx="170" ry="140" fill="url(#lamp-glow)" animate={reduce ? { opacity: 0.72 } : { opacity: [0.58, 0.72, 0.63, 0.74, 0.6] }} transition={{ duration: 4.6, repeat: Infinity, ease: 'easeInOut' }} />
    <path d="M1074 612h134l-20-17h-94z" fill="var(--structure)" />
    <path d="m1137 595 13-104 78-31" fill="none" stroke="var(--structure)" strokeWidth="13" strokeLinecap="round" strokeLinejoin="round" />
    <circle cx="1150" cy="491" r="10" fill="var(--accent)" stroke="var(--structure)" strokeWidth="4" />
    <path d="M1195 465q44-49 100-8l-28 64h-67z" fill="var(--accent-soft)" stroke="var(--structure)" strokeWidth="6" strokeLinejoin="round" />
    <path d="M1214 516h68" stroke="var(--structure)" strokeWidth="6" strokeLinecap="round" />
  </g>;
}
