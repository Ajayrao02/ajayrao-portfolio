import { useEffect } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { FileText, Github, Mail, X } from 'lucide-react';
import { PROFILE } from '../../data/profile';
import './ResumeModal.css';

export function ResumeModal({ open, onClose }) {
  useEffect(() => {
    if (!open) return undefined;
    const onKey = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open, onClose]);

  const scrollToContact = () => {
    onClose();
    const el = document.getElementById('contact');
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          className="resume-backdrop"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          role="dialog"
          aria-modal="true"
          aria-labelledby="resume-modal-title"
        >
          <motion.div
            className="resume-modal bento-card"
            initial={{ opacity: 0, y: 18, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 12, scale: 0.97 }}
            transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
            onClick={(e) => e.stopPropagation()}
          >
            <div className="resume-modal-top">
              <div className="resume-modal-badge font-mono">
                <FileText size={14} aria-hidden="true" />
                <span>RESUME // STATUS</span>
              </div>
              <button
                type="button"
                className="resume-close-btn"
                onClick={onClose}
                aria-label="Close resume dialog"
              >
                <X size={18} />
              </button>
            </div>

            <h3 id="resume-modal-title" className="resume-modal-title">
              Resume PDF Not Yet Attached
            </h3>
            <p className="resume-modal-copy">
              To avoid serving a placeholder file, the downloadable PDF is disabled until{' '}
              <code>{PROFILE.resume.fileName}</code> is placed in{' '}
              <code>public/resume/</code> and enabled in <code>src/data/profile.js</code>.
            </p>

            <div className="resume-summary-box">
              <div>
                <span className="font-mono resume-label">CANDIDATE</span>
                <strong>{PROFILE.name}</strong>
              </div>
              <div>
                <span className="font-mono resume-label">EDUCATION</span>
                <strong>
                  {PROFILE.education.shortDegree} — {PROFILE.education.university} (
                  {PROFILE.education.expectedGraduation})
                </strong>
              </div>
              <div>
                <span className="font-mono resume-label">FOCUS</span>
                <strong>{PROFILE.role}</strong>
              </div>
            </div>

            <div className="resume-modal-actions">
              <button type="button" className="btn-primary" onClick={scrollToContact}>
                <Mail size={16} aria-hidden="true" />
                <span>Request Resume via Contact</span>
              </button>
              <a
                href={PROFILE.socials.github}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-secondary"
              >
                <Github size={16} aria-hidden="true" />
                <span>View GitHub Profile</span>
              </a>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
