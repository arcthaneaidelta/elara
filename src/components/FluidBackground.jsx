import { useRef, useEffect } from 'react';
import { useTheme } from '../hooks/useTheme';

/*
 * Generative particle flow field — organic, alive, mesmerizing.
 * Uses simplex-noise-inspired flow to drive hundreds of particles
 * with trails, creating a living, breathing visual backdrop.
 */

// Simple 2D noise implementation (value noise with smooth interpolation)
function createNoise() {
  const perm = new Uint8Array(512);
  const grad = new Float32Array(512 * 2);
  for (let i = 0; i < 256; i++) {
    perm[i] = i;
  }
  // Fisher-Yates shuffle
  for (let i = 255; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [perm[i], perm[j]] = [perm[j], perm[i]];
  }
  for (let i = 0; i < 256; i++) {
    perm[i + 256] = perm[i];
    const angle = (perm[i] / 256) * Math.PI * 2;
    grad[i * 2] = Math.cos(angle);
    grad[i * 2 + 1] = Math.sin(angle);
    grad[(i + 256) * 2] = grad[i * 2];
    grad[(i + 256) * 2 + 1] = grad[i * 2 + 1];
  }

  function fade(t) {
    return t * t * t * (t * (t * 6 - 15) + 10);
  }

  function lerp(a, b, t) {
    return a + t * (b - a);
  }

  function dot2(ix, iy, x, y) {
    const idx = perm[perm[ix & 255] + (iy & 255)];
    return grad[idx * 2] * x + grad[idx * 2 + 1] * y;
  }

  return function noise2D(x, y) {
    const xi = Math.floor(x);
    const yi = Math.floor(y);
    const xf = x - xi;
    const yf = y - yi;
    const u = fade(xf);
    const v = fade(yf);
    const n00 = dot2(xi, yi, xf, yf);
    const n10 = dot2(xi + 1, yi, xf - 1, yf);
    const n01 = dot2(xi, yi + 1, xf, yf - 1);
    const n11 = dot2(xi + 1, yi + 1, xf - 1, yf - 1);
    return lerp(lerp(n00, n10, u), lerp(n01, n11, u), v);
  };
}

export default function FluidBackground() {
  const canvasRef = useRef(null);
  const { theme } = useTheme();
  const animRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');

    // Check if mobile — reduce particles for performance
    const isMobile = window.innerWidth < 768;

    let width, height, dpr;
    const resize = () => {
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = width * dpr;
      canvas.height = height * dpr;
      canvas.style.width = width + 'px';
      canvas.style.height = height + 'px';
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize();
    window.addEventListener('resize', resize);

    const noise = createNoise();
    const PARTICLE_COUNT = isMobile ? 300 : 800;
    const NOISE_SCALE = 0.0025;
    const SPEED = 1.2;
    const TRAIL_ALPHA = isMobile ? 0.06 : 0.03; // Lower = longer trails

    // Color palettes
    const lightPalette = [
      [185, 107, 78],   // terracotta
      [124, 139, 114],  // sage
      [201, 162, 75],   // gold
      [170, 140, 120],  // warm brown
      [110, 106, 100],  // warm grey
    ];

    const darkPalette = [
      [212, 138, 108],  // terracotta bright
      [147, 161, 135],  // sage bright
      [217, 185, 104],  // gold bright
      [190, 160, 140],  // warm
      [169, 163, 153],  // warm grey bright
    ];

    const palette = theme === 'dark' ? darkPalette : lightPalette;
    const bgColor = theme === 'dark' ? 'rgba(27, 26, 24,' : 'rgba(250, 248, 245,';

    // Create particles
    const particles = [];
    for (let i = 0; i < PARTICLE_COUNT; i++) {
      const color = palette[Math.floor(Math.random() * palette.length)];
      particles.push({
        x: Math.random() * width,
        y: Math.random() * height,
        color,
        alpha: 0.15 + Math.random() * 0.5,
        size: 0.5 + Math.random() * 1.8,
        life: Math.random() * 400,
        maxLife: 300 + Math.random() * 300,
      });
    }

    function resetParticle(p) {
      p.x = Math.random() * width;
      p.y = Math.random() * height;
      p.life = 0;
      p.maxLife = 300 + Math.random() * 300;
      p.alpha = 0.15 + Math.random() * 0.5;
    }

    let time = 0;

    function draw() {
      time += 0.004;

      // Fade the canvas to create trails
      ctx.fillStyle = `${bgColor}${TRAIL_ALPHA})`;
      ctx.fillRect(0, 0, width, height);

      for (const p of particles) {
        // Get flow direction from noise
        const angle = noise(p.x * NOISE_SCALE, p.y * NOISE_SCALE + time) * Math.PI * 4;
        
        // Secondary noise layer for organic turbulence
        const angle2 = noise(p.x * NOISE_SCALE * 0.5 + 100, p.y * NOISE_SCALE * 0.5 + time * 0.7) * Math.PI * 2;

        p.x += (Math.cos(angle) * 0.7 + Math.cos(angle2) * 0.3) * SPEED;
        p.y += (Math.sin(angle) * 0.7 + Math.sin(angle2) * 0.3) * SPEED;
        p.life++;

        // Lifecycle fade
        const lifeFrac = p.life / p.maxLife;
        const fadeIn = Math.min(lifeFrac * 5, 1);
        const fadeOut = Math.max(1 - (lifeFrac - 0.8) * 5, 0);
        const opacity = p.alpha * fadeIn * (lifeFrac > 0.8 ? fadeOut : 1);

        // Draw particle
        const [r, g, b] = p.color;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(${r},${g},${b},${opacity})`;
        ctx.fill();

        // Reset if out of bounds or life expired
        if (p.x < -20 || p.x > width + 20 || p.y < -20 || p.y > height + 20 || p.life > p.maxLife) {
          resetParticle(p);
        }
      }

      // Draw a few larger, slower "orb" glows for depth
      for (let i = 0; i < 3; i++) {
        const ox = width * (0.25 + i * 0.25) + Math.sin(time * 0.3 + i * 2) * width * 0.08;
        const oy = height * (0.35 + (i % 2) * 0.3) + Math.cos(time * 0.25 + i) * height * 0.06;
        const radius = Math.max(width, height) * 0.18;
        const [r, g, b] = palette[i % palette.length];
        const grad = ctx.createRadialGradient(ox, oy, 0, ox, oy, radius);
        const a = theme === 'dark' ? 0.04 : 0.06;
        grad.addColorStop(0, `rgba(${r},${g},${b},${a})`);
        grad.addColorStop(0.5, `rgba(${r},${g},${b},${a * 0.3})`);
        grad.addColorStop(1, `rgba(${r},${g},${b},0)`);
        ctx.fillStyle = grad;
        ctx.fillRect(0, 0, width, height);
      }

      animRef.current = requestAnimationFrame(draw);
    }

    // Initial fill to prevent flash
    ctx.fillStyle = `${bgColor}1)`;
    ctx.fillRect(0, 0, width, height);

    animRef.current = requestAnimationFrame(draw);

    return () => {
      cancelAnimationFrame(animRef.current);
      window.removeEventListener('resize', resize);
    };
  }, [theme]);

  return (
    <canvas
      ref={canvasRef}
      style={{
        position: 'absolute',
        inset: 0,
        width: '100%',
        height: '100%',
        pointerEvents: 'none',
      }}
      aria-hidden="true"
    />
  );
}
