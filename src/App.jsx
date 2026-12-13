import { useEffect, useState } from 'react';
import { AnimatePresence, MotionConfig } from 'framer-motion';
import { Route, Routes, useLocation } from 'react-router-dom';
import CommandPalette from './components/CommandPalette';
import Footer from './components/Footer';
import Navbar from './components/Navbar';
import ScrollProgressBar from './components/ScrollProgressBar';
import ScrollToTop from './components/ScrollToTop';
import AdminPage from './pages/AdminPage';
import CertificatesPage from './pages/CertificatesPage';
import ContactPage from './pages/ContactPage';
import CvPage from './pages/CvPage';
import ExperiencePage from './pages/ExperiencePage';
import GigsPage from './pages/GigsPage';
import HomePage from './pages/HomePage';
import NotFoundPage from './pages/NotFoundPage';
import ProjectCaseStudyPage from './pages/ProjectCaseStudyPage';
import ProjectsPage from './pages/ProjectsPage';

export default function App() {
  const location = useLocation();
  const isAdminRoute = location.pathname.startsWith('/admin');
  const [commandOpen, setCommandOpen] = useState(false);

  // Global Ctrl+K / Cmd+K shortcut for Spotlight Command Palette
  useEffect(() => {
    const handleKeyDown = (e) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setCommandOpen((prev) => !prev);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  return (
    <MotionConfig reducedMotion="user">
      <ScrollToTop />
      <ScrollProgressBar />
      <CommandPalette open={commandOpen} onClose={() => setCommandOpen(false)} />

      <div className="bg-architectural-grid flex min-h-screen flex-col text-[#0F172A] transition-colors dark:text-[#F8FAFC]">
        {!isAdminRoute && (
          <a
            href="#main-content"
            className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:rounded-lg focus:bg-[#2563EB] focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-white"
          >
            Skip to main content
          </a>
        )}

        {!isAdminRoute && (
          <Navbar onOpenCommandPalette={() => setCommandOpen(true)} />
        )}

        <main id="main-content" className="flex-1">
          <AnimatePresence mode="wait">
            <Routes location={location} key={location.pathname}>
              <Route path="/" element={<HomePage />} />
              <Route path="/projects" element={<ProjectsPage />} />
              <Route path="/projects/:slug" element={<ProjectCaseStudyPage />} />
              <Route path="/gigs" element={<GigsPage />} />
              <Route path="/experience" element={<ExperiencePage />} />
              <Route path="/certificates" element={<CertificatesPage />} />
              <Route path="/contact" element={<ContactPage />} />
              <Route path="/cv" element={<CvPage />} />
              <Route path="/admin" element={<AdminPage />} />
              <Route path="*" element={<NotFoundPage />} />
            </Routes>
          </AnimatePresence>
        </main>

        {!isAdminRoute && <Footer />}
      </div>
    </MotionConfig>
  );
}
