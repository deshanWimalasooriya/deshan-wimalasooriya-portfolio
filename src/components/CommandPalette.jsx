import { useEffect, useMemo, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  ArrowRight,
  Award,
  Briefcase,
  Compass,
  Copy,
  FileText,
  FolderGit2,
  Lock,
  Mail,
  Moon,
  Search,
  Sparkles,
  Sun,
  X,
} from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { usePortfolioData } from '../context/PortfolioDataContext';
import { useTheme } from '../context/ThemeContext';
import { useToast } from '../context/ToastContext';
import { EASE_OUT } from '../lib/motion';

const PAGE_LINKS = [
  { id: 'pg-home', label: 'Home', path: '/', subtitle: 'Overview & Live Terminal', icon: Compass },
  { id: 'pg-projects', label: 'Projects Showcase', path: '/projects', subtitle: 'Systems & Case Studies', icon: FolderGit2 },
  { id: 'pg-gigs', label: 'Fiverr Gigs & Works', path: '/gigs', subtitle: 'Freelance Flutter & Firebase', icon: Sparkles },
  { id: 'pg-experience', label: 'Experience & Positions', path: '/experience', subtitle: 'Timeline & Roles', icon: Briefcase },
  { id: 'pg-certificates', label: 'Certificates & Credentials', path: '/certificates', subtitle: 'Verified Badges', icon: Award },
  { id: 'pg-contact', label: 'Contact Deshan', path: '/contact', subtitle: 'Direct Email, Phone & Form', icon: Mail },
];

