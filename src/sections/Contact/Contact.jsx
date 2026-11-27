import { useState } from 'react';
import { motion } from 'framer-motion';
import emailjs from '@emailjs/browser';
import {
  AlertTriangle,
  ArrowUpRight,
  CheckCircle2,
  Github,
  Linkedin,
  Loader2,
  Mail,
  MapPin,
  Send,
} from 'lucide-react';
import { PROFILE } from '../../data/profile';
import { useReducedMotionSafe } from '../../hooks/useReducedMotionSafe';
import { MagneticButton } from '../../components/common/MagneticButton';
import './Contact.css';

const INITIAL_FORM = {
  fullName: '',
  email: '',
  subject: '',
  message: '',
};

export function Contact() {
  const { reduced } = useReducedMotionSafe();
  const [form, setForm] = useState(INITIAL_FORM);
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState('idle'); // idle | sending | success | error
  const [feedback, setFeedback] = useState('');

  const { serviceId, templateId, publicKey } = PROFILE.contactService;
  const emailConfigured = Boolean(serviceId && templateId && publicKey);

  const validate = () => {
    const next = {};
    if (!form.fullName.trim() || form.fullName.trim().length < 2) {
      next.fullName = 'Please enter your full name.';
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) {
      next.email = 'Please enter a valid email address.';
    }
    if (!form.subject.trim() || form.subject.trim().length < 3) {
      next.subject = 'Please provide a brief subject.';
    }
    if (!form.message.trim() || form.message.trim().length < 10) {
      next.message = 'Please write a message of at least 10 characters.';
    }
    return next;
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: undefined }));
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const validationErrors = validate();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      setStatus('error');
      setFeedback('Please fix the highlighted fields before sending.');
      return;
    }

    if (!emailConfigured) {
      setStatus('error');
      setFeedback(
        'Email delivery service is not configured yet. Add VITE_EMAILJS_SERVICE_ID, VITE_EMAILJS_TEMPLATE_ID, and VITE_EMAILJS_PUBLIC_KEY in .env to enable live submissions, or reach out via GitHub.'
      );
      return;
    }

    try {
      setStatus('sending');
      setFeedback('');
      await emailjs.send(
        serviceId,
        templateId,
        {
          from_name: form.fullName.trim(),
          from_email: form.email.trim(),
          subject: form.subject.trim(),
          message: form.message.trim(),
        },
        { publicKey }
      );
      setStatus('success');
      setFeedback('Thank you! Your message has been delivered successfully.');
      setForm(INITIAL_FORM);
    } catch (err) {
      setStatus('error');
      setFeedback(
        err?.text || 'Delivery failed. Please verify your EmailJS configuration or try again later.'
      );
    }
  };

  return (
    <section id="contact" className="section">
      <div className="container">
        <motion.div
          className="section-header"
          initial={reduced ? false : { opacity: 0, y: 22 }}
          whileInView={reduced ? undefined : { opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
        >
          <span className="section-kicker">06 / GET IN TOUCH</span>
          <h2 className="section-title">Have something exciting in mind?</h2>
          <p className="contact-secondary-heading font-display">
            Let&apos;s build something great together.
          </p>
          <p className="section-subtitle">
            I&apos;m currently open to frontend development opportunities, internships, and
            exciting collaborations. Feel free to reach out.
          </p>
        </motion.div>

        <div className="contact-grid">
          {/* Left Info Column */}
          <motion.aside
            className="bento-card contact-info-card"
            initial={reduced ? false : { opacity: 0, y: 24 }}
            whileInView={reduced ? undefined : { opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.58 }}
          >
            <div className="contact-avail-pill font-mono">
              <span className="hero-badge-dot" aria-hidden="true" />
              <span>{PROFILE.availabilityBadge}</span>
            </div>

            <div className="contact-info-items">
              <div className="contact-info-row">
                <span className="contact-icon-box">
                  <MapPin size={18} aria-hidden="true" />
                </span>
                <div>
                  <span className="contact-k font-mono">LOCATION</span>
                  <p className="contact-v">{PROFILE.shortLocation}</p>
                </div>
              </div>

              <a
                href={PROFILE.socials.github}
                target="_blank"
                rel="noopener noreferrer"
                className="contact-info-row is-link"
              >
                <span className="contact-icon-box">
                  <Github size={18} aria-hidden="true" />
                </span>
                <div className="contact-link-text">
                  <span className="contact-k font-mono">GITHUB</span>
                  <p className="contact-v">github.com/{PROFILE.socials.githubUsername}</p>
                </div>
                <ArrowUpRight size={16} className="contact-ext" aria-hidden="true" />
              </a>

              {PROFILE.socials.linkedin && (
                <a
                  href={PROFILE.socials.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="contact-info-row is-link"
                >
                  <span className="contact-icon-box">
                    <Linkedin size={18} aria-hidden="true" />
                  </span>
                  <div className="contact-link-text">
                    <span className="contact-k font-mono">LINKEDIN</span>
                    <p className="contact-v">Connect on LinkedIn</p>
                  </div>
                  <ArrowUpRight size={16} className="contact-ext" aria-hidden="true" />
                </a>
              )}

              {PROFILE.socials.email && (
                <a
                  href={`mailto:${PROFILE.socials.email}`}
                  className="contact-info-row is-link"
                >
                  <span className="contact-icon-box">
                    <Mail size={18} aria-hidden="true" />
                  </span>
                  <div className="contact-link-text">
                    <span className="contact-k font-mono">EMAIL</span>
                    <p className="contact-v">{PROFILE.socials.email}</p>
                  </div>
                  <ArrowUpRight size={16} className="contact-ext" aria-hidden="true" />
                </a>
              )}
            </div>

            <div className="contact-note font-mono">
              {PROFILE.availabilityDetail}
            </div>
          </motion.aside>

          {/* Right Form Column */}
          <motion.form
            className="bento-card contact-form"
            onSubmit={handleSubmit}
            noValidate
            initial={reduced ? false : { opacity: 0, y: 24 }}
            whileInView={reduced ? undefined : { opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.58, delay: 0.06 }}
          >
            <div className="form-row-2">
              <div className="form-field">
                <label htmlFor="fullName" className="form-label font-mono">
                  FULL NAME
                </label>
                <input
                  id="fullName"
                  name="fullName"
                  type="text"
                  autoComplete="name"
                  placeholder="Your full name"
                  value={form.fullName}
                  onChange={handleChange}
                  aria-invalid={Boolean(errors.fullName)}
                  aria-describedby={errors.fullName ? 'err-fullName' : undefined}
                  className={`form-input ${errors.fullName ? 'has-error' : ''}`}
                />
                {errors.fullName && (
                  <span id="err-fullName" className="field-error">
                    {errors.fullName}
                  </span>
                )}
              </div>

              <div className="form-field">
                <label htmlFor="email" className="form-label font-mono">
                  EMAIL ADDRESS
                </label>
                <input
                  id="email"
                  name="email"
                  type="email"
                  autoComplete="email"
                  placeholder="you@company.com"
                  value={form.email}
                  onChange={handleChange}
                  aria-invalid={Boolean(errors.email)}
                  aria-describedby={errors.email ? 'err-email' : undefined}
                  className={`form-input ${errors.email ? 'has-error' : ''}`}
                />
                {errors.email && (
                  <span id="err-email" className="field-error">
                    {errors.email}
                  </span>
                )}
              </div>
            </div>

            <div className="form-field">
              <label htmlFor="subject" className="form-label font-mono">
                SUBJECT
              </label>
              <input
                id="subject"
                name="subject"
                type="text"
                placeholder="Frontend Internship / Project Collaboration"
                value={form.subject}
                onChange={handleChange}
                aria-invalid={Boolean(errors.subject)}
                aria-describedby={errors.subject ? 'err-subject' : undefined}
                className={`form-input ${errors.subject ? 'has-error' : ''}`}
              />
              {errors.subject && (
                <span id="err-subject" className="field-error">
                  {errors.subject}
                </span>
              )}
            </div>

            <div className="form-field">
              <label htmlFor="message" className="form-label font-mono">
                MESSAGE
              </label>
              <textarea
                id="message"
                name="message"
                rows={5}
                placeholder="Tell me about the role, project, or opportunity..."
                value={form.message}
                onChange={handleChange}
                aria-invalid={Boolean(errors.message)}
                aria-describedby={errors.message ? 'err-message' : undefined}
                className={`form-input form-textarea ${errors.message ? 'has-error' : ''}`}
              />
              {errors.message && (
                <span id="err-message" className="field-error">
                  {errors.message}
                </span>
              )}
            </div>

            {feedback && (
              <div
                className={`form-feedback ${status === 'success' ? 'is-success' : 'is-error'}`}
                role="status"
                aria-live="polite"
              >
                {status === 'success' ? (
                  <CheckCircle2 size={18} aria-hidden="true" />
                ) : (
                  <AlertTriangle size={18} aria-hidden="true" />
                )}
                <span>{feedback}</span>
              </div>
            )}

            <div className="form-footer">
              <MagneticButton
                type="submit"
                className="btn-primary contact-submit-btn"
                disabled={status === 'sending'}
              >
                {status === 'sending' ? (
                  <>
                    <Loader2 size={17} className="spin-icon" aria-hidden="true" />
                    <span>Sending…</span>
                  </>
                ) : (
                  <>
                    <span>Send Message</span>
                    <Send size={16} aria-hidden="true" />
                  </>
                )}
              </MagneticButton>

              {!emailConfigured && (
                <span className="config-hint font-mono">
                  EmailJS keys configurable in <code>.env</code>
                </span>
              )}
            </div>
          </motion.form>
        </div>
      </div>
    </section>
  );
}
