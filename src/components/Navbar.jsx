import { useEffect, useRef, useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { Github, Menu, Moon, Search, Sun, X } from 'lucide-react';
import { useProfile } from '../context/ProfileContext';
import { useTheme } from '../context/ThemeContext';
import { useToast } from '../context/ToastContext';
import { PROFILE, extractGithubHandle } from '../data/profile';
import { EASE_OUT } from '../lib/motion';

const NAV_LINKS = [
  { id: 'about', label: 'About' },
  { id: 'projects', label: 'Projects' },
  { id: 'stack', label: 'Tech Stack' },
  { id: 'experience', label: 'Experience' },
  { id: 'services', label: 'Services' },
];

export default function Navbar({ onOpenCommandPalette }) {
  const { profile } = useProfile();
  const { isDark, toggleTheme } = useTheme();
  const { showToast } = useToast();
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
      const scrollY = window.scrollY + 150;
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

  const handleThemeToggle = () => {
    const nextMode = isDark ? 'Light Mode' : 'Dark Mode';
    toggleTheme();
    showToast(`Theme switched to ${nextMode}`, 'info');
  };

  return (
    <header className="no-print sticky top-0 z-50 border-b border-[#E2E8F0] bg-[#F8FAFC]/85 backdrop-blur-md transition-colors dark:border-[#334155] dark:bg-[#0F172A]/85">
      <div className="mx-auto flex h-16 max-w-[1160px] items-center justify-between gap-2 px-4 sm:px-6 lg:px-8">
        {/* Top-left Logo returning to #home */}
        <a
          href={isHome ? '#home' : '/#home'}
          onClick={(e) => {
            e.preventDefault();
            handleSectionNavigation('home');
          }}
          className="inline-flex min-h-[44px] min-w-[44px] items-center rounded-lg px-2 font-mono text-base font-bold tracking-tight text-[#0F172A] transition-colors hover:text-[#2563EB] dark:text-[#F8FAFC] dark:hover:text-[#38BDF8]"
          aria-label={`${profile.fullName} — Return to top`}
        >
          <span>{PROFILE.monogram}</span>
        </a>

        {/* Center Navigation (Hick's Law: 5 core links) */}
        <nav
          aria-label="Primary Navigation"
          className="hidden items-center gap-0.5 lg:flex"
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
                    ? 'text-[#0F172A] dark:text-[#F8FAFC]'
                    : 'text-[#475569] hover:text-[#0F172A] dark:text-[#CBD5E1] dark:hover:text-[#F8FAFC]'
                }`}
              >
                <span>{item.label}</span>
                {isActive && (
                  <motion.span
                    layoutId="navbar-active-indicator"
                    transition={{ duration: 0.25, ease: EASE_OUT }}
                    className="absolute inset-x-3.5 bottom-2 h-[2px] rounded-full bg-[#2563EB] dark:bg-[#38BDF8]"
                    aria-hidden="true"
                  />
                )}
              </a>
            );
          })}
        </nav>

        {/* Right Actions: Command Palette (⌘K), Theme Toggle, GitHub, Hire Me CTA */}
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={onOpenCommandPalette}
            aria-label="Open command palette (Ctrl+K)"
            title="Command Palette (Ctrl+K)"
            className="inline-flex min-h-[44px] items-center gap-2 rounded-lg border border-[#E2E8F0] bg-white px-3 text-xs font-medium text-[#475569] shadow-[0_1px_2px_rgba(15,23,42,0.04)] transition-colors hover:border-[#CBD5E1] hover:text-[#0F172A] dark:border-[#334155] dark:bg-[#1E293B] dark:text-[#CBD5E1] dark:hover:border-[#475569] dark:hover:text-[#F8FAFC]"
          >
            <Search className="h-3.5 w-3.5 text-[#2563EB] dark:text-[#38BDF8]" strokeWidth={1.75} aria-hidden="true" />
            <span className="hidden font-mono sm:inline">⌘K</span>
          </button>

          <button
            type="button"
            onClick={handleThemeToggle}
            aria-label={isDark ? 'Switch to Light Mode' : 'Switch to Dark Mode'}
            title={isDark ? 'Switch to Light Mode' : 'Switch to Dark Mode'}
            className="inline-flex min-h-[44px] min-w-[44px] items-center justify-center rounded-lg border border-[#E2E8F0] bg-white text-[#475569] shadow-[0_1px_2px_rgba(15,23,42,0.04)] transition-colors hover:border-[#CBD5E1] hover:text-[#0F172A] dark:border-[#334155] dark:bg-[#1E293B] dark:text-[#CBD5E1] dark:hover:border-[#475569] dark:hover:text-[#F8FAFC]"
          >
            <AnimatePresence mode="wait" initial={false}>
              {isDark ? (
                <motion.span
                  key="sun"
                  initial={{ rotate: -45, opacity: 0, scale: 0.8 }}
                  animate={{ rotate: 0, opacity: 1, scale: 1 }}
                  exit={{ rotate: 45, opacity: 0, scale: 0.8 }}
                  transition={{ duration: 0.18 }}
                >
                  <Sun className="h-[18px] w-[18px] text-[#FBBF24]" strokeWidth={1.75} aria-hidden="true" />
                </motion.span>
              ) : (
                <motion.span
                  key="moon"
                  initial={{ rotate: 45, opacity: 0, scale: 0.8 }}
                  animate={{ rotate: 0, opacity: 1, scale: 1 }}
                  exit={{ rotate: -45, opacity: 0, scale: 0.8 }}
                  transition={{ duration: 0.18 }}
                >
                  <Moon className="h-[18px] w-[18px] text-[#2563EB]" strokeWidth={1.75} aria-hidden="true" />
                </motion.span>
              )}
            </AnimatePresence>
          </button>

          <a
            href={profile.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`GitHub profile (${githubHandle})`}
            title={`GitHub: ${githubHandle}`}
            className="hidden min-h-[44px] min-w-[44px] items-center justify-center rounded-lg border border-[#E2E8F0] bg-white text-[#475569] shadow-[0_1px_2px_rgba(15,23,42,0.04)] transition-colors hover:border-[#CBD5E1] hover:text-[#0F172A] sm:inline-flex dark:border-[#334155] dark:bg-[#1E293B] dark:text-[#CBD5E1] dark:hover:border-[#475569] dark:hover:text-[#F8FAFC]"
          >
            <Github className="h-[18px] w-[18px]" strokeWidth={1.75} aria-hidden="true" />
          </a>

          <motion.a
            href={isHome ? '#contact' : '/#contact'}
            onClick={(e) => {
              e.preventDefault();
              handleSectionNavigation('contact');
            }}
            whileTap={{ scale: 0.98 }}
            className="hidden min-h-[44px] items-center justify-center rounded-lg bg-[#2563EB] px-4 text-sm font-semibold text-white shadow-[0_2px_8px_rgba(37,99,235,0.22)] transition-colors hover:bg-[#1D4ED8] sm:inline-flex dark:bg-[#38BDF8] dark:text-[#0F172A] dark:shadow-none dark:hover:bg-[#7DD3FC]"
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
            className="inline-flex min-h-[44px] min-w-[44px] items-center justify-center rounded-lg border border-[#E2E8F0] bg-white text-[#0F172A] transition-colors hover:border-[#CBD5E1] lg:hidden dark:border-[#334155] dark:bg-[#1E293B] dark:text-[#F8FAFC]"
          >
            {mobileOpen ? (
              <X className="h-5 w-5" strokeWidth={1.75} aria-hidden="true" />
            ) : (
              <Menu className="h-5 w-5" strokeWidth={1.75} aria-hidden="true" />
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
            className="overflow-hidden border-t border-[#E2E8F0] bg-white lg:hidden dark:border-[#334155] dark:bg-[#0F172A]"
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
                    className={`flex min-h-[44px] items-center justify-between rounded-lg px-3 text-sm font-medium transition-colors ${
                      isActive
                        ? 'bg-[#2563EB]/10 text-[#2563EB] dark:bg-[#1E293B] dark:text-[#38BDF8]'
                        : 'text-[#475569] hover:bg-[#F8FAFC] hover:text-[#0F172A] dark:text-[#CBD5E1] dark:hover:bg-[#1E293B] dark:hover:text-[#F8FAFC]'
                    }`}
                  >
                    <span>{item.label}</span>
                    {isActive && (
                      <span className="h-1.5 w-1.5 rounded-full bg-[#2563EB] dark:bg-[#38BDF8]" aria-hidden="true" />
                    )}
                  </a>
                );
              })}

              <div className="mt-2 flex flex-col gap-2 border-t border-[#E2E8F0] pt-3 dark:border-[#334155]">
                <a
                  href={isHome ? '#contact' : '/#contact'}
                  onClick={(e) => {
                    e.preventDefault();
                    handleSectionNavigation('contact');
                  }}
                  className="flex min-h-[44px] w-full items-center justify-center rounded-lg bg-[#2563EB] px-4 text-sm font-semibold text-white transition-colors hover:bg-[#1D4ED8] dark:bg-[#38BDF8] dark:text-[#0F172A]"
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