export default function CommandPalette({ open, onClose }) {
  const navigate = useNavigate();
  const { profile, projects, gigs } = usePortfolioData();
  const { isDark, toggleTheme } = useTheme();
  const { showToast } = useToast();

  const [query, setQuery] = useState('');
  const [selectedIndex, setSelectedIndex] = useState(0);
  const inputRef = useRef(null);

  const items = useMemo(() => {
    const pageActions = PAGE_LINKS.map((pg) => ({
      id: pg.id,
      label: pg.label,
      subtitle: pg.subtitle,
      group: 'Pages',
      icon: pg.icon,
      run: () => navigate(pg.path),
    }));

    const projectActions = projects.map((p) => ({
      id: `proj-${p.id || p.slug}`,
      label: `Project: ${p.title}`,
      subtitle: p.category || p.badge,
      group: 'Case Studies',
      icon: FolderGit2,
      run: () => navigate(`/projects/${p.slug}`),
    }));

    const gigActions = gigs
      .filter((g) => g.active !== false)
      .map((g) => ({
        id: `gig-${g.id || g.title}`,
        label: `Gig: ${g.title}`,
        subtitle: `${g.startingPrice} • ${g.deliveryTime}`,
        group: 'Fiverr Gigs',
        icon: Sparkles,
        run: () => navigate('/gigs'),
      }));

    const utilityActions = [
      {
        id: 'act-copy-email',
        label: 'Copy Email Address',
        subtitle: profile.email,
        group: 'Quick Actions',
        icon: Copy,
        run: async () => {
          try {
            await navigator.clipboard.writeText(profile.email);
            showToast(`Email copied! (${profile.email})`, 'success');
          } catch {
            showToast(`Email: ${profile.email}`, 'info');
          }
        },
      },
      {
        id: 'act-cv',
        label: 'Open & Download CV',
        subtitle: '/cv',
        group: 'Quick Actions',
        icon: FileText,
        run: () => navigate('/cv'),
      },
      {
        id: 'act-theme',
        label: isDark
          ? 'Switch to Light Mode (Daylight)'
          : 'Switch to Dark Mode (Midnight Navy)',
        subtitle: 'Toggle theme',
        group: 'Quick Actions',
        icon: isDark ? Sun : Moon,
        run: () => {
          const nextLabel = isDark ? 'Light Mode' : 'Dark Mode';
          toggleTheme();
          showToast(`Theme switched to ${nextLabel}`, 'info');
        },
      },
      {
        id: 'act-admin',
        label: 'Open Admin CMS Panel',
        subtitle: '/admin',
        group: 'Quick Actions',
        icon: Lock,
        run: () => navigate('/admin'),
      },
    ];

    return [...pageActions, ...projectActions, ...gigActions, ...utilityActions];
  }, [gigs, isDark, navigate, profile.email, projects, showToast, toggleTheme]);

  const filteredItems = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return items;
    return items.filter(
      (item) =>
        item.label.toLowerCase().includes(q) ||
        (item.subtitle && item.subtitle.toLowerCase().includes(q)) ||
        item.group.toLowerCase().includes(q)
    );
  }, [items, query]);

  useEffect(() => {
    if (open) {
      setQuery('');
      setSelectedIndex(0);
      const id = setTimeout(() => inputRef.current?.focus(), 30);
      return () => clearTimeout(id);
    }
  }, [open]);

  useEffect(() => {
    setSelectedIndex(0);
  }, [query]);

  useEffect(() => {
    if (!open) return;

    const handleKeyDown = (e) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        onClose();
      } else if (e.key === 'ArrowDown') {
        e.preventDefault();
        setSelectedIndex((prev) =>
          filteredItems.length === 0 ? 0 : (prev + 1) % filteredItems.length
        );
      } else if (e.key === 'ArrowUp') {
        e.preventDefault();
        setSelectedIndex((prev) =>
          filteredItems.length === 0
            ? 0
            : (prev - 1 + filteredItems.length) % filteredItems.length
        );
      } else if (e.key === 'Enter') {
        const selected = filteredItems[selectedIndex];
        if (selected) {
          e.preventDefault();
          selected.run();
          onClose();
        }
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [filteredItems, onClose, open, selectedIndex]);

  const handleSelect = (item) => {
    item.run();
    onClose();
  };

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.16, ease: EASE_OUT }}
          onClick={onClose}
          className="no-print fixed inset-0 z-[70] flex items-start justify-center bg-[#0F172A]/45 px-4 pt-[12vh] backdrop-blur-xs dark:bg-black/65"
        >
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label="Spotlight command palette"
            initial={{ opacity: 0, y: -10, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -8, scale: 0.98 }}
            transition={{ duration: 0.18, ease: EASE_OUT }}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-xl overflow-hidden rounded-2xl border border-[#E2E8F0] bg-white shadow-[0_24px_60px_rgba(15,23,42,0.18)] dark:border-[#334155] dark:bg-[#1E293B] dark:shadow-[0_24px_60px_rgba(0,0,0,0.5)]"
          >
            {/* Search Header */}
            <div className="flex items-center gap-3 border-b border-[#E2E8F0] px-4 py-3 dark:border-[#334155]">
              <Search className="h-4 w-4 shrink-0 text-[#64748B] dark:text-[#94A3B8]" aria-hidden="true" />
              <input
                ref={inputRef}
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Jump to pages, case studies, Fiverr gigs, or actions..."
                aria-label="Search commands"
                className="min-h-[36px] w-full bg-transparent text-sm text-[#0F172A] placeholder-[#64748B] focus:outline-none dark:text-[#F8FAFC] dark:placeholder-[#94A3B8]"
              />
              <button
                type="button"
                onClick={onClose}
                aria-label="Close command palette"
                className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-md border border-[#E2E8F0] text-[#64748B] transition-colors hover:bg-[#F1F5F9] hover:text-[#0F172A] dark:border-[#334155] dark:text-[#94A3B8] dark:hover:bg-[#334155] dark:hover:text-[#F8FAFC]"
              >
                <X className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>

            {/* Results List */}
            <div className="max-h-[360px] overflow-y-auto p-2">
              {filteredItems.length === 0 ? (
                <p className="px-4 py-10 text-center text-sm text-[#64748B] dark:text-[#94A3B8]">
                  No matching commands for &ldquo;{query}&rdquo;.
                </p>
              ) : (
                <ul role="listbox" aria-label="Command options" className="space-y-1">
                  {filteredItems.map((item, idx) => {
                    const Icon = item.icon;
                    const isActive = idx === selectedIndex;
                    return (
                      <li key={item.id} role="option" aria-selected={isActive}>
                        <button
                          type="button"
                          onMouseEnter={() => setSelectedIndex(idx)}
                          onClick={() => handleSelect(item)}
                          className={`flex min-h-[44px] w-full items-center justify-between gap-3 rounded-xl px-3.5 py-2 text-left transition-colors ${
                            isActive
                              ? 'bg-[#2563EB]/10 text-[#0F172A] dark:bg-[#38BDF8]/15 dark:text-[#F8FAFC]'
                              : 'text-[#475569] hover:bg-[#F8FAFC] dark:text-[#CBD5E1] dark:hover:bg-[#0B1120]/60'
                          }`}
                        >
                          <div className="flex min-w-0 items-center gap-3">
                            <Icon
                              className={`h-4 w-4 shrink-0 ${
                                isActive
                                  ? 'text-[#2563EB] dark:text-[#38BDF8]'
                                  : 'text-[#64748B] dark:text-[#94A3B8]'
                              }`}
                              strokeWidth={1.75}
                              aria-hidden="true"
                            />
                            <div className="min-w-0">
                              <p className="truncate text-sm font-medium">
                                {item.label}
                              </p>
                              {item.subtitle && (
                                <p className="truncate font-mono text-[11px] text-[#64748B] dark:text-[#94A3B8]">
                                  {item.subtitle}
                                </p>
                              )}
                            </div>
                          </div>

                          <div className="flex shrink-0 items-center gap-2">
                            <span className="hidden rounded border border-[#E2E8F0] bg-[#F8FAFC] px-2 py-0.5 font-mono text-[10px] text-[#64748B] sm:inline dark:border-[#334155] dark:bg-[#0B1120] dark:text-[#94A3B8]">
                              {item.group}
                            </span>
                            {isActive && (
                              <ArrowRight
                                className="h-3.5 w-3.5 text-[#2563EB] dark:text-[#38BDF8]"
                                aria-hidden="true"
                              />
                            )}
                          </div>
                        </button>
                      </li>
                    );
                  })}
                </ul>
              )}
            </div>

            <div className="flex items-center justify-between border-t border-[#E2E8F0] bg-[#F8FAFC] px-4 py-2.5 font-mono text-[11px] text-[#64748B] dark:border-[#334155] dark:bg-[#0B1120]/60 dark:text-[#94A3B8]">
              <span>↑↓ Navigate • ↵ Select</span>
              <span>ESC Close</span>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
