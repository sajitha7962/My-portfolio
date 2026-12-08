import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion';
import { ArrowUpRight, ExternalLink, Github } from 'lucide-react';

/**
 * CSS-based software product preview mockup tailored to each project's domain.
 * Clearly represents a conceptual UI/architecture preview rather than a screenshot.
 */
function ProductMockup({ project }) {
  const id = project.id;

  return (
    <div className="mockup-window">
      <div className="mockup-topbar">
        <span className="mockup-dots">
          <i />
          <i />
          <i />
        </span>
        <span className="mockup-url">{project.slug}.app</span>
      </div>

      <div className="mockup-canvas">
        {id === 'terrasow' && (
          <div className="mockup-layout-grid">
            <div className="mockup-metric">
              <span className="mockup-label">ROVER MODE</span>
              <span className="mockup-val">AUTONOMOUS</span>
            </div>
            <div className="mockup-metric">
              <span className="mockup-label">CROP PROFILE</span>
              <span className="mockup-val">MULTI-CROP</span>
            </div>
            <div className="mockup-bar-row">
              <span style={{ width: '78%' }} />
              <span style={{ width: '54%' }} />
            </div>
          </div>
        )}

        {id === 'energyguard' && (
          <div className="mockup-layout-grid">
            <div className="mockup-metric">
              <span className="mockup-label">NILM ENGINE</span>
              <span className="mockup-val">ACTIVE</span>
            </div>
            <div className="mockup-metric">
              <span className="mockup-label">ANOMALY SCAN</span>
              <span className="mockup-val">ML MONITOR</span>
            </div>
            <div className="mockup-wave" aria-hidden="true">
              <span />
              <span />
              <span />
              <span />
              <span />
              <span />
            </div>
          </div>
        )}

        {id === 'stock-prediction' && (
          <div className="mockup-layout-grid">
            <div className="mockup-metric">
              <span className="mockup-label">MODEL</span>
              <span className="mockup-val">XGBOOST</span>
            </div>
            <div className="mockup-metric">
              <span className="mockup-label">FEED</span>
              <span className="mockup-val">YFINANCE</span>
            </div>
            <div className="mockup-bars-chart" aria-hidden="true">
              <i style={{ height: '40%' }} />
              <i style={{ height: '62%' }} />
              <i style={{ height: '48%' }} />
              <i style={{ height: '78%' }} />
              <i style={{ height: '92%' }} />
            </div>
          </div>
        )}

        {id === 'campus-lost-found-ai' && (
          <div className="mockup-layout-grid">
            <div className="mockup-metric">
              <span className="mockup-label">VISION</span>
              <span className="mockup-val">IMAGE MATCH</span>
            </div>
            <div className="mockup-metric">
              <span className="mockup-label">SCORING</span>
              <span className="mockup-val">SIMILARITY</span>
            </div>
            <div className="mockup-bar-row">
              <span style={{ width: '86%' }} />
              <span style={{ width: '64%' }} />
            </div>
          </div>
        )}

        {id === 'eventease' && (
          <div className="mockup-layout-grid">
            <div className="mockup-metric">
              <span className="mockup-label">REST API</span>
              <span className="mockup-val">SPRING BOOT</span>
            </div>
            <div className="mockup-metric">
              <span className="mockup-label">STORAGE</span>
              <span className="mockup-val">MYSQL</span>
            </div>
            <div className="mockup-code-lines">
              <span>POST /api/events/register → 201</span>
              <span>GET  /api/events/upcoming → 200</span>
            </div>
          </div>
        )}

        {id === 'courtpulse' && (
          <div className="mockup-layout-grid">
            <div className="mockup-metric">
              <span className="mockup-label">BOOKING</span>
              <span className="mockup-val">JAVA · JDBC</span>
            </div>
            <div className="mockup-metric">
              <span className="mockup-label">DATABASE</span>
              <span className="mockup-val">MYSQL</span>
            </div>
            <div className="mockup-slots">
              <span className="slot-active">08:00</span>
              <span>09:00</span>
              <span className="slot-active">10:00</span>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

export default function ProjectCard({ project, index, onSelect }) {
  const hasGithub = Boolean(project.githubUrl && project.githubUrl.trim());
  const hasDemo = Boolean(project.demoUrl && project.demoUrl.trim());
  const cardNumber = String((index ?? 0) + 1).padStart(2, '0');

  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const sx = useSpring(x, { stiffness: 180, damping: 22 });
  const sy = useSpring(y, { stiffness: 180, damping: 22 });
  const rotateX = useTransform(sy, [-0.5, 0.5], [6, -6]);
  const rotateY = useTransform(sx, [-0.5, 0.5], [-6, 6]);

  function handleMouseMove(e) {
    if (window.matchMedia('(pointer: coarse)').matches) return;
    const rect = e.currentTarget.getBoundingClientRect();
    x.set((e.clientX - rect.left) / rect.width - 0.5);
    y.set((e.clientY - rect.top) / rect.height - 0.5);
  }

  function handleMouseLeave() {
    x.set(0);
    y.set(0);
  }

  return (
    <motion.article
      className="showcase-card"
      style={{ rotateX, rotateY, transformPerspective: 1000 }}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      onClick={() => onSelect(project)}
      role="button"
      tabIndex={0}
      onKeyDown={(e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          onSelect(project);
        }
      }}
      aria-label={`Open details for ${project.title}`}
    >
      <div className="showcase-preview" data-cursor="project">
        <div className="showcase-preview-inner">
          <ProductMockup project={project} />
        </div>
        <span className="project-preview-badge">{project.category || 'Project'}</span>
        <span className="project-preview-index">{cardNumber}</span>
      </div>

      <div className="showcase-body">
        <div>
          <h3 className="showcase-title">{project.title}</h3>
          <p className="project-desc">{project.description}</p>
        </div>

        <div>
          <div className="project-tech-list" style={{ marginBottom: 16 }}>
            {(project.technologies || []).map((tech) => (
              <span key={tech} className="tag-pill">
                {tech}
              </span>
            ))}
          </div>

          <div className="project-actions" onClick={(e) => e.stopPropagation()}>
            {hasGithub ? (
              <a
                href={project.githubUrl}
                target="_blank"
                rel="noreferrer"
                className="project-link-btn"
              >
                <Github size={14} />
                GitHub
              </a>
            ) : (
              <span
                className="project-link-btn project-link-btn--placeholder"
                title="Repository URL placeholder — editable via backend"
              >
                <Github size={14} />
                GitHub
              </span>
            )}

            {hasDemo ? (
              <a
                href={project.demoUrl}
                target="_blank"
                rel="noreferrer"
                className="project-link-btn"
              >
                <ExternalLink size={14} />
                Live Demo
              </a>
            ) : (
              <span
                className="project-link-btn project-link-btn--placeholder"
                title="Live demo URL placeholder — editable via backend"
              >
                <ExternalLink size={14} />
                Live Demo
              </span>
            )}

            <button
              type="button"
              className="project-detail-link"
              style={{ background: 'none', border: 'none', cursor: 'pointer' }}
              onClick={() => onSelect(project)}
            >
              Inspect
              <ArrowUpRight size={15} />
            </button>
          </div>
        </div>
      </div>
    </motion.article>
  );
}
