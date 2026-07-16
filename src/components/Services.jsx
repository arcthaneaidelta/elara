import { motion } from 'framer-motion';
import { Palette, Code2, Layout, Sparkles, LineChart } from 'lucide-react';
import ScrollReveal from './ScrollReveal';

const services = [
  {
    icon: Palette,
    title: 'Brand Identity',
    description:
      'Visual systems that resonate. We build cohesive brand identities — from color palettes and typography to comprehensive style guides that unify your presence.',
  },
  {
    icon: Layout,
    title: 'Web Design',
    description:
      "Pixel-considered interfaces that balance beauty and usability. Every layout decision serves both your brand narrative and your visitor's intuition.",
  },
  {
    icon: Code2,
    title: 'Development',
    description:
      'Clean, performant builds on modern platforms. We translate design vision into responsive, accessible experiences — whether Squarespace, Webflow, or custom code.',
  },
  {
    icon: Sparkles,
    title: 'Motion & Interaction',
    description:
      'Thoughtful micro-interactions and scroll-driven animations that make your site feel alive, without ever distracting from the content.',
  },
  {
    icon: LineChart,
    title: 'Strategy & Growth',
    description:
      'Data-informed design decisions. We structure content, optimize conversion paths, and build experiences that serve both your audience and your goals.',
  },
];

function ServiceCard({ service, index }) {
  const Icon = service.icon;

  return (
    <ScrollReveal delay={index * 0.1}>
      <motion.div
        whileHover={{ y: -6 }}
        transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
        style={{
          padding: 'clamp(1.5rem, 3vw, 2.5rem)',
          backgroundColor: 'var(--surface)',
          borderRadius: '10px',
          border: '1px solid var(--border)',
          height: '100%',
          cursor: 'default',
          transition: 'box-shadow 0.35s ease',
        }}
        onMouseEnter={(e) => {
          e.currentTarget.style.boxShadow = '0 12px 40px -12px rgba(0,0,0,0.08)';
        }}
        onMouseLeave={(e) => {
          e.currentTarget.style.boxShadow = 'none';
        }}
      >
        <motion.div
          whileHover={{ scale: 1.1, rotate: 5 }}
          transition={{ duration: 0.3 }}
          style={{
            width: '48px',
            height: '48px',
            borderRadius: '12px',
            backgroundColor: 'color-mix(in srgb, var(--accent) 10%, transparent)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            marginBottom: '1.25rem',
          }}
        >
          <Icon size={22} style={{ color: 'var(--accent)' }} strokeWidth={1.5} />
        </motion.div>

        <h3
          style={{
            fontSize: '1.2rem',
            fontWeight: 400,
            marginBottom: '0.75rem',
            letterSpacing: '-0.01em',
          }}
        >
          {service.title}
        </h3>

        <p style={{ fontSize: '0.9rem', lineHeight: 1.7 }}>
          {service.description}
        </p>
      </motion.div>
    </ScrollReveal>
  );
}

export default function Services() {
  return (
    <section id="services" className="section-padding" style={{ backgroundColor: 'var(--bg-primary)' }}>
      <div className="section-container">
        {/* Header */}
        <div style={{ textAlign: 'center', maxWidth: '600px', margin: '0 auto 4rem' }}>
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
              Services
            </span>
          </ScrollReveal>

          <ScrollReveal delay={0.1}>
            <h2 style={{ marginBottom: '1rem' }}>What we bring to every project</h2>
          </ScrollReveal>

          <ScrollReveal delay={0.2}>
            <p>
              End-to-end creative services — from initial strategy through final
              launch — each shaped by a commitment to quality and attention to detail.
            </p>
          </ScrollReveal>
        </div>

        {/* Cards Grid */}
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
            gap: '1.5rem',
          }}
        >
          {services.map((service, i) => (
            <ServiceCard key={service.title} service={service} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}
