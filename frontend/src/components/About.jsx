import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { Compass, GraduationCap, Target } from 'lucide-react';

const INTERESTS = [
  'Artificial Intelligence and Machine Learning',
  'Full Stack Development',
  'Software Engineering',
  'Data Structures and Algorithms',
];

export default function About() {
  const sectionRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start end', 'end start'],
  });

  const parallaxY = useTransform(scrollYProgress, [0, 1], [32, -32]);

  return (
    <section id="about" ref={sectionRef} className="section section--alt about-section">
      <div className="container">
        <motion.div
          className="section-header"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.5 }}
        >
          <span className="section-eyebrow">About</span>
          <h2 className="section-title">Engineering with curiosity &amp; discipline</h2>
        </motion.div>

        <div className="about-asymmetric">
          <motion.div
            className="about-story-col"
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.55 }}
          >
            <blockquote className="about-statement">
              Building reliable software from the inside out—connecting{' '}
              <span className="hero-role-accent">algorithmic rigor</span> with{' '}
              <span className="hero-role-accent">applied AI</span> and clean full-stack architecture.
            </blockquote>

            <p className="about-body">
              I&apos;m Sajitha M, a 2nd-year B.E. Computer Science and Engineering (Artificial
              Intelligence and Machine Learning) student at Sri Eshwar College of Engineering,
              Coimbatore.
            </p>
            <p className="about-body">
              My work spans full-stack web engineering, Java &amp; Spring Boot REST services, and
              machine learning applications for energy monitoring, market prediction, and computer
              vision matching. Outside academics, I compete in hackathons and practice DSA on
              LeetCode.
            </p>

            <div className="tag-list" style={{ marginTop: 18 }}>
              {INTERESTS.map((interest) => (
                <span key={interest} className="tag-pill">
                  {interest}
                </span>
              ))}
            </div>
          </motion.div>

          <motion.div className="about-visual-col" style={{ y: parallaxY }}>
            <motion.div
              className="about-portrait-frame"
              initial={{ opacity: 0, clipPath: 'inset(0 0 100% 0)' }}
              whileInView={{ opacity: 1, clipPath: 'inset(0 0 0% 0)' }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
            >
              <div className="about-portrait-badge">B.E. CSE (AI &amp; ML)</div>
              <div className="about-portrait-monogram">SM</div>
              <p className="about-portrait-caption">
                Sri Eshwar College of Engineering · Coimbatore
              </p>
            </motion.div>

            <div className="about-mini-grid">
              <div className="about-card">
                <h3 className="about-card-title">
                  <GraduationCap size={17} color="#5BC0BE" />
                  Education
                </h3>
                <p className="about-card-text">
                  2nd Year – B.E. CSE (AI &amp; ML), Sri Eshwar College of Engineering.
                </p>
              </div>

              <div className="about-card">
                <h3 className="about-card-title">
                  <Target size={17} color="#5BC0BE" />
                  Career Focus
                </h3>
                <p className="about-card-text">
                  Scalable full-stack systems &amp; production-grade AI/ML engineering.
                </p>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
