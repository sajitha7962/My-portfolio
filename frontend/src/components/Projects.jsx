import { useEffect, useMemo, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUpRight, Award, ExternalLink, Github, Maximize2 } from 'lucide-react';
import { Link } from 'react-router-dom';
import api from '../services/api.js';
import SmartImage from './SmartImage.jsx';
import ProjectModal from './ProjectModal.jsx';
import LightboxGallery from './LightboxGallery.jsx';

const FALLBACK_PROJECTS = [
  {
    id: 'terrasow',
    slug: 'terrasow-smart-seeding-system',
    title: 'TerraSow — Smart Seeding System',
    tagline: 'One Rover. Multiple Crops. Autonomous Precision.',
    category: 'AI & Robotics',
    image: '/images/projects/terrasow.jpg',
    description:
      'An autonomous precision seeding solution designed to support multiple crops using interchangeable seed cartridges and smart rover technology.',
    highlights: [
      'Multi-crop seed cartridge concept for rapid crop switching',
      'Autonomous rover technology with ESP32-based control',
      'Precision seed placement and agriculture automation',
      'Six months of CSIR-mentored autonomous robotics engineering',
    ],
    recognitions: [
      'Winner – Innovative Product League (IPL) 2026 (Team ID: IPL26-0472)',
      'Best Project Award – TerraSow',
      '2nd Runner-Up – PEC HACKS 4.0 (₹50,000 Prize)',
    ],
    technologies: ['ESP32', 'Python', 'Autonomous Robotics', 'Precision Agriculture'],
    githubUrl: 'https://github.com/sajitha7962',
    demoUrl: '',
  },
  {
    id: 'energyguard',
    slug: 'energyguard-nilm-energy-leak-detector',
    title: 'EnergyGuard — NILM Based Energy Leak Detector',
    tagline: 'Intelligent Load Disaggregation & Anomaly Detection.',
    category: 'AI / Machine Learning',
    image: '/images/projects/energyguard.jpg',
    description:
      'An intelligent energy monitoring project that analyzes electrical consumption and identifies abnormal usage patterns using Non-Intrusive Load Monitoring and machine learning.',
    highlights: [
      'Energy monitoring powered by ESP32 telemetry',
      'Non-Intrusive Load Monitoring (NILM) consumption analysis',
      'Machine learning-based anomaly detection',
      'Interactive monitoring dashboard',
    ],
    recognitions: [],
    technologies: ['Python', 'ESP32', 'Machine Learning', 'NILM', 'Web Technologies'],
    githubUrl: 'https://github.com/sajitha7962',
    demoUrl: '',
  },
  {
    id: 'eventease',
    slug: 'eventease-college-event-registration-api',
    title: 'EventEase',
    tagline: 'Scalable College Event & Registration REST API.',
    category: 'Backend Engineering',
    image: '/images/projects/eventease.jpg',
    description:
      'A college event registration and management REST API engineered with Java, Spring Boot, Spring Data JPA, Hibernate, and MySQL.',
    highlights: [
      'Event management and lifecycle endpoints',
      'Student registration and participant tracking',
      'REST API architecture with Spring Boot',
      'Database integration via Spring Data JPA & Hibernate',
    ],
    recognitions: [],
    technologies: ['Java', 'Spring Boot', 'MySQL', 'Spring Data JPA', 'Hibernate', 'Maven'],
    githubUrl: 'https://github.com/sajitha7962',
    demoUrl: '',
  },
  {
    id: 'courtpulse',
    slug: 'courtpulse-sports-court-booking',
    title: 'CourtPulse',
    tagline: 'Concurrency-Aware Campus Sports Court Booking.',
    category: 'Software Engineering',
    image: '/images/projects/courtpulse.jpg',
    description:
      'A Java-based campus sports court booking application built with JDBC, MySQL, and Maven featuring concurrency-aware booking operations.',
    highlights: [
      'Court booking and slot management',
      'Booking management and reservation records',
      'MySQL database integration via Java JDBC',
      'Concurrency-aware booking operations',
    ],
    recognitions: [],
    technologies: ['Java', 'JDBC', 'MySQL', 'Maven'],
    githubUrl: 'https://github.com/sajitha7962',
    demoUrl: '',
  },
  {
    id: 'stock-prediction',
    slug: 'real-time-stock-price-movement-prediction',
    title: 'Real-Time Stock Price Movement Prediction',
    tagline: 'Financial Time-Series & Sentiment Intelligence.',
    category: 'AI / Machine Learning',
    image: '/images/projects/stock-prediction.jpg',
    description:
      'A stock price movement prediction application combining financial data and sentiment analysis using XGBoost, yfinance, and NLP.',
    highlights: [
      'Live financial market data via yfinance and Pandas',
      'XGBoost & Scikit-learn predictive modeling',
      'Sentiment analysis with NLTK and TextBlob',
      'Interactive web interface served via Flask',
    ],
    recognitions: [],
    technologies: ['Python', 'Flask', 'XGBoost', 'yfinance', 'Pandas', 'Scikit-learn', 'NLTK', 'TextBlob'],
    githubUrl: 'https://github.com/sajitha7962',
    demoUrl: '',
  },
  {
    id: 'campus-lost-found-ai',
    slug: 'campus-lost-and-found-ai',
    title: 'Campus Lost and Found AI',
    tagline: 'Multimodal Text & Image Similarity Matching.',
    category: 'AI & Computer Vision',
    image: '/images/projects/lost-found.jpg',
    description:
      'A campus lost-and-found application using text and image-based matching, lost item reporting, and a reward leaderboard.',
    highlights: [
      'Image similarity matching for visual verification',
      'Text matching across item descriptions',
      'Lost item reporting workflow',
      'Reward leaderboard for community recovery',
    ],
    recognitions: [],
    technologies: ['Python', 'Computer Vision', 'Image Similarity', 'Text Matching'],
    githubUrl: 'https://github.com/sajitha7962',
    demoUrl: '',
  },
];

