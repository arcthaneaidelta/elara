import { useState, useEffect, useCallback, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Quote } from 'lucide-react';
import ScrollReveal from './ScrollReveal';

const testimonials = [
  {
    quote:
      "Working with this team felt less like a transaction and more like a creative partnership. They took our vague ideas and shaped them into something far more refined than we imagined.",
    name: 'Sarah Lindström',
    role: 'Founder, Meridian Wellness',
  },
  {
    quote:
      "The attention to detail was remarkable. Every micro-interaction, every typographic choice — it all felt intentional. Our site finally reflects the quality of our work.",
    name: 'James Okafor',
    role: 'Principal, Verso Architecture',
  },
  {
    quote:
      "They didn't just build us a website — they gave us a digital presence that actually represents who we are. The response from our clients has been overwhelmingly positive.",
    name: 'Mei Chen',
    role: 'Co-founder, Canopy & Co.',
  },
  {
    quote:
      "From the initial concept to launch, the process was seamless. They listened, they iterated, and they delivered something truly beautiful. Couldn't be happier.",
    name: 'Tom Adeyemi',
    role: 'Creative Director, Halcyon Interiors',
  },
];

export default function Testimonials() {
  const [current, setCurrent] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const intervalRef = useRef(null);

  const next = useCallback(() => {
    setCurrent((prev) => (prev + 1) % testimonials.length);
  }, []);

  useEffect(() => {
    if (isPaused) return;
    intervalRef.current = setInterval(next, 5000);
    return () => clearInterval(intervalRef.current);
  }, [isPaused, next]);

  const t = testimonials[current];

  return (
    <section
      className="section-padding"
      style={{ backgroundColor: 'var(--bg-primary)' }}
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
    >
      <div className="section-container" style={{ maxWidth: '800px', textAlign: 'center' }}>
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
            Testimonials
          </span>
        </ScrollReveal>

        <ScrollReveal delay={0.1}>
          <h2 style={{ marginBottom: '3rem' }}>What our clients say</h2>
        </ScrollReveal>

        {/* Quote icon */}
        <ScrollReveal delay={0.2}>
          <div style={{ marginBottom: '2rem' }}>
            <Quote
              size={40}
              style={{ color: 'var(--accent)', opacity: 0.25 }}
              strokeWidth={1}
            />
          </div>
        </ScrollReveal>

        {/* Testimonial content */}
        <div style={{ minHeight: '200px', position: 'relative' }}>
          <AnimatePresence mode="wait">
            <motion.div
              key={current}
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
            >
              <p
                style={{
                  fontFamily: 'var(--font-display)',
                  fontSize: 'clamp(1.1rem, 2vw, 1.35rem)',
                  fontWeight: 300,
                  fontStyle: 'italic',
                  lineHeight: 1.8,
                  color: 'var(--text-primary)',
                  marginBottom: '2rem',
                }}
              >
                "{t.quote}"
              </p>

              <div>
                <div
                  style={{
                    fontSize: '0.95rem',
                    fontWeight: 500,
                    color: 'var(--text-primary)',
                    marginBottom: '0.2rem',
                  }}
                >
                  {t.name}
                </div>
                <div style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                  {t.role}
                </div>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Dot indicators */}
        <div
          style={{
            display: 'flex',
            gap: '0.5rem',
            justifyContent: 'center',
            marginTop: '2.5rem',
          }}
        >
          {testimonials.map((_, i) => (
            <button
              key={i}
              onClick={() => setCurrent(i)}
              aria-label={`Go to testimonial ${i + 1}`}
              style={{
                width: i === current ? '28px' : '8px',
                height: '8px',
                borderRadius: '100px',
                border: 'none',
                backgroundColor: i === current ? 'var(--accent)' : 'var(--border)',
                cursor: 'pointer',
                transition: 'all 0.4s var(--ease-out-expo)',
                padding: 0,
              }}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
