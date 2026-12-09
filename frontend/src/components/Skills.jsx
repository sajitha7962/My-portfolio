import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  BrainCircuit,
  Code2,
  Database,
  Globe,
  Server,
  Wrench,
} from 'lucide-react';

const SKILL_CATEGORIES = [
  {
    id: 'programming',
    label: 'Programming',
    icon: Code2,
    items: ['Java', 'Python', 'C', 'C++'],
  },
  {
    id: 'frontend',
    label: 'Frontend',
    icon: Globe,
    items: ['HTML', 'CSS', 'JavaScript', 'React.js'],
  },
  {
    id: 'backend',
    label: 'Backend',
    icon: Server,
    items: ['Node.js', 'Express.js', 'Spring Boot', 'REST API Development', 'JDBC'],
  },
  {
    id: 'database',
    label: 'Database',
    icon: Database,
    items: ['MySQL', 'MongoDB'],
  },
  {
    id: 'ai-cs',
    label: 'AI & Computer Science',
    icon: BrainCircuit,
    items: [
      'Artificial Intelligence',
      'AI Algorithms',
      'Data Structures and Algorithms',
      'Object-Oriented Programming',
      'DBMS',
    ],
  },
  {
    id: 'tools',
    label: 'Tools',
    icon: Wrench,
    items: [
      'Git',
      'GitHub',
      'VS Code',
      'Render',
      'Vercel',
      'Docker',
      'Netlify',
      'AWS',
      'Microsoft Excel',
    ],
  },
];

export default function Skills() {
  const [selectedCategory, setSelectedCategory] = useState('all');

  const visibleCategories =
    selectedCategory === 'all'
      ? SKILL_CATEGORIES
      : SKILL_CATEGORIES.filter((cat) => cat.id === selectedCategory);

  return (
    <section id="skills" className="relative py-24 md:py-28">
      <div className="section-container">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.55 }}
          className="flex flex-col md:flex-row md:items-end justify-between gap-6"
        >
          <div>
            <span className="font-mono text-xs uppercase tracking-[0.22em] text-[#DB2777] font-semibold">
              02 / Technical Stack
            </span>
            <h2 className="mt-3 text-3xl sm:text-4xl font-extrabold text-white">
              Technical <span className="text-gradient-plum">Skills</span>
            </h2>
          </div>

          {/* Category Filter Pills */}
          <div className="flex flex-wrap gap-2" role="tablist" aria-label="Filter skills by category">
            <button
              type="button"
              onClick={() => setSelectedCategory('all')}
              className={`px-3.5 py-2 rounded-xl text-xs font-mono font-medium transition-all cursor-pointer ${
                selectedCategory === 'all'
                  ? 'bg-gradient-btn text-white shadow-[0_6px_18px_rgba(219,39,119,0.35)]'
                  : 'bg-[#25102F] border border-[#493451] text-[#C4B5FD] hover:border-[#DB2777] hover:text-white'
              }`}
            >
              All Categories
            </button>
            {SKILL_CATEGORIES.map((cat) => (
              <button
                key={cat.id}
                type="button"
                onClick={() => setSelectedCategory(cat.id)}
                className={`px-3.5 py-2 rounded-xl text-xs font-mono font-medium transition-all cursor-pointer ${
                  selectedCategory === cat.id
                    ? 'bg-gradient-btn text-white shadow-[0_6px_18px_rgba(219,39,119,0.35)]'
                    : 'bg-[#25102F] border border-[#493451] text-[#C4B5FD] hover:border-[#DB2777] hover:text-white'
                }`}
              >
                {cat.label}
              </button>
            ))}
          </div>
        </motion.div>

        {/* Animated Skills Grid */}
        <motion.div
          layout
          className="mt-12 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          <AnimatePresence mode="popLayout">
            {visibleCategories.map((category) => {
              const Icon = category.icon;
              return (
                <motion.div
                  layout
                  key={category.id}
                  initial={{ opacity: 0, scale: 0.95, y: 16 }}
                  animate={{ opacity: 1, scale: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  transition={{ duration: 0.3 }}
                  whileHover={{ y: -5 }}
                  className="group glass-card rounded-2xl p-6 hover:border-[#DB2777]/70 transition-all"
                >
                  <div className="flex items-center gap-3.5 mb-5">
                    <motion.div
                      whileHover={{ rotate: 8, scale: 1.08 }}
                      className="w-11 h-11 rounded-xl bg-[#30143A] border border-[#493451] group-hover:border-[#DB2777] flex items-center justify-center text-[#DB2777] transition-colors"
                    >
                      <Icon className="w-5 h-5" />
                    </motion.div>
                    <div>
                      <h3 className="text-lg font-bold text-white">{category.label}</h3>
                      <p className="text-xs font-mono text-[#C4B5FD]">
                        {category.items.length} technologies
                      </p>
                    </div>
                  </div>

                  <div className="flex flex-wrap gap-2">
                    {category.items.map((skill) => (
                      <motion.span
                        key={skill}
                        whileHover={{ scale: 1.05, y: -2 }}
                        className="px-3 py-1.5 rounded-lg bg-[#190D24] border border-[#493451] hover:border-[#DB2777] text-xs sm:text-sm font-medium text-[#C4B5FD] hover:text-white transition-colors"
                      >
                        {skill}
                      </motion.span>
                    ))}
                  </div>
                </motion.div>
              );
            })}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
}