export default function Projects() {
  const [projects, setProjects] = useState(FALLBACK_PROJECTS);
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [selectedProject, setSelectedProject] = useState(null);
  const [lightboxIndex, setLightboxIndex] = useState(null);

  useEffect(() => {
    let active = true;
    api
      .get('/projects')
      .then((res) => {
        if (active && Array.isArray(res.data?.data) && res.data.data.length > 0) {
          setProjects(res.data.data);
        }
      })
      .catch(() => {
        // Keep fallback projects gracefully
      });
    return () => {
      active = false;
    };
  }, []);

  const categories = useMemo(() => {
    const unique = Array.from(new Set(projects.map((p) => p.category)));
    return ['All', ...unique];
  }, [projects]);

  const filteredProjects = useMemo(() => {
    if (selectedCategory === 'All') return projects;
    return projects.filter((p) => p.category === selectedCategory);
  }, [projects, selectedCategory]);

  const galleryItems = useMemo(
    () =>
      filteredProjects.map((p) => ({
        id: p.id,
        title: p.title,
        badge: p.category,
        image: p.image,
        caption: p.tagline ? `${p.title} — ${p.tagline}` : p.description,
      })),
    [filteredProjects]
  );

  return (
    <section id="projects" className="relative py-24 md:py-28 bg-[#190D24]/35 border-y border-[#493451]/50">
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
              03 / Featured Work
            </span>
            <h2 className="mt-3 text-3xl sm:text-4xl font-extrabold text-white">
              Featured <span className="text-gradient-plum">Projects</span>
            </h2>
            <p className="mt-3 text-sm sm:text-base text-[#C4B5FD] max-w-2xl">
              End-to-end engineering builds spanning autonomous robotics, machine learning,
              computer vision, and scalable Java &amp; MERN backend architectures.
            </p>
          </div>
        </motion.div>

        {/* Category Filter Tabs */}
        <div className="mt-8 flex flex-wrap gap-2">
          {categories.map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setSelectedCategory(cat)}
              className={`px-4 py-2 rounded-xl text-xs font-mono font-medium transition-all cursor-pointer ${
                selectedCategory === cat
                  ? 'bg-gradient-btn text-white shadow-[0_6px_18px_rgba(219,39,119,0.35)]'
                  : 'bg-[#25102F] border border-[#493451] text-[#C4B5FD] hover:border-[#DB2777] hover:text-white'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Alternating Showcase Rows */}
        <div className="mt-12 space-y-12">
          <AnimatePresence mode="popLayout">
            {filteredProjects.map((project, idx) => {
              const isReversed = idx % 2 === 1;
              return (
                <motion.article
                  layout
                  key={project.id}
                  initial={{ opacity: 0, y: 32 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.96 }}
                  viewport={{ once: true, margin: '-80px' }}
                  transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
                  className="glass-card rounded-3xl p-5 sm:p-7 lg:p-8 hover:border-[#DB2777]/65 transition-all"
                >
                  <div
                    className={`grid grid-cols-1 lg:grid-cols-12 gap-8 items-center ${
                      isReversed ? 'lg:[&>*:first-child]:order-2' : ''
                    }`}
                  >
                    {/* Large Screenshot Showcase with Hover Zoom + 3D Tilt */}
                    <motion.div
                      whileHover={{ scale: 1.015, rotateY: isReversed ? -2 : 2, rotateX: 1.5 }}
                      transition={{ type: 'spring', stiffness: 240, damping: 22 }}
                      style={{ transformPerspective: 1000 }}
                      className="lg:col-span-6 relative group rounded-2xl overflow-hidden border border-[#493451] bg-[#0A0612] aspect-[16/10]"
                    >
                      <SmartImage
                        src={project.image}
                        alt={project.title}
                        className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                        fallbackTitle={project.title}
                        fallbackSubtitle={project.image}
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-[#0A0612]/80 via-transparent to-transparent opacity-80" />

                      <button
                        type="button"
                        onClick={() => setLightboxIndex(idx)}
                        aria-label={`Expand ${project.title} screenshot`}
                        className="absolute bottom-3 right-3 inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#190D24]/90 border border-[#493451] hover:border-[#DB2777] text-xs font-mono text-white opacity-90 group-hover:opacity-100 transition-all cursor-pointer"
                      >
                        <Maximize2 className="w-3.5 h-3.5 text-[#DB2777]" />
                        Expand
                      </button>

                      <span className="absolute top-3 left-3 px-3 py-1 rounded-full bg-[#190D24]/90 border border-[#493451] text-xs font-mono text-[#C4B5FD]">
                        0{idx + 1} · {project.category}
                      </span>
                    </motion.div>

                    {/* Project Content */}
                    <div className="lg:col-span-6 flex flex-col justify-between space-y-5">
                      <div>
                        <h3 className="text-2xl sm:text-3xl font-extrabold text-white leading-tight">
                          {project.title}
                        </h3>
                        {project.tagline && (
                          <p className="mt-1.5 text-sm font-mono text-[#DB2777] font-medium">
                            &ldquo;{project.tagline}&rdquo;
                          </p>
                        )}
                        <p className="mt-4 text-sm sm:text-base text-[#C4B5FD] leading-relaxed">
                          {project.description}
                        </p>
                      </div>

                      {/* Recognitions if TerraSow */}
                      {project.recognitions && project.recognitions.length > 0 && (
                        <div className="rounded-xl bg-[#30143A]/75 border border-[#DB2777]/45 p-3.5 space-y-1.5">
                          <div className="flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-[#DB2777] font-semibold">
                            <Award className="w-4 h-4" />
                            TerraSow Recognitions
                          </div>
                          {project.recognitions.map((rec) => (
                            <p key={rec} className="text-xs sm:text-sm text-white">
                              • {rec}
                            </p>
                          ))}
                        </div>
                      )}

                      {/* Key Features */}
                      {project.highlights && project.highlights.length > 0 && (
                        <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs sm:text-sm text-[#C4B5FD]">
                          {project.highlights.slice(0, 4).map((feat) => (
                            <li key={feat} className="flex items-start gap-2">
                              <span className="w-1.5 h-1.5 rounded-full bg-[#DB2777] mt-1.5 shrink-0" />
                              <span>{feat}</span>
                            </li>
                          ))}
                        </ul>
                      )}

                      {/* Technology Tags */}
                      <div className="flex flex-wrap gap-2">
                        {(project.technologies || []).map((tech) => (
                          <span
                            key={tech}
                            className="px-2.5 py-1 rounded-lg bg-[#190D24] border border-[#493451] text-xs font-mono text-[#C4B5FD]"
                          >
                            {tech}
                          </span>
                        ))}
                      </div>

                      {/* Action Buttons */}
                      <div className="pt-2 flex flex-wrap items-center gap-3">
                        <button
                          type="button"
                          onClick={() => setSelectedProject(project)}
                          className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-gradient-btn text-white text-xs sm:text-sm font-semibold shadow-[0_8px_22px_rgba(219,39,119,0.3)] hover:shadow-[0_12px_28px_rgba(219,39,119,0.45)] transition-shadow cursor-pointer"
                        >
                          View Details
                          <ArrowUpRight className="w-4 h-4" />
                        </button>

                        {project.githubUrl && (
                          <a
                            href={project.githubUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-[#25102F] border border-[#493451] hover:border-[#DB2777] text-white text-xs sm:text-sm font-semibold transition-colors"
                          >
                            <Github className="w-4 h-4 text-[#DB2777]" />
                            GitHub
                          </a>
                        )}

                        {project.demoUrl && (
                          <a
                            href={project.demoUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-[#30143A] border border-[#493451] hover:border-[#DB2777] text-[#C4B5FD] hover:text-white text-xs sm:text-sm font-semibold transition-colors"
                          >
                            <ExternalLink className="w-4 h-4" />
                            Live Demo
                          </a>
                        )}

                        <Link
                          to={`/projects/${project.slug}`}
                          className="text-xs font-mono text-[#C4B5FD] hover:text-[#DB2777] underline underline-offset-4 ml-auto"
                        >
                          Case Study →
                        </Link>
                      </div>
                    </div>
                  </div>
                </motion.article>
              );
            })}
          </AnimatePresence>
        </div>
      </div>

      {/* Expandable Project Modal */}
      <ProjectModal project={selectedProject} onClose={() => setSelectedProject(null)} />

      {/* Reusable Gallery Lightbox */}
      <LightboxGallery
        items={galleryItems}
        activeIndex={lightboxIndex}
        onClose={() => setLightboxIndex(null)}
        onChangeIndex={setLightboxIndex}
      />
    </section>
  );
}
