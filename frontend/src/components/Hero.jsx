import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowDownRight, Code2, Download, Github, Linkedin, Mail, Sparkles } from 'lucide-react';
import SmartImage from './SmartImage.jsx';

const ROLES = ['Software Engineer', 'Full Stack Developer', 'AI Enthusiast'];

export default function Hero() {
  const [roleIndex, setRoleIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setRoleIndex((prev) => (prev + 1) % ROLES.length);
    }, 2800);
    return () => clearInterval(interval);
  }, []);

  const scrollToSection = (id) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center pt-24 pb-16 overflow-hidden"
    >
      {/* Subtle animated plum, purple & rose background */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
        <motion.div
          animate={{
            scale: [1, 1.12, 1],
            x: [0, 24, 0],
            y: [0, -18, 0],
          }}
          transition={{ duration: 14, repeat: Infinity, ease: 'easeInOut' }}
          className="absolute -top-32 -left-32 w-[520px] h-[520px] rounded-full bg-[#800080]/25 blur-[130px]"
        />
        <motion.div
          animate={{
            scale: [1, 1.16, 1],
            x: [0, -28, 0],
            y: [0, 22, 0],
          }}
          transition={{ duration: 16, repeat: Infinity, ease: 'easeInOut' }}
          className="absolute -bottom-32 -right-24 w-[540px] h-[540px] rounded-full bg-[#DB2777]/20 blur-[140px]"
        />
        <div
          className="absolute inset-0 opacity-[0.06]"
          style={{
            backgroundImage:
              'linear-gradient(to right, #493451 1px, transparent 1px), linear-gradient(to bottom, #493451 1px, transparent 1px)',
            backgroundSize: '56px 56px',
          }}
        />
      </div>

      <div className="section-container relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-10 items-center">
        {/* LEFT COLUMN */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
          className="lg:col-span-7 flex flex-col items-start"
        >
          <motion.div
            initial={{ opacity: 0, x: -16 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.1, duration: 0.5 }}
            className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#25102F]/80 border border-[#493451] text-xs font-mono tracking-[0.18em] text-[#C4B5FD] uppercase mb-5"
          >
            <Sparkles className="w-3.5 h-3.5 text-[#DB2777]" />
            HELLO, I&apos;M SAJITHA M.
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.18, duration: 0.6 }}
            className="text-4xl sm:text-5xl lg:text-6xl font-extrabold leading-[1.08] text-white"
          >
            Where Intelligence Meets{' '}
            <span className="text-gradient-plum">Innovation.</span>
          </motion.h1>

          {/* Animated Role Switching */}
          <div className="mt-5 h-10 flex items-center gap-3">
            <span className="w-6 h-[2px] rounded-full bg-[#DB2777]" />
            <div className="relative h-8 overflow-hidden flex items-center">
              <AnimatePresence mode="wait">
                <motion.span
                  key={ROLES[roleIndex]}
                  initial={{ opacity: 0, y: 14 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -14 }}
                  transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                  className="text-lg sm:text-xl font-mono font-semibold text-[#C4B5FD]"
                >
                  {ROLES[roleIndex]}
                </motion.span>
              </AnimatePresence>
            </div>
          </div>

          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3, duration: 0.55 }}
            className="mt-4 text-base sm:text-lg text-[#C4B5FD] max-w-xl leading-relaxed"
          >
            From algorithms to applications, I enjoy turning technical ideas into practical
            experiences.
          </motion.p>

          {/* Action Buttons */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.38, duration: 0.55 }}
            className="mt-8 flex flex-wrap items-center gap-3.5"
          >
            <motion.button
              type="button"
              whileHover={{ scale: 1.03, y: -2 }}
              whileTap={{ scale: 0.98 }}
              onClick={() => scrollToSection('projects')}
              className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-gradient-btn text-white font-semibold text-sm shadow-[0_10px_28px_rgba(219,39,119,0.35)] hover:shadow-[0_14px_34px_rgba(219,39,119,0.5)] transition-shadow cursor-pointer"
            >
              Explore My Work
              <ArrowDownRight className="w-4 h-4" />
            </motion.button>

            <motion.a
              href="/resume/Sajitha_Resume.pdf"
              download="Sajitha_Resume.pdf"
              whileHover={{ scale: 1.03, y: -2 }}
              whileTap={{ scale: 0.98 }}
              className="inline-flex items-center gap-2 px-5 py-3.5 rounded-xl bg-[#25102F]/85 border border-[#493451] hover:border-[#DB2777] text-white font-semibold text-sm transition-colors"
            >
              <Download className="w-4 h-4 text-[#DB2777]" />
              Download Resume
            </motion.a>

            <motion.button
              type="button"
              whileHover={{ scale: 1.03, y: -2 }}
              whileTap={{ scale: 0.98 }}
              onClick={() => scrollToSection('contact')}
              className="inline-flex items-center gap-2 px-5 py-3.5 rounded-xl bg-transparent border border-[#493451] hover:border-[#C4B5FD] text-[#C4B5FD] hover:text-white font-semibold text-sm transition-colors cursor-pointer"
            >
              <Mail className="w-4 h-4" />
              Contact Me
            </motion.button>
          </motion.div>

          {/* Social Links */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.48, duration: 0.5 }}
            className="mt-8 flex items-center gap-4"
          >
            <span className="text-xs font-mono uppercase tracking-widest text-[#C4B5FD]/80">
              Connect
            </span>
            <div className="h-[1px] w-8 bg-[#493451]" />
            <div className="flex items-center gap-3">
              <a
                href="https://github.com/sajitha7962"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub Profile"
                className="p-2.5 rounded-xl bg-[#25102F] border border-[#493451] text-[#C4B5FD] hover:text-white hover:border-[#DB2777] hover:shadow-[0_0_16px_rgba(219,39,119,0.35)] transition-all"
              >
                <Github className="w-4 h-4" />
              </a>
              <a
                href="https://linkedin.com/in/sajitha1812/"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn Profile"
                className="p-2.5 rounded-xl bg-[#25102F] border border-[#493451] text-[#C4B5FD] hover:text-white hover:border-[#DB2777] hover:shadow-[0_0_16px_rgba(219,39,119,0.35)] transition-all"
              >
                <Linkedin className="w-4 h-4" />
              </a>
              <a
                href="https://leetcode.com/u/SajithaEngineer/"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LeetCode Profile"
                className="p-2.5 rounded-xl bg-[#25102F] border border-[#493451] text-[#C4B5FD] hover:text-white hover:border-[#DB2777] hover:shadow-[0_0_16px_rgba(219,39,119,0.35)] transition-all"
              >
                <Code2 className="w-4 h-4" />
              </a>
            </div>
          </motion.div>
        </motion.div>

        {/* RIGHT COLUMN: REAL PROFILE PHOTOGRAPH */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
          className="lg:col-span-5 flex justify-center relative"
        >
          <div className="relative w-72 h-72 sm:w-88 sm:h-88 lg:w-[400px] lg:h-[400px] flex items-center justify-center">
            {/* Animated outer gradient ring */}
            <motion.div
              animate={{ rotate: 360 }}
              transition={{ duration: 18, repeat: Infinity, ease: 'linear' }}
              className="absolute inset-0 rounded-full p-[3px] opacity-85"
              style={{
                background: 'conic-gradient(from 0deg, #190D24, #800080, #DB2777, #C4B5FD, #190D24)',
              }}
            >
              <div className="w-full h-full rounded-full bg-[#0A0612]" />
            </motion.div>

            {/* Rose ambient glow */}
            <div className="absolute inset-4 rounded-full bg-gradient-plum-rose opacity-25 blur-2xl" />

            {/* Main Portrait Container */}
            <motion.div
              whileHover={{ scale: 1.03 }}
              transition={{ type: 'spring', stiffness: 260, damping: 20 }}
              className="relative w-[calc(100%-22px)] h-[calc(100%-22px)] rounded-full overflow-hidden border-2 border-[#493451] bg-[#190D24] shadow-[0_24px_60px_rgba(10,6,18,0.85)]"
            >
              <SmartImage
                src="/images/profile.jpeg"
                alt="Sajitha M. — Software Engineer and Full Stack Developer"
                loading="eager"
                className="w-full h-full object-cover object-[50%_14%]"
                fallbackTitle="Sajitha M."
                fallbackSubtitle="Place your portrait at public/images/profile.jpeg"
              />
            </motion.div>

          </div>
        </motion.div>
      </div>
    </section>
  );
}
