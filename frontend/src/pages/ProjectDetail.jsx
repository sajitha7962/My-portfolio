import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { AlertCircle, ArrowLeft, ExternalLink, Github } from 'lucide-react';
import { fetchProjectBySlug } from '../services/api.js';

export default function ProjectDetail() {
  const { slug } = useParams();
  const [project, setProject] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'auto' });
    let active = true;

    async function load() {
      setLoading(true);
      setError('');
      try {
        const res = await fetchProjectBySlug(slug);
        if (active) {
          setProject(res?.data || null);
        }
      } catch (err) {
        if (active) {
          setError(err?.response?.data?.message || 'Project not found or backend unavailable.');
        }
      } finally {
        if (active) setLoading(false);
      }
    }

    load();
    return () => {
      active = false;
    };
  }, [slug]);

  return (
    <section className="detail-page">
      <div className="container" style={{ maxWidth: 860 }}>
        <Link to="/" state={{ scrollTo: 'projects' }} className="btn btn-secondary">
          <ArrowLeft size={16} />
          Back to Projects
        </Link>

        {loading && (
          <div className="detail-card">
            <p style={{ color: 'var(--text-secondary)' }}>Loading project details...</p>
          </div>
        )}

        {!loading && error && (
          <div className="state-card" style={{ marginTop: 24 }} role="alert">
            <AlertCircle size={26} color="#5BC0BE" style={{ marginBottom: 10 }} />
            <p>{error}</p>
          </div>
        )}

        {!loading && !error && project && (
          <article className="detail-card">
            <span className="section-eyebrow">{project.category}</span>
            <h1 className="section-title" style={{ marginTop: 4 }}>
              {project.title}
            </h1>
            <p className="about-body" style={{ marginTop: 12 }}>
              {project.description}
            </p>

            {Array.isArray(project.highlights) && project.highlights.length > 0 && (
              <>
                <h2
                  style={{
                    fontFamily: 'var(--font-display)',
                    fontSize: '1.08rem',
                    marginTop: 24,
                  }}
                >
                  Key Highlights
                </h2>
                <ul className="detail-highlights">
                  {project.highlights.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </>
            )}

            <h2
              style={{
                fontFamily: 'var(--font-display)',
                fontSize: '1.08rem',
                marginTop: 24,
                marginBottom: 12,
              }}
            >
              Technologies
            </h2>
            <div className="project-tech-list" style={{ marginBottom: 28 }}>
              {(project.technologies || []).map((tech) => (
                <span key={tech} className="tag-pill">
                  {tech}
                </span>
              ))}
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
                  View on GitHub
                </a>
              ) : (
                <span className="project-link-btn project-link-btn--placeholder">
                  <Github size={15} />
                  GitHub URL Placeholder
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
                <span className="project-link-btn project-link-btn--placeholder">
                  <ExternalLink size={15} />
                  Live Demo Placeholder
                </span>
              )}
            </div>
          </article>
        )}
      </div>
    </section>
  );
}
