import { useEffect, useState } from 'react';
import { BrowserRouter as Router, Route, Routes } from 'react-router-dom';
import { MotionConfig } from 'framer-motion';
import Lenis from 'lenis';
import { useTheme } from './hooks/useTheme';
import { useReducedMotionSafe } from './hooks/useReducedMotionSafe';
import { AmbientSpotlight } from './components/common/AmbientSpotlight';
import { PageReveal } from './components/common/PageReveal';
import { ResumeModal } from './components/common/ResumeModal';
import { Navbar } from './components/layout/Navbar';
import { Footer } from './components/layout/Footer';
import { HomePage } from './pages/HomePage';
import { ProjectCaseStudyPage } from './pages/ProjectCaseStudyPage';

export default function App() {
  const { theme, toggleTheme } = useTheme();
  const { reduced, isTouch } = useReducedMotionSafe();
  const [resumeModalOpen, setResumeModalOpen] = useState(false);

  useEffect(() => {
    if (reduced || isTouch) return undefined;

    const lenis = new Lenis({
      duration: 1.08,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
    });
    window.__lenis = lenis;

    let rafId = 0;
    const raf = (time) => {
      lenis.raf(time);
      rafId = requestAnimationFrame(raf);
    };
    rafId = requestAnimationFrame(raf);

    return () => {
      cancelAnimationFrame(rafId);
      if (window.__lenis === lenis) delete window.__lenis;
      lenis.destroy();
    };
  }, [reduced, isTouch]);

  return (
    <MotionConfig reducedMotion="user">
      <Router>
        <a href="#main-content" className="skip-link">
          Skip to main content
        </a>

        <PageReveal />
        <AmbientSpotlight />

        <Navbar
          theme={theme}
          onToggleTheme={toggleTheme}
          onOpenResume={() => setResumeModalOpen(true)}
        />

        <Routes>
          <Route
            path="/"
            element={<HomePage onOpenResume={() => setResumeModalOpen(true)} />}
          />
          <Route path="/projects/:slug" element={<ProjectCaseStudyPage />} />
          <Route
            path="*"
            element={<HomePage onOpenResume={() => setResumeModalOpen(true)} />}
          />
        </Routes>

        <Footer />

        <ResumeModal
          open={resumeModalOpen}
          onClose={() => setResumeModalOpen(false)}
        />
      </Router>
    </MotionConfig>
  );
}
