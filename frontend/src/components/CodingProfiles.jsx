import { motion } from 'framer-motion';
import { ArrowUpRight, Code2, Github, Linkedin } from 'lucide-react';

const PROFILES = [
  {
    name: 'GitHub',
    handle: '@sajitha7962',
    url: 'https://github.com/sajitha7962',
    icon: Github,
    description:
      'Explore open-source repositories, full-stack projects, and AI/ML codebases.',
    cta: 'View Repositories',
  },
  {
    name: 'LinkedIn',
    handle: 'in/sajitha1812',
    url: 'https://linkedin.com/in/sajitha1812/',
    icon: Linkedin,
    description:
      'Connect professionally, view academic milestones, hackathon updates, and engineering highlights.',
    cta: 'Connect on LinkedIn',
  },
  {
    name: 'LeetCode',
    handle: 'SajithaEngineer',
    url: 'https://leetcode.com/u/SajithaEngineer/',
    icon: Code2,
    description:
      'Follow my Data Structures and Algorithms problem-solving practice and algorithmic solutions.',
    cta: 'View LeetCode Profile',
  },
];

export default function CodingProfiles() {
  return (
    <section id="profiles" className="relative py-20 md:py-24">
      <div className="section-container">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.55 }}
          className="max-w-2xl"
        >
          <span className="font-mono text-xs uppercase tracking-[0.22em] text-[#DB2777] font-semibold">
            05 / Developer Presence
          </span>
          <h2 className="mt-3 text-3xl sm:text-4xl font-extrabold text-white">
            Coding &amp; <span className="text-gradient-plum">Professional Profiles</span>
          </h2>
        </motion.div>

        <div className="mt-10 grid grid-cols-1 md:grid-cols-3 gap-6">
          {PROFILES.map((profile, idx) => {
            const Icon = profile.icon;
            return (
              <motion.a
                key={profile.name}
                href={profile.url}
                target="_blank"
                rel="noopener noreferrer"
                initial={{ opacity: 0, y: 22 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-60px' }}
                transition={{ duration: 0.45, delay: idx * 0.08 }}
                whileHover={{ y: -6 }}
                className="group glass-card rounded-2xl p-6 hover:border-[#DB2777] transition-all flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between">
                    <motion.div
                      whileHover={{ rotate: 8, scale: 1.08 }}
                      className="w-12 h-12 rounded-xl bg-gradient-btn flex items-center justify-center text-white shadow-[0_8px_20px_rgba(219,39,119,0.3)]"
                    >
                      <Icon className="w-6 h-6" />
                    </motion.div>
                    <ArrowUpRight className="w-5 h-5 text-[#C4B5FD] group-hover:text-[#DB2777] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all" />
                  </div>

                  <h3 className="mt-5 text-xl font-bold text-white">{profile.name}</h3>
                  <p className="text-xs font-mono text-[#DB2777] mt-0.5">{profile.handle}</p>
                  <p className="mt-3 text-sm text-[#C4B5FD] leading-relaxed">
                    {profile.description}
                  </p>
                </div>

                <div className="mt-6 pt-4 border-t border-[#493451] flex items-center justify-between text-xs font-mono font-semibold text-white group-hover:text-[#DB2777] transition-colors">
                  <span>{profile.cta}</span>
                  <span>↗</span>
                </div>
              </motion.a>
            );
          })}
        </div>
      </div>
    </section>
  );
}
