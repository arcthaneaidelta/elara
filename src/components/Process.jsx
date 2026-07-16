import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { Search, PenTool, Code2, Rocket, HeartHandshake } from 'lucide-react';
import ScrollReveal from './ScrollReveal';

const steps = [
  {
    icon: Search,
    title: 'Discover',
    description:
      "We begin by listening deeply — understanding your brand, your audience, and the problem we're solving together.",
  },
  {
    icon: PenTool,
    title: 'Design',
    description:
      'Strategy becomes visual. We explore concepts, refine direction, and craft every detail with purpose.',
  },
  {
    icon: Code2,
    title: 'Build',
    description:
      'Clean, responsive, performant development — translating design into a living digital experience.',
  },
  {
    icon: Rocket,
    title: 'Launch',
    description:
      "Thorough testing, final polish, and a confident launch. We're there at every step until you're live.",
  },
  {
    icon: HeartHandshake,
    title: 'Support',
    description:
      "The relationship doesn't end at launch. We provide ongoing support, refinement, and growth guidance.",
  },
];

function TimelineStep({ step, index, total }) {
  const Icon = step.icon;
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start 0.85', 'start 0.4'],
  });

  const lineHeight = useTransform(scrollYProgress, [0, 1], ['0%', '100%']);

  return (
    <div
      ref={ref}
      style={{
        display: 'flex',
        gap: 'clamp(1.5rem, 3vw, 2.5rem)',
        position: 'relative',
        paddingBottom: index < total - 1 ? 'clamp(2.5rem, 5vw, 4rem)' : '0',
      }}
    >
      {/* Timeline line + dot */}
      <div
        style={{
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          flexShrink: 0,
          width: '48px',
        }}
      >
        {/* Dot */}
        <ScrollReveal delay={index * 0.1}>
          <div
            style={{
              width: '48px',
              height: '48px',
              borderRadius: '50%',
              border: '1px solid var(--border)',
              backgroundColor: 'var(--surface)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              flexShrink: 0,
              position: 'relative',
              zIndex: 2,
            }}
          >
            <Icon size={20} style={{ color: 'var(--accent)' }} strokeWidth={1.5} />
          </div>
        </ScrollReveal>

        {/* Connecting line (SVG draw-in) */}
        {index < total - 1 && (
          <div
            style={{
              flex: 1,
              width: '1px',
              backgroundColor: 'var(--border)',
              position: 'relative',
              marginTop: '0.5rem',
              overflow: 'hidden',
            }}
          >
            <motion.div
              style={{
                width: '100%',
                height: lineHeight,
                backgroundColor: 'var(--accent)',
                position: 'absolute',
                top: 0,
              }}
            />
          </div>
        )}
      </div>

      {/* Content */}
      <div style={{ paddingTop: '0.5rem', flex: 1 }}>
        <ScrollReveal delay={index * 0.1 + 0.05}>
          <span
            style={{
              fontSize: '0.7rem',
              fontWeight: 500,
              letterSpacing: '0.15em',
              textTransform: 'uppercase',
              color: 'var(--accent)',
              display: 'block',
              marginBottom: '0.5rem',
            }}
          >
            Step {String(index + 1).padStart(2, '0')}
          </span>
          <h3
            style={{
              fontSize: 'clamp(1.25rem, 2vw, 1.5rem)',
              fontWeight: 400,
              marginBottom: '0.75rem',
            }}
          >
            {step.title}
          </h3>
          <p style={{ fontSize: '0.9rem', maxWidth: '420px' }}>
            {step.description}
          </p>
        </ScrollReveal>
      </div>
    </div>
  );
}

export default function Process() {
  return (
    <section id="process" className="section-padding" style={{ backgroundColor: 'var(--bg-secondary)' }}>
      <div className="section-container" style={{ maxWidth: '720px' }}>
        {/* Header */}
        <div style={{ textAlign: 'center', marginBottom: '4rem' }}>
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
              Our Process
            </span>
          </ScrollReveal>
          <ScrollReveal delay={0.1}>
            <h2 style={{ marginBottom: '1rem' }}>How we work</h2>
          </ScrollReveal>
          <ScrollReveal delay={0.2}>
            <p style={{ maxWidth: '480px', margin: '0 auto' }}>
              A transparent, collaborative process designed to deliver exceptional
              outcomes — every time.
            </p>
          </ScrollReveal>
        </div>

        {/* Timeline */}
        <div>
          {steps.map((step, i) => (
            <TimelineStep key={step.title} step={step} index={i} total={steps.length} />
          ))}
        </div>
      </div>
    </section>
  );
}
