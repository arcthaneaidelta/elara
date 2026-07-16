import { useRef } from 'react';
import { motion, useScroll, useTransform, useInView } from 'framer-motion';
import ScrollReveal from './ScrollReveal';

function AnimatedCounter({ target, suffix = '', duration = 2 }) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });
  
  return (
    <span ref={ref}>
      {isInView ? (
        <motion.span
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
        >
          <CountUp target={target} duration={duration} />
          {suffix}
        </motion.span>
      ) : (
        <span>0{suffix}</span>
      )}
    </span>
  );
}

function CountUp({ target, duration }) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true });

  return (
    <motion.span
      ref={ref}
      initial={0}
      animate={isInView ? 1 : 0}
      transition={{ duration }}
      onUpdate={(v) => {
        if (ref.current) {
          ref.current.textContent = Math.round(v * target);
        }
      }}
    >
      0
    </motion.span>
  );
}

const stats = [
  { value: 12, suffix: '+', label: 'Years of Experience' },
  { value: 200, suffix: '+', label: 'Projects Delivered' },
  { value: 40, suffix: '+', label: 'Happy Clients' },
];

export default function About() {
  const sectionRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start end', 'end start'],
  });
  const imageY = useTransform(scrollYProgress, [0, 1], [40, -40]);

  return (
    <section
      id="about"
      ref={sectionRef}
      className="section-padding"
      style={{ backgroundColor: 'var(--bg-secondary)' }}
    >
      <div
        className="section-container"
        style={{
          display: 'grid',
          gridTemplateColumns: '1fr 1fr',
          gap: 'clamp(2rem, 5vw, 5rem)',
          alignItems: 'center',
        }}
      >
        {/* Text side */}
        <div>
          <ScrollReveal>
            <span
              style={{
                display: 'inline-block',
                fontSize: '0.75rem',
                fontWeight: 500,
                letterSpacing: '0.15em',
                textTransform: 'uppercase',
                color: 'var(--accent)',
                marginBottom: '1.25rem',
              }}
            >
              About Us
            </span>
          </ScrollReveal>

          <ScrollReveal delay={0.1}>
            <h2 style={{ marginBottom: '1.5rem' }}>
              Where strategy meets<br />refined execution
            </h2>
          </ScrollReveal>

          <ScrollReveal delay={0.2}>
            <p style={{ marginBottom: '1.5rem' }}>
              We are a boutique creative studio specializing in brand-driven digital
              experiences. Every project begins with deep understanding — of your
              audience, your goals, and the subtle details that separate good design
              from great design.
            </p>
          </ScrollReveal>

          <ScrollReveal delay={0.3}>
            <p>
              Our approach is intentional and unhurried. We don't chase trends — we
              craft timeless solutions that grow with your brand, built on a
              foundation of strategic thinking and meticulous craft.
            </p>
          </ScrollReveal>

          {/* Stats */}
          <ScrollReveal delay={0.4}>
            <div
              style={{
                display: 'flex',
                gap: 'clamp(1.5rem, 3vw, 3rem)',
                marginTop: '2.5rem',
                paddingTop: '2rem',
                borderTop: '1px solid var(--border)',
              }}
            >
              {stats.map((stat) => (
                <div key={stat.label}>
                  <div
                    style={{
                      fontFamily: 'var(--font-display)',
                      fontSize: 'clamp(1.75rem, 3vw, 2.5rem)',
                      fontWeight: 300,
                      color: 'var(--text-primary)',
                      lineHeight: 1.2,
                    }}
                  >
                    <AnimatedCounter target={stat.value} suffix={stat.suffix} />
                  </div>
                  <div
                    style={{
                      fontSize: '0.8rem',
                      color: 'var(--text-secondary)',
                      marginTop: '0.25rem',
                    }}
                  >
                    {stat.label}
                  </div>
                </div>
              ))}
            </div>
          </ScrollReveal>
        </div>

        {/* Image side with parallax */}
        <ScrollReveal delay={0.2}>
          <motion.div
            style={{
              y: imageY,
              position: 'relative',
              borderRadius: '8px',
              overflow: 'hidden',
              aspectRatio: '4/5',
              backgroundColor: 'var(--surface)',
            }}
          >
            <img
              src="/about_studio.png"
              alt="Elara Creative Studio Workspace"
              style={{
                width: '100%',
                height: '100%',
                objectFit: 'cover',
                filter: 'grayscale(15%) sepia(10%) contrast(95%)',
                opacity: 0.9,
              }}
            />
            {/* Subtle border */}
            <div
              style={{
                position: 'absolute',
                inset: 0,
                borderRadius: '8px',
                border: '1px solid var(--border)',
                pointerEvents: 'none',
              }}
            />
          </motion.div>
        </ScrollReveal>
      </div>

      <style>{`
        @media (max-width: 768px) {
          #about .section-container {
            grid-template-columns: 1fr !important;
          }
        }
      `}</style>
    </section>
  );
}
