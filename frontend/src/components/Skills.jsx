import { useMemo, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  BrainCircuit,
  Code2,
  Database,
  Layers,
  Layout,
  Server,
  Wrench,
} from 'lucide-react';

const SKILL_CATEGORIES = [
  {
    id: 'programming',
    title: 'Programming',
    icon: Code2,
    skills: ['Java', 'Python', 'C', 'C++', 'JavaScript'],
  },
  {
    id: 'frontend',
    title: 'Frontend',
    icon: Layout,
    skills: ['HTML', 'CSS', 'React'],
  },
  {
    id: 'backend',
    title: 'Backend',
    icon: Server,
    skills: ['Node.js', 'Express.js', 'Spring Boot'],
  },
  {
    id: 'database',
    title: 'Database',
    icon: Database,
    skills: ['MySQL', 'DBMS'],
  },
  {
    id: 'core',
    title: 'Core Concepts',
    icon: BrainCircuit,
    skills: [
      'DSA',
      'OOP',
      'AI',
      'Linear Algebra',
      'Discrete Mathematics',
      'Calculus',
    ],
  },
  {
    id: 'tools',
    title: 'Tools',
    icon: Wrench,
    skills: ['Git', 'GitHub', 'VS Code', 'Vercel', 'Render'],
  },
];

export default function Skills() {
  const [activeCat, setActiveCat] = useState('all');
  const [hoveredSkill, setHoveredSkill] = useState(null);

  const visibleSkills = useMemo(() => {
    if (activeCat === 'all') {
      return SKILL_CATEGORIES.flatMap((cat) =>
        cat.skills.map((skill) => ({ skill, category: cat.title, Icon: cat.icon }))
      );
    }
    const found = SKILL_CATEGORIES.find((c) => c.id === activeCat);
    if (!found) return [];
    return found.skills.map((skill) => ({
      skill,
      category: found.title,
      Icon: found.icon,
    }));
  }, [activeCat]);

  const orbitItems = useMemo(() => visibleSkills.slice(0, 8), [visibleSkills]);

  return (
    <section id="skills" className="section">
      <div className="container">
        <div className="section-header">
          <span className="section-eyebrow">Skills</span>
          <h2 className="section-title">Interactive tech stack &amp; CS core</h2>
          <p className="section-subtitle">
            Select a domain to filter technologies and core computer science concepts.
          </p>
        </div>

        <div className="skills-tabs" role="tablist" aria-label="Skill categories">
          <button
            type="button"
            role="tab"
            aria-selected={activeCat === 'all'}
            className={`skill-tab-btn ${activeCat === 'all' ? 'active' : ''}`}
            onClick={() => setActiveCat('all')}
          >
            {activeCat === 'all' && (
              <motion.span layoutId="skill-tab-bg" className="skill-tab-pill" />
            )}
            <span className="skill-tab-label">
              <Layers size={15} />
              All
            </span>
          </button>

          {SKILL_CATEGORIES.map((cat) => {
            const Icon = cat.icon;
            const isActive = activeCat === cat.id;
            return (
              <button
                key={cat.id}
                type="button"
                role="tab"
                aria-selected={isActive}
                className={`skill-tab-btn ${isActive ? 'active' : ''}`}
                onClick={() => setActiveCat(cat.id)}
              >
                {isActive && (
                  <motion.span layoutId="skill-tab-bg" className="skill-tab-pill" />
                )}
                <span className="skill-tab-label">
                  <Icon size={15} />
                  {cat.title}
                </span>
              </button>
            );
          })}
        </div>

        <div className="skills-interactive-layout">
          <div className="skills-orbit-panel" aria-hidden="true">
            <div className="orbit-ring orbit-ring--1" />
            <div className="orbit-ring orbit-ring--2" />
            <div className="orbit-center">
              <span>{hoveredSkill || (activeCat === 'all' ? 'STACK' : activeCat.toUpperCase())}</span>
            </div>
            {orbitItems.map((item, idx) => {
              const angle = (idx / Math.max(1, orbitItems.length)) * 360;
              return (
                <div
                  key={item.skill}
                  className="orbit-node-wrapper"
                  style={{ transform: `rotate(${angle}deg)` }}
                >
                  <div
                    className={`orbit-node ${hoveredSkill === item.skill ? 'is-highlighted' : ''}`}
                    style={{ transform: `rotate(-${angle}deg)` }}
                  >
                    {item.skill}
                  </div>
                </div>
              );
            })}
          </div>

          <motion.div layout className="skills-chip-grid">
            <AnimatePresence mode="popLayout">
              {visibleSkills.map(({ skill, category, Icon }) => (
                <motion.div
                  key={`${category}-${skill}`}
                  layout
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.9 }}
                  transition={{ duration: 0.22 }}
                  whileHover={{ y: -4, scale: 1.02 }}
                  className="interactive-skill-tile"
                  onMouseEnter={() => setHoveredSkill(skill)}
                  onMouseLeave={() => setHoveredSkill(null)}
                >
                  <div className="skill-tile-icon" aria-hidden="true">
                    <Icon size={18} />
                  </div>
                  <div>
                    <div className="skill-tile-name">{skill}</div>
                    <div className="skill-tile-cat">{category}</div>
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
