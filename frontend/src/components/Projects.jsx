import { useCallback, useEffect, useLayoutEffect, useMemo, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { AlertCircle, RefreshCw } from 'lucide-react';
import { fetchProjects } from '../services/api.js';
import ProjectCard from './ProjectCard.jsx';
import ProjectModal from './ProjectModal.jsx';

gsap.registerPlugin(ScrollTrigger);

export default function Projects() {
  const [projects, setProjects] = useState([]);
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [activeProject, setActiveProject] = useState(null);
  const [activeIndex, setActiveIndex] = useState(0);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const sectionRef = useRef(null);
  const viewportRef = useRef(null);
  const trackRef = useRef(null);
  const progressRef = useRef(null);

  const loadProjects = useCallback(async () => {
    setLoading(true);
    setError('');
    try {
      const response = await fetchProjects();
      setProjects(Array.isArray(response?.data) ? response.data : []);
    } catch (err) {
      setError(
        err?.response?.data?.message ||
          'Unable to load projects from the backend API. Please ensure the server is running.'
      );
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    loadProjects();
  }, [loadProjects]);

  const categories = useMemo(() => {
    const unique = new Set(projects.map((p) => p.category).filter(Boolean));
    return ['All', ...unique];
  }, [projects]);

  const filteredProjects = useMemo(() => {
    if (selectedCategory === 'All') return projects;
    return projects.filter((p) => p.category === selectedCategory);
  }, [projects, selectedCategory]);

  useLayoutEffect(() => {
    if (loading || error || filteredProjects.length === 0) return undefined;

    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return undefined;

    const mm = gsap.matchMedia();

    mm.add('(min-width: 1024px)', () => {
      const track = trackRef.current;
      const viewport = viewportRef.current;
      const section = sectionRef.current;
      if (!track || !viewport || !section) return undefined;

      const getDistance = () => Math.max(0, track.scrollWidth - viewport.clientWidth);
      if (getDistance() <= 0) return undefined;

      const tween = gsap.to(track, {
        x: () => -getDistance(),
        ease: 'none',
        scrollTrigger: {
          trigger: section,
          pin: true,
          scrub: 0.85,
          start: 'top top+=72',
          end: () => `+=${getDistance() + 240}`,
          invalidateOnRefresh: true,
          onUpdate: (self) => {
            if (progressRef.current) {
              progressRef.current.style.transform = `scaleX(${self.progress})`;
            }
            const nextIdx = Math.min(
              filteredProjects.length - 1,
              Math.floor(self.progress * filteredProjects.length)
            );
            setActiveIndex(nextIdx);
          },
        },
      });

      return () => {
        tween.scrollTrigger?.kill();
        tween.kill();
      };
    });

    return () => mm.revert();
  }, [loading, error, filteredProjects]);

  return (
    <section id="projects" ref={sectionRef} className="section section--alt projects-showcase">
      <div className="container">
        <div className="projects-header-bar">
          <div className="section-header" style={{ marginBottom: 0 }}>
            <span className="section-eyebrow">Projects</span>
            <h2 className="section-title">Featured engineering showcase</h2>
            <p className="section-subtitle">
              Scroll to explore interactive product previews across AI/ML, computer vision, and
              Java backend systems. Click any project to inspect details.
            </p>
          </div>

          {!loading && !error && filteredProjects.length > 0 && (
            <div className="showcase-counter" aria-live="polite">
              <span className="showcase-counter-num">
                {String(activeIndex + 1).padStart(2, '0')}
              </span>
              <span className="showcase-counter-sep">/</span>
              <span>{String(filteredProjects.length).padStart(2, '0')}</span>
            </div>
          )}
        </div>

        {!loading && !error && categories.length > 1 && (
          <div className="projects-filter-row" role="tablist" aria-label="Filter projects by category">
            {categories.map((category) => (
              <button
                key={category}
                type="button"
                role="tab"
                aria-selected={selectedCategory === category}
                className={`filter-btn ${selectedCategory === category ? 'active' : ''}`}
                onClick={() => {
                  setSelectedCategory(category);
                  setActiveIndex(0);
                }}
              >
                {category}
              </button>
            ))}
          </div>
        )}

        {loading && (
          <div className="skeleton-grid" aria-label="Loading projects">
            <div className="skeleton-box" />
            <div className="skeleton-box" />
            <div className="skeleton-box" />
          </div>
        )}

        {!loading && error && (
          <div className="state-card" role="alert">
            <AlertCircle size={26} color="#5BC0BE" style={{ marginBottom: 10 }} />
            <p style={{ marginBottom: 14 }}>{error}</p>
            <button type="button" className="btn btn-secondary" onClick={loadProjects}>
              <RefreshCw size={16} />
              Retry
            </button>
          </div>
        )}

        {!loading && !error && (
          <>
            <div ref={viewportRef} className="showcase-viewport">
              <div ref={trackRef} className="showcase-track">
                {filteredProjects.map((project, index) => (
                  <ProjectCard
                    key={project.id || project._id || project.slug}
                    project={project}
                    index={index}
                    onSelect={setActiveProject}
                  />
                ))}
              </div>
            </div>

            <div className="showcase-progress-track" aria-hidden="true">
              <div ref={progressRef} className="showcase-progress-fill" />
            </div>
          </>
        )}
      </div>

      <ProjectModal project={activeProject} onClose={() => setActiveProject(null)} />
    </section>
  );
}
