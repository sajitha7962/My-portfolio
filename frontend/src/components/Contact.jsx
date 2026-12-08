import { useState } from 'react';
import { motion } from 'framer-motion';
import {
  AlertCircle,
  ArrowUpRight,
  CheckCircle2,
  Code2,
  Github,
  Linkedin,
  MapPin,
  Send,
} from 'lucide-react';
import { sendContactMessage } from '../services/api.js';

const INITIAL_FORM = {
  name: '',
  email: '',
  subject: '',
  message: '',
};

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const SOCIAL_LINKS = [
  {
    name: 'GitHub',
    handle: 'github.com/sajitha7962',
    url: 'https://github.com/sajitha7962',
    icon: Github,
  },
  {
    name: 'LinkedIn',
    handle: 'linkedin.com/in/sajitha1812',
    url: 'https://linkedin.com/in/sajitha1812/',
    icon: Linkedin,
  },
  {
    name: 'LeetCode',
    handle: 'leetcode.com/u/SajithaEngineer',
    url: 'https://leetcode.com/u/SajithaEngineer/',
    icon: Code2,
  },
];

export default function Contact() {
  const [formData, setFormData] = useState(INITIAL_FORM);
  const [fieldErrors, setFieldErrors] = useState({});
  const [submitting, setSubmitting] = useState(false);
  const [status, setStatus] = useState({ type: '', message: '' });

  function validateClient(data) {
    const errors = {};
    if (!data.name.trim() || data.name.trim().length < 2) {
      errors.name = 'Please enter your name (at least 2 characters).';
    }
    if (!data.email.trim() || !EMAIL_REGEX.test(data.email.trim())) {
      errors.email = 'Please enter a valid email address.';
    }
    if (!data.subject.trim() || data.subject.trim().length < 3) {
      errors.subject = 'Please enter a subject (at least 3 characters).';
    }
    if (!data.message.trim() || data.message.trim().length < 10) {
      errors.message = 'Please enter a message (at least 10 characters).';
    }
    return errors;
  }

  function handleChange(event) {
    const { name, value } = event.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (fieldErrors[name]) {
      setFieldErrors((prev) => ({ ...prev, [name]: '' }));
    }
    if (status.message) {
      setStatus({ type: '', message: '' });
    }
  }

  async function handleSubmit(event) {
    event.preventDefault();
    const clientErrors = validateClient(formData);
    if (Object.keys(clientErrors).length > 0) {
      setFieldErrors(clientErrors);
      setStatus({
        type: 'error',
        message: 'Please fix the highlighted fields before sending.',
      });
      return;
    }

    setSubmitting(true);
    setFieldErrors({});
    setStatus({ type: '', message: '' });

    try {
      const response = await sendContactMessage({
        name: formData.name.trim(),
        email: formData.email.trim(),
        subject: formData.subject.trim(),
        message: formData.message.trim(),
      });

      setStatus({
        type: 'success',
        message: response?.message || 'Message sent successfully.',
      });
      setFormData(INITIAL_FORM);
    } catch (err) {
      const serverErrors = err?.response?.data?.errors;
      if (serverErrors && typeof serverErrors === 'object') {
        setFieldErrors(serverErrors);
      }

      const errorMessage =
        err?.response?.data?.message ||
        'Unable to reach the contact API. Please verify the backend server and database configuration.';

      setStatus({
        type: 'error',
        message: errorMessage,
      });
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <section id="contact" className="section section--alt contact-section">
      <div className="contact-bg-grid" aria-hidden="true" />

      <div className="container" style={{ position: 'relative', zIndex: 1 }}>
        <motion.div
          className="section-header"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.5 }}
        >
          <span className="section-eyebrow">Contact</span>
          <h2 className="contact-large-title">
            Let&apos;s build something <span className="hero-role-accent">meaningful</span>.
          </h2>
          <p className="section-subtitle">
            Open to software engineering internships, AI/ML collaborations, and hackathon teams.
          </p>
        </motion.div>

        <div className="contact-grid">
          <motion.aside
            className="contact-info-card"
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.5 }}
          >
            <div>
              <h3 className="about-card-title" style={{ fontSize: '1.15rem' }}>
                Get in touch
              </h3>
              <p className="about-card-text">
                Whether you have a project idea, an internship opportunity, or a technical question,
                feel free to send a message or connect with me directly.
              </p>
            </div>

            <div className="about-card-text" style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
              <MapPin size={17} color="#5BC0BE" />
              <span>Sri Eshwar College of Engineering, Coimbatore</span>
            </div>

            <div className="contact-social-list">
              {SOCIAL_LINKS.map((item) => {
                const Icon = item.icon;
                return (
                  <motion.a
                    key={item.name}
                    href={item.url}
                    target="_blank"
                    rel="noreferrer"
                    className="contact-social-item"
                    whileHover={{ x: 4 }}
                    transition={{ duration: 0.18 }}
                  >
                    <span style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                      <Icon size={17} color="#5BC0BE" />
                      <span>
                        <strong style={{ color: 'var(--text-primary)' }}>{item.name}</strong>
                        <span style={{ display: 'block', fontSize: '0.8rem' }}>{item.handle}</span>
                      </span>
                    </span>
                    <ArrowUpRight size={16} />
                  </motion.a>
                );
              })}
            </div>
          </motion.aside>

          <motion.div
            className="contact-form-card"
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.5, delay: 0.1 }}
          >
            <form className="contact-form" onSubmit={handleSubmit} noValidate>
              <div className="form-row">
                <div className="form-field">
                  <label htmlFor="contact-name" className="form-label">
                    Name
                  </label>
                  <input
                    id="contact-name"
                    name="name"
                    type="text"
                    className="form-input"
                    placeholder="Your name"
                    value={formData.name}
                    onChange={handleChange}
                    aria-invalid={Boolean(fieldErrors.name)}
                    required
                  />
                  {fieldErrors.name && <span className="field-error">{fieldErrors.name}</span>}
                </div>

                <div className="form-field">
                  <label htmlFor="contact-email" className="form-label">
                    Email
                  </label>
                  <input
                    id="contact-email"
                    name="email"
                    type="email"
                    className="form-input"
                    placeholder="you@example.com"
                    value={formData.email}
                    onChange={handleChange}
                    aria-invalid={Boolean(fieldErrors.email)}
                    required
                  />
                  {fieldErrors.email && <span className="field-error">{fieldErrors.email}</span>}
                </div>
              </div>

              <div className="form-field">
                <label htmlFor="contact-subject" className="form-label">
                  Subject
                </label>
                <input
                  id="contact-subject"
                  name="subject"
                  type="text"
                  className="form-input"
                  placeholder="Project inquiry, internship, or collaboration"
                  value={formData.subject}
                  onChange={handleChange}
                  aria-invalid={Boolean(fieldErrors.subject)}
                  required
                />
                {fieldErrors.subject && <span className="field-error">{fieldErrors.subject}</span>}
              </div>

              <div className="form-field">
                <label htmlFor="contact-message" className="form-label">
                  Message
                </label>
                <textarea
                  id="contact-message"
                  name="message"
                  className="form-textarea"
                  placeholder="Write your message here..."
                  value={formData.message}
                  onChange={handleChange}
                  aria-invalid={Boolean(fieldErrors.message)}
                  required
                />
                {fieldErrors.message && <span className="field-error">{fieldErrors.message}</span>}
              </div>

              {status.message && (
                <div
                  className={`status-banner ${
                    status.type === 'success' ? 'status-banner--success' : 'status-banner--error'
                  }`}
                  role="status"
                >
                  {status.type === 'success' ? (
                    <CheckCircle2 size={18} color="#5BC0BE" style={{ flexShrink: 0, marginTop: 2 }} />
                  ) : (
                    <AlertCircle size={18} color="#5BC0BE" style={{ flexShrink: 0, marginTop: 2 }} />
                  )}
                  <span>{status.message}</span>
                </div>
              )}

              <div>
                <motion.button
                  type="submit"
                  className="btn btn-primary"
                  disabled={submitting}
                  whileHover={{ scale: 1.03, y: -2 }}
                  whileTap={{ scale: 0.97 }}
                >
                  <Send size={16} />
                  {submitting ? 'Sending...' : 'Send Message'}
                </motion.button>
              </div>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
