import { motion, useTransform } from 'framer-motion'; // eslint-disable-line no-unused-vars

export default function ParallaxLayer({ depth, pointer, children, className = '' }) {
  const x = useTransform(pointer.x, (value) => value * depth);
  const y = useTransform(pointer.y, (value) => value * depth * 0.55);
  return <motion.g className={className} style={{ x, y }}>{children}</motion.g>;
}
