import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Download, ExternalLink, Eye, EyeOff, FileText } from 'lucide-react';

const RESUME_URL = '/resume/Sajitha_Resume.pdf';

export default function ResumeSection() {
  const [showPreview, setShowPreview] = useState(false);

  return (
    <section id="resume" className="relative py-20 md:py-24 bg-[#190D24]/45 border-y border-[#493451]/50">
      <div className="section-container">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.55 }}
          className="gradient-border-card rounded-3xl p-6 sm:p-10"
        >
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-7 space-y-4">
              <span className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.22em] text-[#DB2777] font-semibold">
                <FileText className="w-4 h-4" />
                Curriculum Vitae
              </span>
              <h2 className="text-3xl sm:text-4xl font-extrabold text-white">
                Resume &amp; <span className="text-gradient-plum">Credentials</span>
              </h2>
              <p className="text-sm sm:text-base text-[#C4B5FD] max-w-xl leading-relaxed">
                Download my latest resume PDF, open it in a new browser tab, or preview the
                document directly below.
              </p>
            </div>

            <div className="lg:col-span-5 flex flex-wrap lg:justify-end gap-3">
              <motion.a
                href={RESUME_URL}
                download="Sajitha_Resume.pdf"
                whileHover={{ scale: 1.03, y: -2 }}
                whileTap={{ scale: 0.98 }}
                className="inline-flex items-center gap-2 px-5 py-3.5 rounded-xl bg-gradient-btn text-white text-sm font-semibold shadow-[0_10px_28px_rgba(219,39,119,0.35)]"
              >
                <Download className="w-4 h-4" />
                Download Resume
              </motion.a>

              <motion.a
                href={RESUME_URL}
                target="_blank"
                rel="noopener noreferrer"
                whileHover={{ scale: 1.03, y: -2 }}
                whileTap={{ scale: 0.98 }}
                className="inline-flex items-center gap-2 px-5 py-3.5 rounded-xl bg-[#25102F] border border-[#493451] hover:border-[#DB2777] text-white text-sm font-semibold transition-colors"
              >
                <ExternalLink className="w-4 h-4 text-[#DB2777]" />
                Open Resume
              </motion.a>

              <motion.button
                type="button"
                onClick={() => setShowPreview((prev) => !prev)}
                whileHover={{ scale: 1.03, y: -2 }}
                whileTap={{ scale: 0.98 }}
                className="inline-flex items-center gap-2 px-5 py-3.5 rounded-xl bg-[#30143A] border border-[#493451] hover:border-[#C4B5FD] text-[#C4B5FD] hover:text-white text-sm font-semibold transition-colors cursor-pointer"
              >
                {showPreview ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                {showPreview ? 'Hide Preview' : 'Preview PDF'}
              </motion.button>
            </div>
          </div>

          <AnimatePresence>
            {showPreview && (
              <motion.div
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: 'auto' }}
                exit={{ opacity: 0, height: 0 }}
                transition={{ duration: 0.3 }}
                className="overflow-hidden"
              >
                <div className="mt-8 rounded-2xl overflow-hidden border border-[#493451] bg-[#0A0612] h-[560px]">
                  <iframe
                    src={RESUME_URL}
                    title="Sajitha M. Resume Preview"
                    className="w-full h-full border-0"
                  />
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
}
