import { useCallback, useEffect, useLayoutEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { motion } from 'framer-motion';
import { AlertCircle, Award, RefreshCw, Trophy } from 'lucide-react';
import { fetchAchievements } from '../services/api.js';

gsap.registerPlugin(ScrollTrigger);

export default function Achievements() {
  const [achievements, setAchievements] = useState([]);
  const [selectedId, setSelectedId] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const timelineRef = useRef(null);
  const lineFillRef = useRef(null);

  const loadAchievements = useCallback(async () => {
    setLoading(true);
    setError('');
    try {
      const response = await fetchAchievements();
      setAchievements(Array.isArray(response?.data) ? response.data : []);
    } catch (err) {
      setError(
        err?.response?.data?.message ||
          'Unable to load achievements from the backend API.'
      );
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    loadAchievements();
  }, [loadAchievements]);

  useLayoutEffect(() => {
    if (loading || error || achievements.length === 0) return undefined;
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced || !timelineRef.current || !lineFillRef.current) return undefined;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        lineFillRef.current,
        { scaleY: 0 },
        {
          scaleY: 1,
          ease: 'none',
          scrollTrigger: {
            trigger: timelineRef.current,
            start: 'top 75%',
            end: 'bottom 70%',
            scrub: 0.6,
          },
        }
      );
    }, timelineRef);

    return () => ctx.revert();
  }, [loading, error, achievements]);

  return (
    <section id="achievements" className="section">
      <div className="container">
        <motion.div
          className="section-header"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.5 }}
        >
          <span className="section-eyebrow">Achievements</span>
          <h2 className="section-title">Hackathons &amp; milestones</h2>
          <p className="section-subtitle">
            Recognitions earned through rapid prototyping, system architecture, and collaborative
            problem-solving. Click any milestone to highlight details.
          </p>
        </motion.div>

        {loading && (
          <div className="skeleton-grid" aria-label="Loading achievements">
            <div className="skeleton-box" style={{ height: 130 }} />
            <div className="skeleton-box" style={{ height: 130 }} />
          </div>
        )}

        {!loading && error && (
          <div className="state-card" role="alert">
            <AlertCircle size={26} color="#5BC0BE" style={{ marginBottom: 10 }} />
            <p style={{ marginBottom: 14 }}>{error}</p>
            <button type="button" className="btn btn-secondary" onClick={loadAchievements}>
              <RefreshCw size={16} />
              Retry
            </button>
          </div>
        )}

        {!loading && !error && (
          <div ref={timelineRef} className="timeline">
            <div className="timeline-line-track" aria-hidden="true">
              <div ref={lineFillRef} className="timeline-line-fill" />
            </div>

            {achievements.map((item, idx) => {
              const id = item.id || item.event;
              const isExpanded = selectedId === id;

              return (
                <motion.div
                  key={id}
                  className="timeline-item"
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, amount: 0.25 }}
                  transition={{ duration: 0.45, delay: idx * 0.08 }}
                >
                  <div className="timeline-marker" aria-hidden="true">
                    <div className="timeline-marker-dot" />
                  </div>

                  <motion.article
                    className={`achievement-card ${isExpanded ? 'is-selected' : ''}`}
                    onClick={() => setSelectedId(isExpanded ? null : id)}
                    whileHover={{ x: 6 }}
                    transition={{ duration: 0.2 }}
                    role="button"
                    tabIndex={0}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter' || e.key === ' ') {
                        e.preventDefault();
                        setSelectedId(isExpanded ? null : id);
                      }
                    }}
                  >
                    <motion.div
                      className="achievement-icon"
                      aria-hidden="true"
                      whileHover={{ rotate: [-6, 6, 0], scale: 1.08 }}
                      transition={{ duration: 0.35 }}
                    >
                      {idx < 2 ? <Trophy size={22} /> : <Award size={22} />}
                    </motion.div>

                    <div style={{ flex: 1 }}>
                      <div className="achievement-header-row">
                        <h3 className="achievement-title">{item.event}</h3>
                        {item.highlight && (
                          <span className="achievement-badge">{item.highlight}</span>
                        )}
                      </div>
                      <p className="achievement-award">{item.award}</p>
                      <p className="achievement-desc">{item.description}</p>
                    </div>
                  </motion.article>
                </motion.div>
              );
            })}
          </div>
        )}
      </div>
    </section>
  );
}
