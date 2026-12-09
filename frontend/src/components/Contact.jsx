import { useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { AlertCircle, CheckCircle2, Github, Linkedin, Loader2, Mail, Phone, Send } from 'lucide-react';
import api from '../services/api.js';

const INITIAL_FORM = {
  name: '',
  email: '',
  subject: '',
  message: '',
};

export default function Contact() {
  const [form, setForm] = useState(INITIAL_FORM);
  const [status, setStatus] = useState({ type: 'idle', message: '', fieldErrors: {} });
  const lastSubmittedHashRef = useRef('');

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    if (status.fieldErrors[name]) {
      setStatus((prev) => ({
        ...prev,
        fieldErrors: { ...prev.fieldErrors, [name]: undefined },
      }));
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (status.type === 'loading') return;

    const submissionHash = `${form.email.trim().toLowerCase()}::${form.subject.trim()}::${form.message.trim()}`;
    if (submissionHash && submissionHash === lastSubmittedHashRef.current) {
      setStatus({
        type: 'error',
        message: 'You already submitted this exact message. Please modify it or wait a moment.',
        fieldErrors: {},
      });
      return;
    }

    setStatus({ type: 'loading', message: '', fieldErrors: {} });

    try {
      const response = await api.post('/contact', form);
      lastSubmittedHashRef.current = submissionHash;
      setStatus({
        type: 'success',
        message: response.data?.message || 'Thank you for reaching out! Your message has been received.',
        fieldErrors: {},
      });
      setForm(INITIAL_FORM);
    } catch (error) {
      const data = error.response?.data;
      setStatus({
        type: 'error',
        message:
          data?.message ||
          'Unable to send your message right now. Please try again or connect via LinkedIn or GitHub.',
        fieldErrors: data?.errors || {},
      });
    }
  };

  return (
    <section id="contact" className="relative py-24 md:py-28">
      <div className="section-container">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.55 }}
          className="max-w-2xl"
        >
          <span className="font-mono text-xs uppercase tracking-[0.22em] text-[#DB2777] font-semibold">
            06 / Get In Touch
          </span>
          <h2 className="mt-3 text-3xl sm:text-4xl font-extrabold text-white">
            Let&apos;s <span className="text-gradient-plum">Connect</span>
          </h2>
          <p className="mt-3 text-sm sm:text-base text-[#C4B5FD]">
            Have a software engineering opportunity, project collaboration, or technical inquiry?
            Send a message directly below.
          </p>
        </motion.div>

        <div className="mt-12 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Contact Info Panel */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 0.55 }}
            className="lg:col-span-5 glass-card rounded-2xl p-6 sm:p-8 space-y-6"
          >
            <div>
              <h3 className="text-xl font-bold text-white">Direct Channels</h3>
              <p className="mt-2 text-sm text-[#C4B5FD] leading-relaxed">
                Messages submitted through the form are validated, stored securely in MongoDB, and
                dispatched via server-side email notifications.
              </p>
            </div>

            <div className="space-y-3">
              <a
                href="https://github.com/sajitha7962"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-3.5 p-4 rounded-xl bg-[#190D24] border border-[#493451] hover:border-[#DB2777] transition-colors group"
              >
                <div className="w-10 h-10 rounded-lg bg-[#30143A] flex items-center justify-center text-[#DB2777]">
                  <Github className="w-5 h-5" />
                </div>
                <div>
                  <p className="text-sm font-semibold text-white group-hover:text-[#DB2777] transition-colors">
                    GitHub
                  </p>
                  <p className="text-xs font-mono text-[#C4B5FD]">github.com/sajitha7962</p>
                </div>
              </a>

              <a
                href="https://linkedin.com/in/sajitha1812/"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-3.5 p-4 rounded-xl bg-[#190D24] border border-[#493451] hover:border-[#DB2777] transition-colors group"
              >
                <div className="w-10 h-10 rounded-lg bg-[#30143A] flex items-center justify-center text-[#DB2777]">
                  <Linkedin className="w-5 h-5" />
                </div>
                <div>
                  <p className="text-sm font-semibold text-white group-hover:text-[#DB2777] transition-colors">
                    LinkedIn
                  </p>
                  <p className="text-xs font-mono text-[#C4B5FD]">linkedin.com/in/sajitha1812</p>
                </div>
              </a>

              <a
                href="tel:8056157793"
                className="flex items-center gap-3.5 p-4 rounded-xl bg-[#190D24] border border-[#493451] hover:border-[#DB2777] transition-colors group"
              >
                <div className="w-10 h-10 rounded-lg bg-[#30143A] flex items-center justify-center text-[#DB2777]">
                  <Phone className="w-5 h-5" />
                </div>
                <div>
                  <p className="text-sm font-semibold text-white group-hover:text-[#DB2777] transition-colors">
                    Phone
                  </p>
                  <p className="text-xs font-mono text-[#C4B5FD]">8056157793</p>
                </div>
              </a>

              <div className="flex items-center gap-3.5 p-4 rounded-xl bg-[#190D24] border border-[#493451]">
                <div className="w-10 h-10 rounded-lg bg-[#30143A] flex items-center justify-center text-[#DB2777]">
                  <Mail className="w-5 h-5" />
                </div>
                <div>
                  <p className="text-sm font-semibold text-white">Location</p>
                  <p className="text-xs font-mono text-[#C4B5FD]">Coimbatore, Tamil Nadu, India</p>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Contact Form */}
          <motion.form
            onSubmit={handleSubmit}
            noValidate
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 0.55, delay: 0.1 }}
            className="lg:col-span-7 glass-card rounded-2xl p-6 sm:p-8 space-y-5"
          >
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              <div>
                <label htmlFor="contact-name" className="block text-xs font-mono uppercase tracking-wider text-[#C4B5FD] mb-2">
                  Name
                </label>
                <input
                  id="contact-name"
                  name="name"
                  type="text"
                  required
                  value={form.name}
                  onChange={handleChange}
                  placeholder="Your full name"
                  className="w-full px-4 py-3 rounded-xl bg-[#0A0612] border border-[#493451] focus:border-[#DB2777] focus:outline-none text-sm text-white placeholder:text-[#C4B5FD]/40 transition-colors"
                />
                {status.fieldErrors.name && (
                  <p className="mt-1.5 text-xs text-[#DB2777]">{status.fieldErrors.name}</p>
                )}
              </div>

              <div>
                <label htmlFor="contact-email" className="block text-xs font-mono uppercase tracking-wider text-[#C4B5FD] mb-2">
                  Email
                </label>
                <input
                  id="contact-email"
                  name="email"
                  type="email"
                  required
                  value={form.email}
                  onChange={handleChange}
                  placeholder="you@example.com"
                  className="w-full px-4 py-3 rounded-xl bg-[#0A0612] border border-[#493451] focus:border-[#DB2777] focus:outline-none text-sm text-white placeholder:text-[#C4B5FD]/40 transition-colors"
                />
                {status.fieldErrors.email && (
                  <p className="mt-1.5 text-xs text-[#DB2777]">{status.fieldErrors.email}</p>
                )}
              </div>
            </div>

            <div>
              <label htmlFor="contact-subject" className="block text-xs font-mono uppercase tracking-wider text-[#C4B5FD] mb-2">
                Subject
              </label>
              <input
                id="contact-subject"
                name="subject"
                type="text"
                required
                value={form.subject}
                onChange={handleChange}
                placeholder="Project collaboration, opportunity, or inquiry"
                className="w-full px-4 py-3 rounded-xl bg-[#0A0612] border border-[#493451] focus:border-[#DB2777] focus:outline-none text-sm text-white placeholder:text-[#C4B5FD]/40 transition-colors"
              />
              {status.fieldErrors.subject && (
                <p className="mt-1.5 text-xs text-[#DB2777]">{status.fieldErrors.subject}</p>
              )}
            </div>

            <div>
              <label htmlFor="contact-message" className="block text-xs font-mono uppercase tracking-wider text-[#C4B5FD] mb-2">
                Message
              </label>
              <textarea
                id="contact-message"
                name="message"
                rows={5}
                required
                value={form.message}
                onChange={handleChange}
                placeholder="Tell me about your project or inquiry..."
                className="w-full px-4 py-3 rounded-xl bg-[#0A0612] border border-[#493451] focus:border-[#DB2777] focus:outline-none text-sm text-white placeholder:text-[#C4B5FD]/40 transition-colors resize-y"
              />
              {status.fieldErrors.message && (
                <p className="mt-1.5 text-xs text-[#DB2777]">{status.fieldErrors.message}</p>
              )}
            </div>

            <AnimatePresence mode="wait">
              {status.type === 'success' && (
                <motion.div
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0 }}
                  className="flex items-start gap-2.5 p-4 rounded-xl bg-[#30143A] border border-[#DB2777]/60 text-sm text-white"
                >
                  <CheckCircle2 className="w-5 h-5 text-[#DB2777] shrink-0 mt-0.5" />
                  <span>{status.message}</span>
                </motion.div>
              )}

              {status.type === 'error' && (
                <motion.div
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0 }}
                  className="flex items-start gap-2.5 p-4 rounded-xl bg-[#25102F] border border-[#DB2777] text-sm text-[#C4B5FD]"
                >
                  <AlertCircle className="w-5 h-5 text-[#DB2777] shrink-0 mt-0.5" />
                  <span>{status.message}</span>
                </motion.div>
              )}
            </AnimatePresence>

            <motion.button
              type="submit"
              disabled={status.type === 'loading'}
              whileHover={{ scale: status.type === 'loading' ? 1 : 1.02 }}
              whileTap={{ scale: 0.98 }}
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-xl bg-gradient-btn text-white font-semibold text-sm shadow-[0_10px_28px_rgba(219,39,119,0.35)] disabled:opacity-60 cursor-pointer"
            >
              {status.type === 'loading' ? (
                <>
                  <Loader2 className="w-4 h-4 animate-spin" />
                  Sending Message...
                </>
              ) : (
                <>
                  <Send className="w-4 h-4" />
                  Send Message
                </>
              )}
            </motion.button>
          </motion.form>
        </div>
      </div>
    </section>
  );
}
