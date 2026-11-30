// src/App.tsx
import { useState, useEffect } from 'react';
import { BrowserRouter, Routes, Route, useLocation } from 'react-router-dom';
import Navbar from './components/layout/Navbar';
import Footer from './components/layout/Footer';
import ScrollProgress from './components/common/ScrollProgress';
import BackToTop from './components/common/BackToTop';
import ResumeModal from './components/common/ResumeModal';
import Home from './pages/Home';
import ProjectDetails from './pages/ProjectDetails';
import NotFound from './pages/NotFound';
import { useTheme } from './hooks/useTheme';

function ScrollToHash() {
  const { pathname, hash } = useLocation();
  useEffect(() => {
    if (hash) {
      const id = hash.replace('#', '');
      setTimeout(() => {
        const el = document.getElementById(id);
        if (el) {
          const top = el.getBoundingClientRect().top + window.scrollY - 72;
          window.scrollTo({ top, behavior: 'smooth' });
        }
      }, 60);
    } else if (pathname === '/') {
      window.scrollTo(0, 0);
    }
  }, [pathname, hash]);
  return null;
}

export default function App() {
  const { theme, toggleTheme } = useTheme();
  const [resumeOpen, setResumeOpen] = useState(false);

  return (
    <BrowserRouter>
      <ScrollToHash />
      <div className={theme} style={{ minHeight: '100vh', background: 'var(--color-bg)' }}>
        <ScrollProgress />
        <Navbar
          theme={theme}
          onToggleTheme={toggleTheme}
          onOpenResume={() => setResumeOpen(true)}
        />
        <Routes>
          <Route path="/" element={<Home onOpenResume={() => setResumeOpen(true)} />} />
          <Route path="/projects/:id" element={<ProjectDetails />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
        <Footer />
        <BackToTop />
        <ResumeModal isOpen={resumeOpen} onClose={() => setResumeOpen(false)} />
      </div>
    </BrowserRouter>
  );
}
