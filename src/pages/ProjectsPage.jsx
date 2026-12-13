import { useEffect, useMemo, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, ExternalLink, Github, Search, Star, X } from 'lucide-react';
import { Link } from 'react-router-dom';
import PageSEO from '../components/PageSEO';
import { ProjectVisualPreview } from '../components/ProjectVisualPreview';
import { usePortfolioData } from '../context/PortfolioDataContext';
import { PROJECT_CATEGORIES } from '../data/projects';
import { EASE_OUT, PAGE_TRANSITION } from '../lib/motion';

export default function ProjectsPage() {
  const { projects } = usePortfolioData();
  const [activeCategory, setActiveCategory] = useState('All');
  const [featuredOnly, setFeaturedOnly] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const searchInputRef = useRef(null);

  const categories = useMemo(() => {
    const extra = projects
      .map((p) => p.category)
      .filter((c) => c && !PROJECT_CATEGORIES.includes(c));
    return [...PROJECT_CATEGORIES, ...Array.from(new Set(extra))];
  }, [projects]);

  const categoryCounts = useMemo(() => {
    const map = { All: projects.length };
    projects.forEach((p) => {
      if (p.category) {
        map[p.category] = (map[p.category] || 0) + 1;
      }
    });
    return map;
  }, [projects]);

  useEffect(() => {
    const handleSlashFocus = (e) => {
      if (e.key !== '/') return;
      const tag = document.activeElement?.tagName;
      if (tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT') return;
      e.preventDefault();
      searchInputRef.current?.focus();
    };
    window.addEventListener('keydown', handleSlashFocus);
    return () => window.removeEventListener('keydown', handleSlashFocus);
  }, []);

  const filteredProjects = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return projects.filter((project) => {
      if (featuredOnly && !project.featured) return false;
      const matchesCat =
        activeCategory === 'All' || project.category === activeCategory;
      if (!matchesCat) return false;
      if (!q) return true;
      return (
        project.title.toLowerCase().includes(q) ||
        project.summary.toLowerCase().includes(q) ||
        (project.techStack || []).some((t) => t.toLowerCase().includes(q))
      );
    });
  }, [activeCategory, featuredOnly, projects, searchQuery]);

  return (
    <motion.div
      {...PAGE_TRANSITION}
      className="mx-auto max-w-[1200px] px-4 py-14 sm:px-6 md:py-18 lg:px-8"
    >
      <PageSEO
        title="Projects | Deshan Wimalasooriya"
        description="Production web portals, cross-platform Flutter apps, concurrent REST architectures, and automated OpenShift/Tekton CI/CD pipelines built by Deshan Wimalasooriya."
        path="/projects"
      />
      {/* Page Header */}
      <header className="pb-8">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <p className="font-mono text-xs font-semibold tracking-wider text-[#2563EB] uppercase dark:text-[#38BDF8]">
              Engineering Archive
            </p>
            <h1 className="mt-2.5 text-3xl font-extrabold tracking-tight text-[#0F172A] sm:text-5xl dark:text-[#F8FAFC]">
              Projects &amp; Systems
            </h1>
            <p className="mt-3 max-w-2xl text-base leading-[1.65] text-[#475569] dark:text-[#CBD5E1]">
              Production web portals, cross-platform Flutter suites, concurrent REST architectures, and automated OpenShift/Tekton CI/CD pipelines.
            </p>
          </div>

          <div className="inline-flex shrink-0 items-center gap-2 self-start rounded-full border border-[#E2E8F0] bg-white px-4 py-2 font-mono text-xs text-[#475569] shadow-[0_2px_8px_rgba(15,23,42,0.04)] sm:self-auto dark:border-[#334155] dark:bg-[#1E293B] dark:text-[#CBD5E1]">
            <span>
              Showing{' '}
              <strong className="font-semibold text-[#0F172A] dark:text-[#F8FAFC]">
                {filteredProjects.length}
              </strong>{' '}
              of{' '}
              <strong className="font-semibold text-[#0F172A] dark:text-[#F8FAFC]">
                {projects.length}
              </strong>{' '}
              projects
            </span>
          </div>
        </div>

        {/* Unified Filter Control Card */}
        <div className="mt-8 space-y-4 rounded-2xl border border-[#E2E8F0] bg-white p-4 shadow-[0_2px_10px_rgba(15,23,42,0.04)] sm:p-5 dark:border-[#334155] dark:bg-[#1E293B]">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            {/* Live Search Input with `/` shortcut */}
            <div className="relative w-full sm:max-w-md">
              <Search
                className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-[#64748B] dark:text-[#94A3B8]"
                aria-hidden="true"
              />
              <input
                ref={searchInputRef}
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search by project name, category, or tech stack..."
                aria-label="Search projects"
                className="min-h-[44px] w-full rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] pr-11 pl-10 text-sm text-[#0F172A] placeholder-[#64748B] transition-colors focus:border-[#2563EB] focus:bg-white focus:outline-none dark:border-[#334155] dark:bg-[#0B1120] dark:text-[#F8FAFC] dark:focus:border-[#38BDF8] dark:focus:bg-[#0B1120]"
              />
              {searchQuery ? (
                <button
                  type="button"
                  onClick={() => setSearchQuery('')}
                  aria-label="Clear search"
                  className="absolute top-1/2 right-2 flex h-8 w-8 -translate-y-1/2 items-center justify-center rounded-lg text-[#64748B] hover:bg-[#E2E8F0]/60 dark:text-[#94A3B8] dark:hover:bg-[#334155]"
                >
                  <X className="h-4 w-4" aria-hidden="true" />
                </button>
              ) : (
                <kbd
                  title="Press / to focus search"
                  className="pointer-events-none absolute top-1/2 right-3 hidden -translate-y-1/2 rounded border border-[#E2E8F0] bg-white px-1.5 py-0.5 font-mono text-[11px] text-[#64748B] sm:inline dark:border-[#334155] dark:bg-[#1E293B] dark:text-[#94A3B8]"
                >
                  /
                </kbd>
              )}
            </div>

            {/* Featured Only Toggle */}
            <button
              type="button"
              onClick={() => setFeaturedOnly((prev) => !prev)}
              aria-pressed={featuredOnly}
              className={`inline-flex min-h-[44px] shrink-0 items-center justify-center gap-2 rounded-xl border px-4 text-sm font-semibold transition-colors ${
                featuredOnly
                  ? 'border-[#D97706]/40 bg-[#D97706]/10 text-[#B45309] dark:border-[#FBBF24]/40 dark:bg-[#FBBF24]/15 dark:text-[#FBBF24]'
                  : 'border-[#E2E8F0] bg-[#F8FAFC] text-[#475569] hover:border-[#CBD5E1] hover:text-[#0F172A] dark:border-[#334155] dark:bg-[#0B1120] dark:text-[#CBD5E1] dark:hover:border-[#475569] dark:hover:text-[#F8FAFC]'
              }`}
            >
              <Star
                className={`h-4 w-4 ${featuredOnly ? 'fill-current' : ''}`}
                aria-hidden="true"
              />
              <span>Featured Only</span>
            </button>
          </div>

          {/* Category Filter Tabs with Live Counts */}
          <div
            role="tablist"
            aria-label="Filter projects by category"
            className="flex flex-wrap items-center gap-1.5 border-t border-[#E2E8F0] pt-3.5 dark:border-[#334155]"
          >
            {categories.map((category) => {
              const isSelected = activeCategory === category;
              const count = categoryCounts[category] || 0;
              return (
                <button
                  key={category}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => setActiveCategory(category)}
                  className={`relative inline-flex min-h-[44px] items-center gap-2 rounded-xl px-3.5 text-sm font-medium transition-colors ${
                    isSelected
                      ? 'text-white dark:text-[#0B1120]'
                      : 'text-[#475569] hover:bg-[#F8FAFC] hover:text-[#0F172A] dark:text-[#CBD5E1] dark:hover:bg-[#0B1120] dark:hover:text-[#F8FAFC]'
                  }`}
                >
                  {isSelected && (
                    <motion.span
                      layoutId="projects-page-filter-pill"
                      transition={{ duration: 0.24, ease: EASE_OUT }}
                      className="absolute inset-0 rounded-xl bg-[#2563EB] dark:bg-[#38BDF8]"
                      aria-hidden="true"
                    />
                  )}
                  <span className="relative z-10">{category}</span>
                  <span
                    className={`relative z-10 rounded-full px-1.5 py-0.5 font-mono text-[11px] ${
                      isSelected
                        ? 'bg-white/20 text-white dark:bg-[#0B1120]/20 dark:text-[#0B1120]'
                        : 'bg-[#F1F5F9] text-[#64748B] dark:bg-[#0B1120] dark:text-[#94A3B8]'
                    }`}
                  >
                    {count}
                  </span>
                </button>
              );
            })}
          </div>
        </div>
      </header>

      {/* 3-Column Projects Grid */}
      {filteredProjects.length === 0 ? (
        <div className="mt-6 rounded-2xl border border-[#E2E8F0] bg-white p-12 text-center dark:border-[#334155] dark:bg-[#1E293B]">
          <p className="text-base font-semibold text-[#0F172A] dark:text-[#F8FAFC]">
            No projects match your current filter.
          </p>
          <button
            type="button"
            onClick={() => {
              setActiveCategory('All');
              setFeaturedOnly(false);
              setSearchQuery('');
            }}
            className="mt-4 inline-flex min-h-[44px] items-center rounded-xl bg-[#2563EB] px-4 text-sm font-semibold text-white dark:bg-[#38BDF8] dark:text-[#0B1120]"
          >
            Reset Filters
          </button>
        </div>
      ) : (
        <div className="mt-4 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {filteredProjects.map((project, index) => {
            const stack = project.techStack || [];
            const visibleStack = stack.slice(0, 4);
            const extraStack = stack.length - visibleStack.length;

            return (
              <motion.article
                key={project.id || project.slug}
                layout
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{
                  duration: 0.25,
                  delay: Math.min(index * 0.04, 0.16),
                  ease: EASE_OUT,
                }}
                whileHover={{ y: -4, transition: { duration: 0.2, ease: EASE_OUT } }}
                className="group flex flex-col justify-between overflow-hidden rounded-2xl border border-[#E2E8F0] bg-white shadow-[0_2px_10px_rgba(15,23,42,0.04)] transition-all hover:border-[#CBD5E1] hover:shadow-[0_12px_30px_rgba(15,23,42,0.08)] dark:border-[#334155] dark:bg-[#1E293B] dark:shadow-none dark:hover:border-[#475569]"
              >
                <div>
                  <div className="relative">
                    <ProjectVisualPreview project={project} />
                    {project.featured && (
                      <span className="pointer-events-none absolute top-3 left-3 z-10 inline-flex items-center gap-1 rounded-full border border-[#FBBF24]/40 bg-[#0B1120]/85 px-2.5 py-0.5 font-mono text-[11px] font-semibold text-[#FBBF24] backdrop-blur-xs">
                        <Star className="h-3 w-3 fill-current" aria-hidden="true" />
                        Featured
                      </span>
                    )}
                  </div>

                  <div className="p-6">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span className="rounded-md border border-[#2563EB]/25 bg-[#2563EB]/10 px-2.5 py-0.5 font-mono text-[11px] font-semibold text-[#2563EB] dark:border-[#38BDF8]/30 dark:bg-[#38BDF8]/10 dark:text-[#38BDF8]">
                        {project.category}
                      </span>
                      {project.year && (
                        <span className="font-mono text-xs text-[#64748B] dark:text-[#94A3B8]">
                          {project.year}
                        </span>
                      )}
                    </div>

                    <h2 className="mt-3.5 text-lg font-bold tracking-tight text-[#0F172A] dark:text-[#F8FAFC]">
                      <Link
                        to={`/projects/${project.slug}`}
                        className="transition-colors hover:text-[#2563EB] dark:hover:text-[#38BDF8]"
                      >
                        {project.title}
                      </Link>
                    </h2>

                    <p className="mt-2 line-clamp-3 text-sm leading-[1.65] text-[#475569] dark:text-[#CBD5E1]">
                      {project.summary}
                    </p>

                    {visibleStack.length > 0 && (
                      <div className="mt-4 flex flex-wrap gap-1.5">
                        {visibleStack.map((tech) => (
                          <span
                            key={tech}
                            className="rounded-md border border-[#E2E8F0] bg-[#F8FAFC] px-2 py-0.5 font-mono text-[11px] font-medium text-[#475569] dark:border-[#334155] dark:bg-[#0B1120] dark:text-[#CBD5E1]"
                          >
                            {tech}
                          </span>
                        ))}
                        {extraStack > 0 && (
                          <span className="rounded-md border border-[#E2E8F0] bg-[#F8FAFC] px-2 py-0.5 font-mono text-[11px] font-medium text-[#64748B] dark:border-[#334155] dark:bg-[#0B1120] dark:text-[#94A3B8]">
                            +{extraStack}
                          </span>
                        )}
                      </div>
                    )}
                  </div>
                </div>

                <div className="flex items-center justify-between gap-2 border-t border-[#E2E8F0] px-6 py-3 dark:border-[#334155]">
                  <Link
                    to={`/projects/${project.slug}`}
                    className="inline-flex min-h-[44px] items-center gap-1.5 text-sm font-semibold text-[#2563EB] transition-colors hover:text-[#1D4ED8] dark:text-[#38BDF8] dark:hover:text-[#7DD3FC]"
                  >
                    <span>Explore Case Study</span>
                    <ArrowRight className="h-4 w-4" strokeWidth={1.75} aria-hidden="true" />
                  </Link>

                  <div className="flex items-center gap-1">
                    {project.githubUrl && (
                      <a
                        href={project.githubUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={`View ${project.title} repository on GitHub`}
                        className="inline-flex min-h-[44px] min-w-[44px] items-center justify-center rounded-lg text-[#475569] transition-colors hover:bg-[#F8FAFC] hover:text-[#0F172A] dark:text-[#CBD5E1] dark:hover:bg-[#0B1120] dark:hover:text-[#F8FAFC]"
                      >
                        <Github className="h-[18px] w-[18px]" strokeWidth={1.75} aria-hidden="true" />
                      </a>
                    )}
                    {project.liveUrl && (
                      <a
                        href={project.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={`Open live site for ${project.title}`}
                        className="inline-flex min-h-[44px] min-w-[44px] items-center justify-center rounded-lg text-[#059669] transition-colors hover:bg-[#F8FAFC] dark:text-[#34D399] dark:hover:bg-[#0B1120]"
                      >
                        <ExternalLink className="h-[18px] w-[18px]" strokeWidth={1.75} aria-hidden="true" />
                      </a>
                    )}
                  </div>
                </div>
              </motion.article>
            );
          })}
        </div>
      )}
    </motion.div>
  );
}
