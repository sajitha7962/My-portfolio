import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUpRight, ExternalLink, Github, X } from 'lucide-react';

export default function ProjectModal({ project, onClose }) {
  useEffect(() => {
    if (!project) return undefined;
    function onKeyDown(e) {
      if (e.key === 'Escape') onClose();
    }
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [project, onClose]);

  return (
    <AnimatePresence>
      {project && (
        <motion.div
          className="modal-backdrop"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          role="dialog"
          aria-modal="true"
          aria-labelledby="project-modal-title"
        >
          <motion.div
            className="modal-panel"
            initial={{ opacity: 0, y: 28, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.96 }}
            transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
            onClick={(e) => e.stopPropagation()}
          >
            <div className="modal-header">
              <div>
                <span className="section-eyebrow" style={{ marginBottom: 4 }}>
                  {project.category}
                </span>
                <h3 id="project-modal-title" className="modal-title">
                  {project.title}
                </h3>
              </div>

              <button
                type="button"
                className="icon-close-btn"
                onClick={onClose}
                aria-label="Close project details"
              >
                <X size={18} />
              </button>
            </div>

            <p className="about-body" style={{ marginBottom: 18 }}>
              {project.description}
            </p>

            {Array.isArray(project.highlights) && project.highlights.length > 0 && (
              <div style={{ marginBottom: 20 }}>
                <h4 className="modal-subtitle">Key Features &amp; Architecture</h4>
                <ul className="detail-highlights" style={{ margin: '10px 0 0 18px' }}>
                  {project.highlights.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </div>
            )}

            <div style={{ marginBottom: 24 }}>
              <h4 className="modal-subtitle">Technology Stack</h4>
              <div className="project-tech-list" style={{ marginTop: 10 }}>
                {(project.technologies || []).map((tech) => (
                  <span key={tech} className="tag-pill">
                    {tech}
                  </span>
                ))}
              </div>
            </div>

            <div className="project-actions">
              {project.githubUrl ? (
                <a
                  href={project.githubUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="btn btn-secondary"
                >
                  <Github size={16} />
                  GitHub Repository
                </a>
              ) : (
                <span
                  className="project-link-btn project-link-btn--placeholder"
                  title="Repository URL placeholder — editable via backend"
                >
                  <Github size={15} />
                  GitHub Placeholder
                </span>
              )}

              {project.demoUrl ? (
                <a
                  href={project.demoUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="btn btn-primary"
                >
                  <ExternalLink size={16} />
                  Live Demo
                </a>
              ) : (
                <span
                  className="project-link-btn project-link-btn--placeholder"
                  title="Live demo URL placeholder — editable via backend"
                >
                  <ExternalLink size={15} />
                  Demo Placeholder
                </span>
              )}

              <Link
                to={`/projects/${project.slug}`}
                className="project-detail-link"
                onClick={onClose}
              >
                Full Page View
                <ArrowUpRight size={15} />
              </Link>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
