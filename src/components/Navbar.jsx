import { useEffect, useRef, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { Github, Linkedin, Menu, Moon, Search, Sun, X } from 'lucide-react';
import { useProfile } from '../context/ProfileContext';
import { useTheme } from '../context/ThemeContext';
import { useToast } from '../context/ToastContext';
import { extractGithubHandle } from '../data/profile';
import { EASE_OUT } from '../lib/motion';

const NAV_ITEMS = [
  { to: '/', label: 'Home', end: true },
  { to: '/projects', label: 'Projects' },
  { to: '/gigs', label: 'Gigs' },
  { to: '/experience', label: 'Experience' },
  { to: '/certificates', label: 'Certificates' },
  { to: '/contact', label: 'Contact' },
  { to: '/cv', label: 'CV' },
];

export default function Navbar({ onOpenCommandPalette }) {
  const { profile } = useProfile();
  const { isDark, toggleTheme } = useTheme();
  const { showToast } = useToast();
  const githubHandle = extractGithubHandle(profile.githubUrl);

  const location = useLocation();
  const [mobileOpen, setMobileOpen] = useState(false);
  const toggleBtnRef = useRef(null);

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

  useEffect(() => {
    setMobileOpen(false);
  }, [location.pathname, location.search]);

  const handleThemeToggle = () => {
    const nextMode = isDark ? 'Light Mode' : 'Dark Mode';
    toggleTheme();
    showToast(`Theme switched to ${nextMode}`, 'info');
  };

  return (
    <header className="no-print sticky top-0 z-50 border-b border-[#E2E8F0] bg-[#FFFFFF]/90 backdrop-blur-md transition-colors dark:border-[#334155] dark:bg-[#0B1120]/90">
      <div className="mx-auto flex h-16 max-w-[1200px] items-center justify-between gap-3 px-4 sm:px-6 lg:px-8">
        {/* Left: Brand Name + ONLINE • PROD Pill */}
        <div className="flex min-w-0 items-center gap-2.5">
          <Link
            to="/"
            className="inline-flex min-h-[44px] items-center truncate rounded-lg px-1.5 text-sm font-bold tracking-tight text-[#0F172A] transition-colors hover:text-[#2563EB] sm:text-base dark:text-[#F8FAFC] dark:hover:text-[#38BDF8]"
            aria-label={`${profile.fullName} — Home`}
          >
            <span className="truncate">{profile.fullName}</span>
          </Link>

          <span className="hidden items-center gap-1.5 rounded-full border border-[#A7F3D0] bg-[#ECFDF5] px-2.5 py-0.5 font-mono text-[10px] font-semibold tracking-wide text-[#059669] xl:inline-flex dark:border-[#34D399]/30 dark:bg-[#064E3B]/45 dark:text-[#34D399]">
            <span className="h-1.5 w-1.5 rounded-full bg-[#059669] dark:bg-[#34D399]" aria-hidden="true" />
            ONLINE • PROD
          </span>
        </div>

        {/* Center: Multi-Page NavLinks matching web_Screens */}
        <nav
          aria-label="Primary Navigation"
          className="hidden items-center gap-0.5 lg:flex"
        >
          {NAV_ITEMS.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.end}
              className={({ isActive }) =>
                `relative inline-flex min-h-[44px] items-center px-3 text-[13.5px] font-medium transition-colors ${
                  isActive
                    ? 'text-[#0F172A] dark:text-[#F8FAFC]'
                    : 'text-[#475569] hover:text-[#0F172A] dark:text-[#CBD5E1] dark:hover:text-[#F8FAFC]'
                }`
              }
            >
              {({ isActive }) => (
                <>
                  <span>{item.label}</span>
                  {isActive && (
                    <motion.span
                      layoutId="navbar-active-indicator"
                      transition={{ duration: 0.25, ease: EASE_OUT }}
                      className="absolute inset-x-3 bottom-2 h-[2px] rounded-full bg-[#2563EB] dark:bg-[#38BDF8]"
                      aria-hidden="true"
                    />
                  )}
                </>
              )}
            </NavLink>
          ))}
        </nav>

        {/* Right: ⌘K, Theme Toggle, GitHub, LinkedIn, Hire Me CTA */}
        <div className="flex items-center gap-1.5 sm:gap-2">
          <button
            type="button"
            onClick={onOpenCommandPalette}
            aria-label="Open command palette (Ctrl+K)"
            title="Command Palette (Ctrl+K)"
            className="inline-flex min-h-[44px] items-center gap-1.5 rounded-lg border border-[#E2E8F0] bg-[#F8FAFC] px-2.5 text-xs font-medium text-[#475569] transition-colors hover:border-[#CBD5E1] hover:text-[#0F172A] dark:border-[#334155] dark:bg-[#1E293B] dark:text-[#CBD5E1] dark:hover:border-[#475569] dark:hover:text-[#F8FAFC]"
          >
            <Search
              className="h-3.5 w-3.5 text-[#2563EB] dark:text-[#38BDF8]"
              strokeWidth={1.75}
              aria-hidden="true"
            />
            <span className="hidden font-mono sm:inline">⌘K</span>
          </button>

          <button
            type="button"
            onClick={handleThemeToggle}
            aria-label={isDark ? 'Switch to Light Mode' : 'Switch to Dark Mode'}
            title={isDark ? 'Switch to Light Mode' : 'Switch to Dark Mode'}
            className="inline-flex min-h-[44px] min-w-[44px] items-center justify-center rounded-lg border border-[#E2E8F0] bg-[#F8FAFC] text-[#475569] transition-colors hover:border-[#CBD5E1] hover:text-[#0F172A] dark:border-[#334155] dark:bg-[#1E293B] dark:text-[#CBD5E1] dark:hover:border-[#475569] dark:hover:text-[#F8FAFC]"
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
                  <Sun
                    className="h-[18px] w-[18px] text-[#FBBF24]"
                    strokeWidth={1.75}
                    aria-hidden="true"
                  />
                </motion.span>
              ) : (
                <motion.span
                  key="moon"
                  initial={{ rotate: 45, opacity: 0, scale: 0.8 }}
                  animate={{ rotate: 0, opacity: 1, scale: 1 }}
                  exit={{ rotate: -45, opacity: 0, scale: 0.8 }}
                  transition={{ duration: 0.18 }}
                >
                  <Moon
                    className="h-[18px] w-[18px] text-[#2563EB]"
                    strokeWidth={1.75}
                    aria-hidden="true"
                  />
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
            className="hidden min-h-[44px] min-w-[44px] items-center justify-center rounded-lg border border-[#E2E8F0] bg-[#F8FAFC] text-[#475569] transition-colors hover:border-[#CBD5E1] hover:text-[#0F172A] sm:inline-flex dark:border-[#334155] dark:bg-[#1E293B] dark:text-[#CBD5E1] dark:hover:border-[#475569] dark:hover:text-[#F8FAFC]"
          >
            <Github className="h-4 w-4" strokeWidth={1.75} aria-hidden="true" />
          </a>

          <a
            href={profile.linkedinUrl}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`LinkedIn profile (${profile.fullName})`}
            title="LinkedIn"
            className="hidden min-h-[44px] min-w-[44px] items-center justify-center rounded-lg border border-[#E2E8F0] bg-[#F8FAFC] text-[#475569] transition-colors hover:border-[#CBD5E1] hover:text-[#0F172A] md:inline-flex dark:border-[#334155] dark:bg-[#1E293B] dark:text-[#CBD5E1] dark:hover:border-[#475569] dark:hover:text-[#F8FAFC]"
          >
            <Linkedin className="h-4 w-4" strokeWidth={1.75} aria-hidden="true" />
          </a>

          <Link
            to="/contact"
            className="hidden min-h-[44px] items-center justify-center rounded-lg bg-[#2563EB] px-4 text-sm font-semibold text-white shadow-[0_2px_8px_rgba(37,99,235,0.22)] transition-colors hover:bg-[#1D4ED8] sm:inline-flex dark:bg-[#38BDF8] dark:text-[#0F172A] dark:shadow-none dark:hover:bg-[#7DD3FC]"
          >
            Hire Me
          </Link>

          {/* Mobile Drawer Trigger */}
          <button
            ref={toggleBtnRef}
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-controls="mobile-navigation-drawer"
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="inline-flex min-h-[44px] min-w-[44px] items-center justify-center rounded-lg border border-[#E2E8F0] bg-[#F8FAFC] text-[#0F172A] transition-colors hover:border-[#CBD5E1] lg:hidden dark:border-[#334155] dark:bg-[#1E293B] dark:text-[#F8FAFC]"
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
            className="overflow-hidden border-t border-[#E2E8F0] bg-white lg:hidden dark:border-[#334155] dark:bg-[#0B1120]"
          >
            <nav
              aria-label="Mobile Navigation"
              className="mx-auto flex max-w-[1200px] flex-col gap-1 px-4 py-4"
            >
              {NAV_ITEMS.map((item) => (
                <NavLink
                  key={item.to}
                  to={item.to}
                  end={item.end}
                  className={({ isActive }) =>
                    `flex min-h-[44px] items-center justify-between rounded-lg px-3 text-sm font-medium transition-colors ${
                      isActive
                        ? 'bg-[#2563EB]/10 text-[#2563EB] dark:bg-[#1E293B] dark:text-[#38BDF8]'
                        : 'text-[#475569] hover:bg-[#F8FAFC] hover:text-[#0F172A] dark:text-[#CBD5E1] dark:hover:bg-[#1E293B] dark:hover:text-[#F8FAFC]'
                    }`
                  }
                >
                  {({ isActive }) => (
                    <>
                      <span>{item.label}</span>
                      {isActive && (
                        <span
                          className="h-1.5 w-1.5 rounded-full bg-[#2563EB] dark:bg-[#38BDF8]"
                          aria-hidden="true"
                        />
                      )}
                    </>
                  )}
                </NavLink>
              ))}

              <div className="mt-2 flex flex-col gap-2 border-t border-[#E2E8F0] pt-3 dark:border-[#334155]">
                <Link
                  to="/contact"
                  className="flex min-h-[44px] w-full items-center justify-center rounded-lg bg-[#2563EB] px-4 text-sm font-semibold text-white transition-colors hover:bg-[#1D4ED8] dark:bg-[#38BDF8] dark:text-[#0F172A]"
                >
                  Hire Me
                </Link>
              </div>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
