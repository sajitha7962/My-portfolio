import { useEffect, useRef, useState } from 'react';
import {
  AnimatePresence,
  motion,
  useMotionValue,
  useSpring,
  useTransform,
} from 'framer-motion';
import {
  ArrowRight,
  Code2,
  Download,
  Github,
  Linkedin,
  Mail,
} from 'lucide-react';

const ROLES = [
  'AI/ML Enthusiast',
  'Full Stack Developer',
  'Software Engineer',
];

const FLOATING_TECH = [
  { label: 'React.js', className: 'float-chip--1' },
  { label: 'Python · AI/ML', className: 'float-chip--2' },
  { label: 'Spring Boot', className: 'float-chip--3' },
  { label: 'Node.js', className: 'float-chip--4' },
];

/**
 * Lightweight interactive particle constellation on HTML5 Canvas.
 */
function HeroParticles() {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return undefined;

    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const ctx = canvas.getContext('2d');
    if (!ctx) return undefined;

    let animId = 0;
    let width = (canvas.width = canvas.offsetWidth);
    let height = (canvas.height = canvas.offsetHeight);
    const mouse = { x: -9999, y: -9999 };

    const count = window.innerWidth < 768 ? 22 : 42;
    const particles = Array.from({ length: count }, () => ({
      x: Math.random() * width,
      y: Math.random() * height,
      vx: (Math.random() - 0.5) * 0.45,
      vy: (Math.random() - 0.5) * 0.45,
      r: Math.random() * 1.8 + 1,
    }));

    function resize() {
      if (!canvas) return;
      width = canvas.width = canvas.offsetWidth;
      height = canvas.height = canvas.offsetHeight;
    }

    function onMouseMove(e) {
      const rect = canvas.getBoundingClientRect();
      mouse.x = e.clientX - rect.left;
      mouse.y = e.clientY - rect.top;
    }

    function draw() {
      ctx.clearRect(0, 0, width, height);

      for (let i = 0; i < particles.length; i += 1) {
        const p = particles[i];
        if (!prefersReduced) {
          p.x += p.vx;
          p.y += p.vy;
          if (p.x < 0 || p.x > width) p.vx *= -1;
          if (p.y < 0 || p.y > height) p.vy *= -1;
        }

        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fillStyle = 'rgba(91, 192, 190, 0.55)';
        ctx.fill();

        for (let j = i + 1; j < particles.length; j += 1) {
          const q = particles[j];
          const dx = p.x - q.x;
          const dy = p.y - q.y;
          const dist = Math.hypot(dx, dy);
          if (dist < 130) {
            ctx.beginPath();
            ctx.moveTo(p.x, p.y);
            ctx.lineTo(q.x, q.y);
            ctx.strokeStyle = `rgba(58, 80, 107, ${(1 - dist / 130) * 0.65})`;
            ctx.lineWidth = 1;
            ctx.stroke();
          }
        }

        const mDist = Math.hypot(p.x - mouse.x, p.y - mouse.y);
        if (mDist < 150) {
          ctx.beginPath();
          ctx.moveTo(p.x, p.y);
          ctx.lineTo(mouse.x, mouse.y);
          ctx.strokeStyle = `rgba(91, 192, 190, ${(1 - mDist / 150) * 0.45})`;
          ctx.lineWidth = 1;
          ctx.stroke();
        }
      }

      if (!prefersReduced) {
        animId = requestAnimationFrame(draw);
      }
    }

    draw();
    window.addEventListener('resize', resize);
    window.addEventListener('mousemove', onMouseMove, { passive: true });

    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener('resize', resize);
      window.removeEventListener('mousemove', onMouseMove);
    };
  }, []);

  return <canvas ref={canvasRef} className="hero-particles" aria-hidden="true" />;
}

