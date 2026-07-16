import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';

/**
 * A reusable scroll-reveal wrapper.
 * Elements fade + rise gently into view using IntersectionObserver (via Framer Motion whileInView).
 */
export default function ScrollReveal({
  children,
  delay = 0,
  y = 20,
  duration = 0.7,
  once = true,
  className = '',
  style = {},
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once, margin: '-50px' }}
      transition={{
        duration,
        delay,
        ease: [0.22, 1, 0.36, 1],
      }}
      className={className}
      style={style}
    >
      {children}
    </motion.div>
  );
}
