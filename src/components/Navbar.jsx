import { useEffect, useRef, useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { Github, Menu, X } from 'lucide-react';
import { PROFILE, extractGithubHandle } from '../data/profile';
import { useProfile } from '../context/ProfileContext';
import { EASE_OUT } from '../lib/motion';

const NAV_LINKS = [
  { id: 'about', label: 'About' },
  { id: 'projects', label: 'Projects' },
  { id: 'stack', label: 'Tech Stack' },
  { id: 'experience', label: 'Experience' },
  { id: 'services', label: 'Services' },
];

export default function Navbar() {
  const { profile } = useProfile();
  const githubHandle = extractGithubHandle(profile.githubUrl);
  const location = useLocation();
  const navigate = useNavigate();
  const isHome = location.pathname === '/';

  const [activeSection, setActiveSection] = useState('');
  const [mobileOpen, setMobileOpen] = useState(false);
  const toggleBtnRef = useRef(null);

  // Scroll-spy for home page sections
  useEffect(() => {
    if (!isHome) {
      setActiveSection('');
      return;
    }

    const sectionIds = ['home', ...NAV_LINKS.map((l) => l.id), 'contact'];
    const handleScroll = () => {
      const scrollY = window.scrollY + 140;
      let current = '';

      for (const id of sectionIds) {
        const el = document.getElementById(id);
        if (el) {
          const top = el.offsetTop;
          const height = el.offsetHeight;
          if (scrollY >= top && scrollY < top + height) {
            current = id;
          }
        }
      }

      if (current && NAV_LINKS.some((l) => l.id === current)) {
        setActiveSection(current);
      } else if (current === 'home' || current === 'contact' || window.scrollY < 260) {
        setActiveSection('');
      }
    };

    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, [isHome]);

  // Close mobile drawer on Escape
  useEffect(() => {
    if (!mobileOpen) return;
    const onKeyDown = (e) => {
      if (e.key === 'Escape') {
        setMobileOpen(false);
        toggleBtnRef.current?.focus();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [mobileOpen]);

  // Close drawer on route change
  useEffect(() => {
    setMobileOpen(false);
  }, [location.pathname, location.hash]);

  const handleSectionNavigation = (sectionId) => {
    setMobileOpen(false);
    if (isHome) {
      const el = document.getElementById(sectionId);
      if (el) {
        el.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    } else {
      navigate(`/#${sectionId}`);
    }
  };

  return (
    <header className="no-print sticky top-0 z-50 border-b border-[#27272A] bg-[#09090B]/85 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-[1160px] items-center justify-between px-4 sm:px-6 lg:px-8">
        {/* Top-left Logo returning to #home (Jakob's Law) */}
        <a
          href={isHome ? '#home' : '/#home'}
          onClick={(e) => {
            e.preventDefault();
            handleSectionNavigation('home');
          }}
          className="inline-flex min-h-[44px] min-w-[44px] items-center rounded-md px-2 font-mono text-base font-semibold tracking-tight text-[#FAFAFA] transition-colors hover:text-[#38BDF8]"
          aria-label={`${profile.fullName} — Return to top`}
        >
          <span>{PROFILE.monogram}</span>
        </a>

        {/* Center Navigation (Hick's Law: 5 core links) */}
        <nav
          aria-label="Primary Navigation"
          className="hidden items-center gap-1 md:flex"
        >
          {NAV_LINKS.map((item) => {
            const isActive = isHome && activeSection === item.id;
            return (
              <a
                key={item.id}
                href={isHome ? `#${item.id}` : `/#${item.id}`}
                onClick={(e) => {
                  e.preventDefault();
                  handleSectionNavigation(item.id);
                }}
                aria-current={isActive ? 'location' : undefined}
                className={`relative inline-flex min-h-[44px] items-center px-3.5 text-sm font-medium transition-colors ${
                  isActive
                    ? 'text-[#FAFAFA]'
                    : 'text-[#A1A1AA] hover:text-[#FAFAFA]'
                }`}
              >
                <span>{item.label}</span>
                {isActive && (
                  <motion.span
                    layoutId="navbar-active-indicator"
                    transition={{ duration: 0.25, ease: EASE_OUT }}
                    className="absolute inset-x-3.5 bottom-2 h-[2px] rounded-full bg-[#38BDF8]"
                    aria-hidden="true"
                  />
                )}
              </a>
            );
          })}
        </nav>

        {/* Right Actions: GitHub icon button + Primary CTA "Hire Me" */}
        <div className="flex items-center gap-2">
          <a
            href={profile.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`GitHub profile (${githubHandle})`}
            title={`GitHub: ${githubHandle}`}
            className="inline-flex min-h-[44px] min-w-[44px] items-center justify-center rounded-md border border-[#27272A] bg-[#111113] text-[#A1A1AA] transition-colors hover:border-[#3F3F46] hover:bg-[#18181B] hover:text-[#FAFAFA]"
          >
            <Github className="h-[18px] w-[18px]" strokeWidth={1.5} aria-hidden="true" />
          </a>

          <motion.a
            href={isHome ? '#contact' : '/#contact'}
            onClick={(e) => {
              e.preventDefault();
              handleSectionNavigation('contact');
            }}
            whileTap={{ scale: 0.98 }}
            className="hidden min-h-[44px] items-center justify-center rounded-md bg-[#FAFAFA] px-4 text-sm font-semibold text-[#09090B] transition-colors hover:bg-[#E4E4E7] sm:inline-flex"
          >
            Hire Me
          </motion.a>

          {/* Mobile Drawer Trigger */}
          <button
            ref={toggleBtnRef}
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-controls="mobile-navigation-drawer"
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="inline-flex min-h-[44px] min-w-[44px] items-center justify-center rounded-md border border-[#27272A] bg-[#111113] text-[#FAFAFA] transition-colors hover:border-[#3F3F46] hover:bg-[#18181B] md:hidden"
          >
            {mobileOpen ? (
              <X className="h-5 w-5" strokeWidth={1.5} aria-hidden="true" />
            ) : (
              <Menu className="h-5 w-5" strokeWidth={1.5} aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {/* Accessible Mobile Slide-Down Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            id="mobile-navigation-drawer"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.24, ease: EASE_OUT }}
            className="overflow-hidden border-t border-[#27272A] bg-[#09090B] md:hidden"
          >
            <nav
              aria-label="Mobile Navigation"
              className="mx-auto flex max-w-[1160px] flex-col gap-1 px-4 py-4"
            >
              {NAV_LINKS.map((item) => {
                const isActive = isHome && activeSection === item.id;
                return (
                  <a
                    key={item.id}
                    href={isHome ? `#${item.id}` : `/#${item.id}`}
                    onClick={(e) => {
                      e.preventDefault();
                      handleSectionNavigation(item.id);
                    }}
                    aria-current={isActive ? 'location' : undefined}
                    className={`flex min-h-[44px] items-center justify-between rounded-md px-3 text-sm font-medium transition-colors ${
                      isActive
                        ? 'bg-[#18181B] text-[#FAFAFA]'
                        : 'text-[#A1A1AA] hover:bg-[#111113] hover:text-[#FAFAFA]'
                    }`}
                  >
                    <span>{item.label}</span>
                    {isActive && (
                      <span className="h-1.5 w-1.5 rounded-full bg-[#38BDF8]" aria-hidden="true" />
                    )}
                  </a>
                );
              })}

              <div className="mt-2 border-t border-[#27272A] pt-3">
                <a
                  href={isHome ? '#contact' : '/#contact'}
                  onClick={(e) => {
                    e.preventDefault();
                    handleSectionNavigation('contact');
                  }}
                  className="flex min-h-[44px] w-full items-center justify-center rounded-md bg-[#FAFAFA] px-4 text-sm font-semibold text-[#09090B] transition-colors hover:bg-[#E4E4E7]"
                >
                  Hire Me
                </a>
              </div>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
