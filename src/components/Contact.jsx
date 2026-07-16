import { useState, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Send, Check, AlertCircle } from 'lucide-react';
import ScrollReveal from './ScrollReveal';

function FloatingInput({ label, type = 'text', name, required = true, isTextarea = false }) {
  const [focused, setFocused] = useState(false);
  const [hasValue, setHasValue] = useState(false);
  const [error, setError] = useState(false);
  const inputRef = useRef(null);

  const isActive = focused || hasValue;
  const Tag = isTextarea ? 'textarea' : 'input';

  return (
    <div style={{ position: 'relative', marginBottom: '1.75rem' }}>
      {/* Floating label */}
      <label
        htmlFor={name}
        style={{
          position: 'absolute',
          left: 0,
          top: isActive ? '-0.6rem' : isTextarea ? '0.75rem' : '0.75rem',
          fontSize: isActive ? '0.7rem' : '0.9rem',
          color: error ? '#c0392b' : isActive ? 'var(--accent)' : 'var(--text-secondary)',
          fontWeight: isActive ? 500 : 400,
          letterSpacing: isActive ? '0.05em' : '0',
          transition: 'all 0.3s var(--ease-out-expo)',
          pointerEvents: 'none',
          textTransform: isActive ? 'uppercase' : 'none',
        }}
      >
        {label}
      </label>

      <Tag
        ref={inputRef}
        id={name}
        name={name}
        type={type}
        required={required}
        rows={isTextarea ? 4 : undefined}
        onFocus={() => { setFocused(true); setError(false); }}
        onBlur={(e) => {
          setFocused(false);
          setHasValue(e.target.value.length > 0);
          if (required && !e.target.value.trim()) setError(true);
        }}
        onChange={(e) => {
          setHasValue(e.target.value.length > 0);
          if (error && e.target.value.trim()) setError(false);
        }}
        style={{
          width: '100%',
          padding: '0.75rem 0',
          fontSize: '0.95rem',
          fontFamily: 'var(--font-body)',
          color: 'var(--text-primary)',
          backgroundColor: 'transparent',
          border: 'none',
          borderBottom: `1px solid ${error ? '#c0392b' : focused ? 'var(--accent)' : 'var(--border)'}`,
          outline: 'none',
          resize: isTextarea ? 'vertical' : 'none',
          transition: 'border-color 0.3s ease',
        }}
      />

      {/* Focus underline animation */}
      <div
        style={{
          position: 'absolute',
          bottom: 0,
          left: 0,
          width: focused ? '100%' : '0%',
          height: '2px',
          backgroundColor: error ? '#c0392b' : 'var(--accent)',
          transition: 'width 0.4s var(--ease-out-expo)',
        }}
      />

      {error && (
        <motion.span
          initial={{ opacity: 0, y: -5 }}
          animate={{ opacity: 1, y: 0 }}
          style={{
            fontSize: '0.7rem',
            color: '#c0392b',
            marginTop: '0.35rem',
            display: 'flex',
            alignItems: 'center',
            gap: '0.25rem',
          }}
        >
          <AlertCircle size={12} /> This field is required
        </motion.span>
      )}
    </div>
  );
}

export default function Contact() {
  const [submitted, setSubmitted] = useState(false);
  const formRef = useRef(null);

  /* DEMO BEHAVIOR: This form does not send data anywhere.
     On submit, it shows a success animation.
     In production, you would wire this to an API endpoint. */
  const handleSubmit = (e) => {
    e.preventDefault();
    const form = formRef.current;
    if (!form.checkValidity()) {
      // Trigger native validation + gentle shake
      form.reportValidity();
      return;
    }
    setSubmitted(true);
  };

  return (
    <section
      id="contact"
      className="section-padding"
      style={{ backgroundColor: 'var(--bg-primary)' }}
    >
      <div className="section-container" style={{ maxWidth: '640px', textAlign: 'center' }}>
        {/* Big closing CTA */}
        <ScrollReveal>
          <h2
            style={{
              fontSize: 'clamp(2rem, 4.5vw, 3.25rem)',
              lineHeight: 1.2,
              marginBottom: '1.25rem',
            }}
          >
            Let's build something<br />beautiful together
          </h2>
        </ScrollReveal>

        <ScrollReveal delay={0.1}>
          <p style={{ marginBottom: '3rem', maxWidth: '440px', margin: '0 auto 3rem' }}>
            Ready to elevate your digital presence? Tell us about your project and
            we'll start the conversation.
          </p>
        </ScrollReveal>

        {/* Form / Success state */}
        <AnimatePresence mode="wait">
          {!submitted ? (
            <ScrollReveal delay={0.2} key="form">
              <form
                ref={formRef}
                onSubmit={handleSubmit}
                noValidate
                style={{ textAlign: 'left' }}
              >
                <div
                  style={{
                    display: 'grid',
                    gridTemplateColumns: '1fr 1fr',
                    gap: '0 2rem',
                  }}
                  className="form-grid"
                >
                  <FloatingInput label="Your Name" name="name" />
                  <FloatingInput label="Email Address" name="email" type="email" />
                </div>
                <FloatingInput label="Company / Brand" name="company" required={false} />
                <FloatingInput label="Tell us about your project" name="message" isTextarea />

                <div style={{ textAlign: 'center', marginTop: '1rem' }}>
                  <motion.button
                    type="submit"
                    whileHover={{ scale: 1.03 }}
                    whileTap={{ scale: 0.97 }}
                    style={{
                      display: 'inline-flex',
                      alignItems: 'center',
                      gap: '0.5rem',
                      padding: '0.85rem 2.5rem',
                      backgroundColor: 'var(--accent)',
                      color: '#fff',
                      fontFamily: 'var(--font-body)',
                      fontSize: '0.9rem',
                      fontWeight: 500,
                      border: 'none',
                      borderRadius: '100px',
                      cursor: 'pointer',
                      letterSpacing: '0.02em',
                    }}
                  >
                    Send Message
                    <Send size={16} />
                  </motion.button>
                </div>
              </form>
            </ScrollReveal>
          ) : (
            <motion.div
              key="success"
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
              style={{
                padding: '3rem 2rem',
                textAlign: 'center',
              }}
            >
              <motion.div
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ delay: 0.2, type: 'spring', stiffness: 300, damping: 20 }}
                style={{
                  width: '64px',
                  height: '64px',
                  borderRadius: '50%',
                  backgroundColor: 'color-mix(in srgb, var(--accent-secondary) 15%, transparent)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  margin: '0 auto 1.5rem',
                }}
              >
                <Check size={28} style={{ color: 'var(--accent-secondary)' }} />
              </motion.div>
              <h3 style={{ marginBottom: '0.75rem' }}>Message Received</h3>
              <p style={{ fontSize: '0.9rem' }}>
                Thank you for reaching out. We'll be in touch within 24 hours.
              </p>
              <p
                style={{
                  fontSize: '0.75rem',
                  color: 'var(--text-secondary)',
                  marginTop: '1.5rem',
                  fontStyle: 'italic',
                  opacity: 0.7,
                }}
              >
                (This is a demo — no data was sent)
              </p>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      <style>{`
        @media (max-width: 600px) {
          .form-grid {
            grid-template-columns: 1fr !important;
          }
        }
      `}</style>
    </section>
  );
}
