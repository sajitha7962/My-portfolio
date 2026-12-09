import { motion } from 'framer-motion';
import { BookOpen, Compass, Cpu, GraduationCap, Layers, Users } from 'lucide-react';

const INTERESTS = [
  {
    icon: Layers,
    title: 'Software Engineering',
    description:
      'Designing clean, modular architectures, maintainable APIs, and concurrency-aware backend systems.',
  },
  {
    icon: Cpu,
    title: 'Full Stack Development',
    description:
      'Building end-to-end web applications with React, Node.js, Express, Spring Boot, MongoDB, and MySQL.',
  },
  {
    icon: Compass,
    title: 'Artificial Intelligence',
    description:
      'Applying machine learning, computer vision, and data-driven algorithms to solve practical problems.',
  },
];

export default function About() {
  return (
    <section id="about" className="relative py-24 md:py-28 bg-[#190D24]/45 border-y border-[#493451]/50">
      <div className="section-container">
        {/* Editorial Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.55 }}
          className="max-w-2xl"
        >
          <span className="font-mono text-xs uppercase tracking-[0.22em] text-[#DB2777] font-semibold">
            01 / Editorial Profile
          </span>
          <h2 className="mt-3 text-3xl sm:text-4xl font-extrabold text-white">
            About <span className="text-gradient-plum">Me</span>
          </h2>
        </motion.div>

        <div className="mt-12 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Editorial Narrative */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-7 glass-card rounded-2xl p-6 sm:p-8 space-y-5"
          >
            <p className="text-base sm:text-lg text-white leading-relaxed font-medium">
              I&apos;m <span className="text-[#DB2777] font-semibold">Sajitha M.</span>, a Computer
              Science and Engineering student specializing in AI &amp; ML, driven by curiosity,
              problem-solving, and a passion for building meaningful technology.
            </p>
            <p className="text-sm sm:text-base text-[#C4B5FD] leading-relaxed">
              I enjoy exploring software engineering, artificial intelligence, and application
              development. From solving algorithmic challenges to developing full-stack applications
              and working on real-world engineering prototypes, I believe in learning through
              building and experimentation.
            </p>
            <p className="text-sm sm:text-base text-[#C4B5FD] leading-relaxed">
              My journey includes competitive hackathons, collaborative engineering projects, and
              developing solutions that address practical challenges. These experiences have
              strengthened my technical thinking, adaptability, teamwork, and ability to turn
              ideas into working solutions.
            </p>
            <p className="text-sm sm:text-base text-[#C4B5FD] leading-relaxed">
              I don&apos;t just want to understand technology — I want to explore it, build with
              it, and create something impactful.
            </p>

            {/* Career Goals Strip */}
            <div className="pt-4 border-t border-[#493451] flex flex-wrap gap-3">
              <div className="inline-flex items-center gap-2 px-3.5 py-2 rounded-xl bg-[#30143A] border border-[#493451] text-xs font-medium text-white">
                <BookOpen className="w-4 h-4 text-[#DB2777]" />
                Continuous Technical Learning
              </div>
              <div className="inline-flex items-center gap-2 px-3.5 py-2 rounded-xl bg-[#30143A] border border-[#493451] text-xs font-medium text-white">
                <Users className="w-4 h-4 text-[#DB2777]" />
                Collaborative Engineering
              </div>
            </div>
          </motion.div>

          {/* Education & Interests Column */}
          <div className="lg:col-span-5 space-y-6">
            {/* Education Card */}
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-80px' }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="gradient-border-card rounded-2xl p-6 sm:p-7"
            >
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 shrink-0 rounded-xl bg-gradient-btn flex items-center justify-center text-white shadow-[0_8px_20px_rgba(219,39,119,0.3)]">
                  <GraduationCap className="w-6 h-6" />
                </div>
                <div>
                  <span className="text-xs font-mono uppercase tracking-widest text-[#DB2777]">
                    Education
                  </span>
                  <h3 className="mt-1 text-lg font-bold text-white leading-snug">
                    B.E. Computer Science and Engineering (Artificial Intelligence and Machine
                    Learning)
                  </h3>
                  <p className="mt-2 text-sm text-[#C4B5FD]">
                    Sri Eshwar College of Engineering, Coimbatore
                  </p>
                  <p className="mt-1.5 text-xs font-mono font-semibold text-[#DB2777] tracking-wide">
                    GPA: 8.7
                  </p>
                </div>
              </div>
            </motion.div>

            {/* Career Interests */}
            <div className="space-y-3.5">
              {INTERESTS.map((item, idx) => {
                const Icon = item.icon;
                return (
                  <motion.div
                    key={item.title}
                    initial={{ opacity: 0, x: 20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true, margin: '-60px' }}
                    transition={{ duration: 0.45, delay: 0.12 * idx }}
                    whileHover={{ x: 4 }}
                    className="glass-card rounded-xl p-4 flex items-start gap-3.5 hover:border-[#DB2777]/60 transition-colors"
                  >
                    <div className="w-10 h-10 shrink-0 rounded-lg bg-[#30143A] border border-[#493451] flex items-center justify-center text-[#DB2777]">
                      <Icon className="w-5 h-5" />
                    </div>
                    <div>
                      <h4 className="text-sm font-bold text-white">{item.title}</h4>
                      <p className="mt-1 text-xs text-[#C4B5FD] leading-relaxed">
                        {item.description}
                      </p>
                    </div>
                  </motion.div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
