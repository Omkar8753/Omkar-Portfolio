import { useCallback, useMemo, useRef, useState } from 'react';
import { profile } from './data/profile.js';
import { certifications } from './data/certifications.js';
import { useTheme } from './hooks/useTheme.js';
import { useScroll } from './hooks/useScroll.js';
import Navbar from './components/Navbar.jsx';
import Hero from './components/Hero.jsx';
import About from './components/About.jsx';
import Skills from './components/Skills.jsx';
import Projects from './components/Projects.jsx';
import DinoRunner from './components/DinoRunner.jsx';
import GitHubSection from './components/GitHubSection.jsx';
import Experience from './components/Experience.jsx';
import Education from './components/Education.jsx';
import Certifications from './components/Certifications.jsx';
import Contact from './components/Contact.jsx';
import Footer from './components/Footer.jsx';
import Toast from './components/Toast.jsx';
import ScrollProgress from './components/ScrollProgress.jsx';
import BackToTop from './components/BackToTop.jsx';
import NotFound from './components/NotFound.jsx';

const GITHUB_USERNAME = import.meta.env.VITE_GITHUB_USERNAME || profile.githubUsername;

function isHomePath() {
  const base = import.meta.env.BASE_URL.replace(/\/$/, '');
  const path = window.location.pathname.replace(base, '') || '/';
  return ['/', '/index.html'].includes(path);
}

export default function App() {
  const { theme, toggleTheme, accent, setAccent } = useTheme();
  const [toasts, setToasts] = useState([]);
  const nextId = useRef(1);

  // Order of sections on the page (used for the active nav indicator).
  const sectionIds = useMemo(
    () => [
      'home', 'about', 'skills', 'projects', 'dino-runner', 'github', 'experience', 'education',
      ...(certifications.length ? ['certifications'] : []),
      'contact',
    ],
    []
  );
  const { progress, showTop, active } = useScroll(sectionIds);

  const dismiss = useCallback((id) => setToasts((t) => t.filter((x) => x.id !== id)), []);
  const notify = useCallback(
    (type, message) => {
      const id = nextId.current++;
      setToasts((t) => [...t.slice(-2), { id, type, message }]);
      setTimeout(() => dismiss(id), 5000);
    },
    [dismiss]
  );

  if (!isHomePath()) return <NotFound />;

  // The runner and GitHub sections sit between Projects and Experience but are not main nav items.
  const navLinks = profile.nav;
  const navActive = ['dino-runner', 'github'].includes(active) ? 'projects' : active === 'certifications' ? 'education' : active;

  return (
    <>
      <a className="skip-link" href="#about">Skip to content</a>
      <ScrollProgress progress={progress} />
      <div className="bg-fx" aria-hidden="true" />
      <Navbar active={navActive} links={navLinks} theme={theme} toggleTheme={toggleTheme} accent={accent} setAccent={setAccent} />
      <main>
        <Hero />
        <About />
        <Skills />
        <Projects />
        <DinoRunner />
        <GitHubSection username={GITHUB_USERNAME} />
        <Experience />
        <Education />
        <Certifications />
        <Contact notify={notify} />
      </main>
      <Footer links={navLinks} />
      <BackToTop visible={showTop} />
      <Toast toasts={toasts} onDismiss={dismiss} />
    </>
  );
}
