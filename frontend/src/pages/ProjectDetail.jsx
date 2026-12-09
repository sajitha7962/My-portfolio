import { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowLeft, Award, CheckCircle2, ExternalLink, Github } from 'lucide-react';
import api from '../services/api.js';
import SmartImage from '../components/SmartImage.jsx';

export default function ProjectDetail() {
  const { slug } = useParams();
  const [project, setProject] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);

  useEffect(() => {
    window.scrollTo({ top: 0 });
    let active = true;
    setLoading(true);
    api
      .get(`/projects/${slug}`)
      .then((res) => {
        if (active) {
          setProject(res.data?.data || null);
          setError(false);
        }
      })
      .catch(() => {
        if (active) setError(true);
      })
      .finally(() => {
        if (active) setLoading(false);
      });
    return () => {
      active = false;
    };
  }, [slug]);

  if (loading) {
    return (
      <div className="min-h-[75vh] flex items-center justify-center pt-24">
        <div className="w-10 h-10 rounded-full border-2 border-[#493451] border-t-[#DB2777] animate-spin" />
      </div>
    );
  }

  if (error || !project) {
    return (
      <div className="min-h-[75vh] flex flex-col items-center justify-center pt-24 px-6 text-center">
        <h1 className="text-3xl font-extrabold text-white">Project Not Found</h1>
        <p className="mt-3 text-[#C4B5FD]">
          The requested project case study could not be located.
        </p>
        <Link
          to="/"
          state={{ scrollTo: 'projects' }}
          className="mt-6 inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-gradient-btn text-white text-sm font-semibold"
        >
          <ArrowLeft className="w-4 h-4" />
          Back to Projects
        </Link>
      </div>
    );
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 18 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.45 }}
      className="pt-28 pb-24"
    >
      <div className="section-container max-w-4xl">
        <Link
          to="/"
          state={{ scrollTo: 'projects' }}
          className="inline-flex items-center gap-2 text-xs font-mono text-[#C4B5FD] hover:text-[#DB2777] transition-colors"
        >
          <ArrowLeft className="w-4 h-4" />
          Back to Featured Projects
        </Link>

        <div className="mt-6">
          <span className="inline-block px-3 py-1 rounded-full bg-[#30143A] border border-[#493451] text-xs font-mono text-[#DB2777] font-semibold">
            {project.category}
          </span>
          <h1 className="mt-3 text-3xl sm:text-5xl font-extrabold text-white">
            {project.title}
          </h1>
          {project.tagline && (
            <p className="mt-2 text-base font-mono text-[#C4B5FD]">{project.tagline}</p>
          )}
        </div>

        <div className="mt-8 rounded-3xl overflow-hidden border border-[#493451] bg-[#190D24] aspect-[16/9]">
          <SmartImage
            src={project.image}
            alt={project.title}
            loading="eager"
            className="w-full h-full object-cover"
            fallbackTitle={project.title}
            fallbackSubtitle={project.image}
          />
        </div>

        <div className="mt-8 glass-card rounded-2xl p-6 sm:p-8 space-y-6">
          <div>
            <h2 className="text-lg font-bold text-white">Overview</h2>
            <p className="mt-2 text-sm sm:text-base text-[#C4B5FD] leading-relaxed">
              {project.description}
            </p>
          </div>

          {project.recognitions && project.recognitions.length > 0 && (
            <div className="rounded-xl bg-[#30143A] border border-[#DB2777]/45 p-4 space-y-2">
              <div className="flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-[#DB2777] font-semibold">
                <Award className="w-4 h-4" />
                Awards &amp; Recognitions
              </div>
              {project.recognitions.map((rec) => (
                <p key={rec} className="text-sm text-white">
                  • {rec}
                </p>
              ))}
            </div>
          )}

          {project.highlights && project.highlights.length > 0 && (
            <div>
              <h2 className="text-lg font-bold text-white mb-3">Key Features</h2>
              <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {project.highlights.map((h) => (
                  <li
                    key={h}
                    className="flex items-start gap-2.5 p-3.5 rounded-xl bg-[#190D24] border border-[#493451] text-sm text-[#C4B5FD]"
                  >
                    <CheckCircle2 className="w-4 h-4 text-[#DB2777] shrink-0 mt-0.5" />
                    <span>{h}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}

          <div>
            <h2 className="text-lg font-bold text-white mb-3">Tech Stack</h2>
            <div className="flex flex-wrap gap-2">
              {(project.technologies || []).map((t) => (
                <span
                  key={t}
                  className="px-3 py-1.5 rounded-lg bg-[#190D24] border border-[#493451] text-xs font-mono text-white"
                >
                  {t}
                </span>
              ))}
            </div>
          </div>

          <div className="pt-4 border-t border-[#493451] flex flex-wrap gap-3">
            {project.githubUrl && (
              <a
                href={project.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-[#25102F] border border-[#493451] hover:border-[#DB2777] text-white text-sm font-semibold"
              >
                <Github className="w-4 h-4 text-[#DB2777]" />
                View on GitHub
              </a>
            )}
            {project.demoUrl && (
              <a
                href={project.demoUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-gradient-btn text-white text-sm font-semibold"
              >
                <ExternalLink className="w-4 h-4" />
                Live Demo
              </a>
            )}
          </div>
        </div>
      </div>
    </motion.div>
  );
}
