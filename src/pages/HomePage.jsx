import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { Hero } from '../sections/Hero/Hero';
import { TechMarquee } from '../sections/Hero/TechMarquee';
import { About } from '../sections/About/About';
import { Skills } from '../sections/Skills/Skills';
import { Projects } from '../sections/Projects/Projects';
import { Journey } from '../sections/Journey/Journey';
import { GitHubSection } from '../sections/GitHub/GitHubSection';
import { Contact } from '../sections/Contact/Contact';

export function HomePage({ onOpenResume }) {
  const location = useLocation();

  useEffect(() => {
    const targetId = location.state?.scrollTo;
    if (targetId) {
      const timer = window.setTimeout(() => {
        document.getElementById(targetId)?.scrollIntoView({ behavior: 'smooth' });
      }, 80);
      return () => window.clearTimeout(timer);
    }
    return undefined;
  }, [location.state]);

  return (
    <main id="main-content">
      <Hero onOpenResume={onOpenResume} />
      <TechMarquee />
      <About />
      <Skills />
      <Projects />
      <Journey />
      <GitHubSection />
      <Contact />
    </main>
  );
}
