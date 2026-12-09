import { useEffect } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Award, CheckCircle2, ExternalLink, Github, X } from 'lucide-react';
import { Link } from 'react-router-dom';
import SmartImage from './SmartImage.jsx';

export default function ProjectModal({ project, onClose }) {
  useEffect(() => {
    if (!project) return undefined;
    const onKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [project, onClose]);

  return (
    <AnimatePresence>
      {project && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#0A0612]/90 backdrop-blur-xl p-4 sm:p-6 overflow-y-auto"
          onClick={onClose}
          role="dialog"
          aria-modal="true"
          aria-label={project.title}
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.94, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.94, y: 20 }}
            transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
            className="relative w-full max-w-4xl rounded-2xl bg-[#190D24] border border-[#493451] shadow-[0_28px_70px_rgba(10,6,18,0.85)] overflow-hidden my-auto"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Top image banner */}
            <div className="relative h-56 sm:h-72 bg-[#0A0612] overflow-hidden">
              <SmartImage
                src={project.image}
                alt={project.title}
                loading="eager"
                className="w-full h-full object-cover"
                fallbackTitle={project.title}
                fallbackSubtitle={project.image}
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#190D24] via-transparent to-transparent" />
              <button
                type="button"
                onClick={onClose}
                aria-label="Close project details"
                className="absolute top-4 right-4 p-2.5 rounded-xl bg-[#0A0612]/80 border border-[#493451] text-white hover:bg-[#DB2777] hover:border-[#DB2777] transition-colors cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Body */}
            <div className="p-6 sm:p-8 space-y-6">
              <div>
                <span className="inline-block px-3 py-1 rounded-full text-xs font-mono font-semibold bg-[#30143A] border border-[#493451] text-[#DB2777]">
                  {project.category}
                </span>
                <h3 className="mt-3 text-2xl sm:text-3xl font-extrabold text-white">
                  {project.title}
                </h3>
                {project.tagline && (
                  <p className="mt-1 text-sm font-mono text-[#C4B5FD]">{project.tagline}</p>
                )}
                <p className="mt-4 text-sm sm:text-base text-[#C4B5FD] leading-relaxed">
                  {project.description}
                </p>
              </div>

              {project.recognitions && project.recognitions.length > 0 && (
                <div className="rounded-xl bg-[#25102F] border border-[#DB2777]/40 p-4 space-y-2">
                  <div className="flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-[#DB2777] font-semibold">
                    <Award className="w-4 h-4" />
                    Recognitions &amp; Awards
                  </div>
                  <ul className="space-y-1.5">
                    {project.recognitions.map((rec) => (
                      <li key={rec} className="text-sm text-white flex items-start gap-2">
                        <span className="w-1.5 h-1.5 rounded-full bg-[#DB2777] mt-2 shrink-0" />
                        <span>{rec}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              {project.highlights && project.highlights.length > 0 && (
                <div>
                  <h4 className="text-xs font-mono uppercase tracking-wider text-[#C4B5FD] mb-3">
                    Key Features &amp; Engineering Highlights
                  </h4>
                  <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                    {project.highlights.map((feat) => (
                      <li
                        key={feat}
                        className="flex items-start gap-2.5 text-sm text-white bg-[#25102F]/60 border border-[#493451] rounded-xl p-3"
                      >
                        <CheckCircle2 className="w-4 h-4 text-[#DB2777] shrink-0 mt-0.5" />
                        <span>{feat}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              <div>
                <h4 className="text-xs font-mono uppercase tracking-wider text-[#C4B5FD] mb-2.5">
                  Technologies Used
                </h4>
                <div className="flex flex-wrap gap-2">
                  {(project.technologies || []).map((tech) => (
                    <span
                      key={tech}
                      className="px-3 py-1 rounded-lg bg-[#30143A] border border-[#493451] text-xs font-mono text-white"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

              <div className="pt-4 border-t border-[#493451] flex flex-wrap items-center justify-between gap-3">
                <div className="flex flex-wrap gap-3">
                  {project.githubUrl && (
                    <a
                      href={project.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-[#25102F] border border-[#493451] hover:border-[#DB2777] text-sm font-semibold text-white transition-colors"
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
                      className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-gradient-btn text-sm font-semibold text-white"
                    >
                      <ExternalLink className="w-4 h-4" />
                      Live Demo
                    </a>
                  )}
                </div>

                <Link
                  to={`/projects/${project.slug}`}
                  onClick={onClose}
                  className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-[#30143A] border border-[#493451] hover:border-[#DB2777] text-sm font-semibold text-[#C4B5FD] hover:text-white transition-colors"
                >
                  Open Full Case Study
                  <ExternalLink className="w-4 h-4" />
                </Link>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