export default function Hero() {
  const [roleIdx, setRoleIdx] = useState(0);

  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const smoothX = useSpring(mouseX, { stiffness: 120, damping: 20 });
  const smoothY = useSpring(mouseY, { stiffness: 120, damping: 20 });
  const rotateY = useTransform(smoothX, [-0.5, 0.5], [-14, 14]);
  const rotateX = useTransform(smoothY, [-0.5, 0.5], [14, -14]);

  useEffect(() => {
    const interval = setInterval(() => {
      setRoleIdx((prev) => (prev + 1) % ROLES.length);
    }, 2600);
    return () => clearInterval(interval);
  }, []);

  function handleHeroMouseMove(e) {
    const rect = e.currentTarget.getBoundingClientRect();
    const nx = (e.clientX - rect.left) / rect.width - 0.5;
    const ny = (e.clientY - rect.top) / rect.height - 0.5;
    mouseX.set(nx);
    mouseY.set(ny);
  }

  function handleHeroMouseLeave() {
    mouseX.set(0);
    mouseY.set(0);
  }

  function scrollToSection(id) {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  }

  return (
    <section
      id="home"
      className="hero-section"
      onMouseMove={handleHeroMouseMove}
      onMouseLeave={handleHeroMouseLeave}
    >
      <HeroParticles />

      <div className="container hero-grid">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
        >
          <motion.p
            className="hero-greeting"
            initial={{ opacity: 0, x: -16 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5, delay: 0.15 }}
          >
            Hello, I&apos;m
          </motion.p>

          <motion.h1
            className="hero-name"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.25 }}
          >
            Sajitha M
          </motion.h1>

          <div className="hero-role" aria-live="polite">
            <span>Aspiring</span>
            <div className="hero-role-rotator">
              <AnimatePresence mode="wait">
                <motion.span
                  key={ROLES[roleIdx]}
                  className="hero-role-accent"
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -12 }}
                  transition={{ duration: 0.32 }}
                >
                  {ROLES[roleIdx]}
                </motion.span>
              </AnimatePresence>
            </div>
          </div>

          <motion.p
            className="hero-intro"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.4 }}
          >
            2nd-year B.E. CSE (AI &amp; ML) student at Sri Eshwar College of Engineering,
            Coimbatore. I craft interactive web applications, scalable backend APIs, and
            applied machine learning systems.
          </motion.p>

          <motion.div
            className="hero-cta-group"
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.5 }}
          >
            <motion.button
              type="button"
              className="btn btn-primary"
              onClick={() => scrollToSection('projects')}
              whileHover={{ scale: 1.03, y: -2 }}
              whileTap={{ scale: 0.97 }}
            >
              Explore My Work
              <ArrowRight size={17} />
            </motion.button>

            <motion.a
              href="/Sajitha_M_Resume.pdf"
              download="Sajitha_M_Resume.pdf"
              className="btn btn-secondary"
              whileHover={{ scale: 1.03, y: -2 }}
              whileTap={{ scale: 0.97 }}
            >
              <Download size={17} />
              Download Resume
            </motion.a>

            <motion.button
              type="button"
              className="btn btn-ghost"
              onClick={() => scrollToSection('contact')}
              whileHover={{ scale: 1.03, y: -2 }}
              whileTap={{ scale: 0.97 }}
            >
              <Mail size={17} />
              Contact Me
            </motion.button>
          </motion.div>

          <motion.div
            className="hero-socials"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.5, delay: 0.6 }}
          >
            <a
              href="https://github.com/sajitha7962"
              target="_blank"
              rel="noreferrer"
              className="social-link-btn"
            >
              <Github size={16} />
              GitHub
            </a>
            <a
              href="https://linkedin.com/in/sajitha1812/"
              target="_blank"
              rel="noreferrer"
              className="social-link-btn"
            >
              <Linkedin size={16} />
              LinkedIn
            </a>
            <a
              href="https://leetcode.com/u/SajithaEngineer/"
              target="_blank"
              rel="noreferrer"
              className="social-link-btn"
            >
              <Code2 size={16} />
              LeetCode
            </a>
          </motion.div>
        </motion.div>

        <div className="hero-visual">
          <motion.div
            className="hero-3d-stage"
            style={{ rotateX, rotateY, transformPerspective: 900 }}
            initial={{ opacity: 0, scale: 0.92 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.75, delay: 0.25 }}
          >
            <div className="hero-glow-backdrop" aria-hidden="true" />

            {/* 3D CSS Isometric Rotating Cube + Orbital Rings */}
            <div className="geo-orbit-ring geo-orbit-ring--outer" aria-hidden="true" />
            <div className="geo-orbit-ring geo-orbit-ring--inner" aria-hidden="true" />

            <div className="cube-scene" aria-hidden="true">
              <div className="cube-3d">
                <div className="cube-face cube-face--front">SM</div>
                <div className="cube-face cube-face--back">AI</div>
                <div className="cube-face cube-face--right">ML</div>
                <div className="cube-face cube-face--left">FS</div>
                <div className="cube-face cube-face--top" />
                <div className="cube-face cube-face--bottom" />
              </div>
            </div>

            {FLOATING_TECH.map((item) => (
              <div key={item.label} className={`float-chip ${item.className}`}>
                <span className="float-chip-dot" aria-hidden="true" />
                {item.label}
              </div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
