import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, ArrowUpRight } from 'lucide-react';
import ScrollReveal from './ScrollReveal';

const projects = [
  {
    title: 'Meridian Wellness',
    category: 'Brand Identity & Web Design',
    description: 'A holistic wellness brand seeking a calm, premium digital presence. We crafted a visual identity rooted in natural tones and clean geometry, then brought it to life with an immersive Squarespace experience.',
    color: 'var(--accent)',
    bgGradient: 'linear-gradient(135deg, #B96B4E22, #B96B4E08)',
    image: '/project_wellness.png',
  },
  {
    title: 'Atelier Nomade',
    category: 'E-Commerce & Development',
    description: 'A curated homeware brand expanding online. We designed a browsing experience that mirrors the tactile quality of their physical shop — warm, unhurried, and deeply inviting.',
    color: 'var(--accent-secondary)',
    bgGradient: 'linear-gradient(135deg, #7C8B7222, #7C8B7208)',
    image: '/project_homeware.png',
  },
  {
    title: 'Verso Architecture',
    category: 'Portfolio & Interaction Design',
    description: "An architecture firm's portfolio reimagined. Bold photography, considered typography, and subtle scroll-driven reveals showcase each project with the gravity it deserves.",
    color: 'var(--highlight)',
    bgGradient: 'linear-gradient(135deg, #C9A24B22, #C9A24B08)',
    image: '/project_architecture.png',
  },
  {
    title: 'Sunloom Ceramics',
    category: 'Brand Strategy & Web Design',
    description: 'An artisan pottery studio finding its digital voice. We developed a brand system celebrating imperfection and craft, translated into a site as warm and textural as the work itself.',
    color: 'var(--accent)',
    bgGradient: 'linear-gradient(135deg, #B96B4E22, #B96B4E08)',
    image: '/project_ceramics.png',
  },
  {
    title: 'Canopy & Co.',
    category: 'Web Design & Development',
    description: 'A sustainable fashion consultancy ready for a refined web presence. Earthy palettes, elegant typography, and purposeful motion create a site that feels as intentional as their mission.',
    color: 'var(--accent-secondary)',
    bgGradient: 'linear-gradient(135deg, #7C8B7222, #7C8B7208)',
    image: '/project_fashion.png',
  },
  {
    title: 'Halcyon Interiors',
    category: 'Full Brand & Digital Experience',
    description: 'An interior design studio deserving of a digital experience as refined as their spaces. We delivered a complete brand overhaul and an immersive portfolio site that lets the work breathe.',
    color: 'var(--highlight)',
    bgGradient: 'linear-gradient(135deg, #C9A24B22, #C9A24B08)',
    image: '/project_interiors.png',
  },
];

function ProjectCard({ project, index, onClick }) {
  return (
    <ScrollReveal delay={index * 0.1}>
      <motion.div
        className="interactive"
        onClick={onClick}
        whileTap={{ scale: 0.98 }}
        style={{
          position: 'relative',
          borderRadius: '10px',
          overflow: 'hidden',
          cursor: 'pointer',
          aspectRatio: index % 3 === 0 ? '4/5' : '3/4',
          background: project.bgGradient,
          border: '1px solid var(--border)',
        }}
      >
        <img
          src={project.image}
          alt={project.title}
          style={{
            width: '100%',
            height: '100%',
            objectFit: 'cover',
            transition: 'transform 0.5s var(--ease-out-expo)',
          }}
          className="project-card-image"
        />

        {/* Hover overlay */}
        <motion.div
          initial={{ opacity: 0 }}
          whileHover={{ opacity: 1 }}
          transition={{ duration: 0.3 }}
          style={{
            position: 'absolute',
            inset: 0,
            background: 'linear-gradient(to top, rgba(0,0,0,0.6) 0%, rgba(0,0,0,0.1) 60%, transparent 100%)',
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'flex-end',
            padding: 'clamp(1.25rem, 3vw, 2rem)',
          }}
        >
          <div
            style={{
              fontFamily: 'var(--font-display)',
              fontSize: 'clamp(1.1rem, 2vw, 1.4rem)',
              fontWeight: 400,
              color: '#F2EFEA',
              marginBottom: '0.35rem',
            }}
          >
            {project.title}
          </div>
          <div
            style={{
              fontSize: '0.8rem',
              color: 'rgba(242, 239, 234, 0.7)',
              display: 'flex',
              alignItems: 'center',
              gap: '0.35rem',
            }}
          >
            {project.category}
            <ArrowUpRight size={14} />
          </div>
        </motion.div>
      </motion.div>
    </ScrollReveal>
  );
}

