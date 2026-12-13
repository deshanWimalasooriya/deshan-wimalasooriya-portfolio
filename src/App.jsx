import { AnimatePresence, MotionConfig } from 'framer-motion';
import { Route, Routes, useLocation } from 'react-router-dom';
import Footer from './components/Footer';
import Navbar from './components/Navbar';
import ScrollToTop from './components/ScrollToTop';
import AdminPage from './pages/AdminPage';
import CvPage from './pages/CvPage';
import HomePage from './pages/HomePage';
import NotFoundPage from './pages/NotFoundPage';
import ProjectCaseStudyPage from './pages/ProjectCaseStudyPage';

export default function App() {
  const location = useLocation();
  const isAdminRoute = location.pathname.startsWith('/admin');

  return (
    <MotionConfig reducedMotion="user">
      <ScrollToTop />
      <div className="flex min-h-screen flex-col bg-[#09090B] text-[#FAFAFA]">
        {!isAdminRoute && (
          <a
            href="#main-content"
            className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:rounded-md focus:bg-[#FAFAFA] focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-[#09090B]"
          >
            Skip to main content
          </a>
        )}

        {!isAdminRoute && <Navbar />}

        <main id="main-content" className="flex-1">
          <AnimatePresence mode="wait">
            <Routes location={location} key={location.pathname}>
              <Route path="/" element={<HomePage />} />
              <Route path="/projects/:slug" element={<ProjectCaseStudyPage />} />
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