function ProjectModal({ project, onClose }) {
  if (!project) return null;

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.3 }}
      onClick={onClose}
      style={{
        position: 'fixed',
        inset: 0,
        zIndex: 10000,
        backgroundColor: 'rgba(0,0,0,0.5)',
        backdropFilter: 'blur(8px)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        padding: '2rem',
      }}
    >
      <motion.div
        initial={{ opacity: 0, scale: 0.95, y: 20 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.95, y: 20 }}
        transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
        onClick={(e) => e.stopPropagation()}
        style={{
          backgroundColor: 'var(--surface)',
          borderRadius: '12px',
          maxWidth: '640px',
          width: '100%',
          maxHeight: '80vh',
          overflow: 'auto',
          border: '1px solid var(--border)',
        }}
      >
        {/* Modal hero */}
        <div
          style={{
            height: '240px',
            background: project.bgGradient,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            position: 'relative',
          }}
        >
          <img
            src={project.image}
            alt={project.title}
            style={{
              width: '100%',
              height: '100%',
              objectFit: 'cover',
            }}
          />
          <button
            onClick={onClose}
            aria-label="Close"
            style={{
              position: 'absolute',
              top: '1rem',
              right: '1rem',
              width: '36px',
              height: '36px',
              borderRadius: '50%',
              border: 'none',
              backgroundColor: 'rgba(0,0,0,0.2)',
              color: '#fff',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              cursor: 'pointer',
            }}
          >
            <X size={18} />
          </button>
        </div>

        {/* Modal content */}
        <div style={{ padding: 'clamp(1.5rem, 4vw, 2.5rem)' }}>
          <span
            style={{
              fontSize: '0.75rem',
              fontWeight: 500,
              letterSpacing: '0.12em',
              textTransform: 'uppercase',
              color: 'var(--accent)',
            }}
          >
            {project.category}
          </span>
          <h3
            style={{
              fontSize: 'clamp(1.5rem, 3vw, 2rem)',
              marginTop: '0.5rem',
              marginBottom: '1rem',
            }}
          >
            {project.title}
          </h3>
          <p style={{ marginBottom: '1.5rem' }}>{project.description}</p>
          <div style={{ display: 'flex', gap: '0.75rem', flexWrap: 'wrap' }}>
            {['Brand Strategy', 'Visual Design', 'Development', 'Launch Support'].map(tag => (
              <span
                key={tag}
                style={{
                  fontSize: '0.75rem',
                  padding: '0.35rem 0.85rem',
                  borderRadius: '100px',
                  border: '1px solid var(--border)',
                  color: 'var(--text-secondary)',
                }}
              >
                {tag}
              </span>
            ))}
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
}

export default function Portfolio() {
  const [selected, setSelected] = useState(null);

  return (
    <section id="work" className="section-padding" style={{ backgroundColor: 'var(--bg-secondary)' }}>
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
              Selected Work
            </span>
          </ScrollReveal>
          <ScrollReveal delay={0.1}>
            <h2 style={{ marginBottom: '1rem' }}>Projects we're proud of</h2>
          </ScrollReveal>
          <ScrollReveal delay={0.2}>
            <p>
              A curated selection of recent work across branding, web design, and
              digital strategy.
            </p>
          </ScrollReveal>
        </div>

        {/* Masonry-like grid */}
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(3, 1fr)',
            gap: '1.5rem',
          }}
          className="portfolio-grid"
        >
          {projects.map((project, i) => (
            <ProjectCard
              key={project.title}
              project={project}
              index={i}
              onClick={() => setSelected(project)}
            />
          ))}
        </div>
      </div>

      <AnimatePresence>
        {selected && (
          <ProjectModal project={selected} onClose={() => setSelected(null)} />
        )}
      </AnimatePresence>

      <style>{`
        @media (max-width: 1024px) {
          .portfolio-grid {
            grid-template-columns: repeat(2, 1fr) !important;
          }
        }
        @media (max-width: 600px) {
          .portfolio-grid {
            grid-template-columns: 1fr !important;
          }
        }
      `}</style>
    </section>
  );
}
