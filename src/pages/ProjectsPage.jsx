import { useMemo, useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, ExternalLink, Github, Search, X } from 'lucide-react';
import { Link } from 'react-router-dom';
import { ProjectVisualPreview } from '../components/ProjectVisualPreview';
import { usePortfolioData } from '../context/PortfolioDataContext';
import { PROJECT_CATEGORIES } from '../data/projects';
import { EASE_OUT, PAGE_TRANSITION } from '../lib/motion';

export default function ProjectsPage() {
  const { projects } = usePortfolioData();
  const [activeCategory, setActiveCategory] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');

  const filteredProjects = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return projects.filter((project) => {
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
  }, [activeCategory, projects, searchQuery]);

  return (
    <motion.div
      {...PAGE_TRANSITION}
      className="mx-auto max-w-[1160px] px-4 py-14 sm:px-6 md:py-20 lg:px-8"
    >
      {/* Page Header */}
      <header className="border-b border-[#E2E8F0] pb-10 dark:border-[#334155]">
        <p className="font-mono text-xs font-semibold tracking-wider text-[#2563EB] uppercase dark:text-[#38BDF8]">
          Systems &amp; Engineering Case Studies
        </p>
        <h1 className="mt-3 text-3xl font-extrabold tracking-tight text-[#0F172A] sm:text-5xl dark:text-[#F8FAFC]">
          Projects Archive
        </h1>
        <p className="mt-4 max-w-2xl text-base leading-[1.65] text-[#475569] dark:text-[#CBD5E1]">
          Production web portals, cross-platform Flutter suites, concurrent REST architectures, and automated OpenShift/Tekton CI/CD pipelines.
        </p>

        {/* Search + Category Filter Bar */}
        <div className="mt-8 flex flex-col justify-between gap-4 lg:flex-row lg:items-center">
          {/* Live Search Input */}
          <div className="relative w-full lg:max-w-sm">
            <Search
              className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-[#64748B] dark:text-[#94A3B8]"
              aria-hidden="true"
            />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search by project name or tech stack..."
              aria-label="Search projects"
              className="min-h-[44px] w-full rounded-xl border border-[#E2E8F0] bg-white pr-10 pl-10 text-sm text-[#0F172A] placeholder-[#64748B] shadow-[0_2px_8px_rgba(15,23,42,0.03)] transition-colors focus:border-[#2563EB] focus:outline-none dark:border-[#334155] dark:bg-[#1E293B] dark:text-[#F8FAFC] dark:focus:border-[#38BDF8]"
            />
            {searchQuery && (
              <button
                type="button"
                onClick={() => setSearchQuery('')}
                aria-label="Clear search"
                className="absolute top-1/2 right-2 flex h-8 w-8 -translate-y-1/2 items-center justify-center rounded-lg text-[#64748B] hover:bg-[#F1F5F9] dark:text-[#94A3B8] dark:hover:bg-[#334155]"
              >
                <X className="h-4 w-4" aria-hidden="true" />
              </button>
            )}
          </div>

          {/* Framer Motion layoutId Category Tabs */}
          <div
            role="tablist"
            aria-label="Filter projects by category"
            className="inline-flex flex-wrap items-center gap-1 rounded-xl border border-[#E2E8F0] bg-white p-1 shadow-[0_2px_8px_rgba(15,23,42,0.04)] dark:border-[#334155] dark:bg-[#1E293B]"
          >
            {PROJECT_CATEGORIES.map((category) => {
              const isSelected = activeCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => setActiveCategory(category)}
                  className={`relative min-h-[44px] rounded-lg px-3.5 text-sm font-medium transition-colors ${
                    isSelected
                      ? 'text-white dark:text-[#0F172A]'
                      : 'text-[#475569] hover:text-[#0F172A] dark:text-[#CBD5E1] dark:hover:text-[#F8FAFC]'
                  }`}
                >
                  {isSelected && (
                    <motion.span
                      layoutId="projects-page-filter-pill"
                      transition={{ duration: 0.24, ease: EASE_OUT }}
                      className="absolute inset-0 rounded-lg bg-[#2563EB] dark:bg-[#38BDF8]"
                      aria-hidden="true"
                    />
                  )}
                  <span className="relative z-10">{category}</span>
                </button>
              );
            })}
          </div>
        </div>
      </header>

      {/* Projects Grid */}
      {filteredProjects.length === 0 ? (
        <div className="mt-12 rounded-2xl border border-[#E2E8F0] bg-white p-12 text-center dark:border-[#334155] dark:bg-[#1E293B]">
          <p className="text-base font-semibold text-[#0F172A] dark:text-[#F8FAFC]">
            No projects match your current filter.
          </p>
          <button
            type="button"
            onClick={() => {
              setActiveCategory('All');
              setSearchQuery('');
            }}
            className="mt-4 inline-flex min-h-[44px] items-center rounded-lg bg-[#2563EB] px-4 text-sm font-semibold text-white dark:bg-[#38BDF8] dark:text-[#0F172A]"
          >
            Reset Filters
          </button>
        </div>
      ) : (
        <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2">
          {filteredProjects.map((project, index) => (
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
                <ProjectVisualPreview project={project} />

                <div className="p-6 md:p-7">
                  <div className="flex items-start justify-between gap-4">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="rounded-md border border-[#2563EB]/25 bg-[#2563EB]/10 px-2.5 py-1 font-mono text-xs font-semibold text-[#2563EB] dark:border-[#38BDF8]/30 dark:bg-[#38BDF8]/10 dark:text-[#38BDF8]">
                        {project.category}
                      </span>
                      {project.year && (
                        <span className="font-mono text-xs text-[#64748B] dark:text-[#94A3B8]">
                          {project.year}
                        </span>
                      )}
                    </div>

                    <div className="flex items-center gap-1">
                      {project.githubUrl && (
                        <a
                          href={project.githubUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          aria-label={`View ${project.title} repository on GitHub`}
                          className="inline-flex min-h-[44px] min-w-[44px] items-center justify-center rounded-lg text-[#475569] transition-colors hover:bg-[#F8FAFC] hover:text-[#0F172A] dark:text-[#CBD5E1] dark:hover:bg-[#0F172A]"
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
                          className="inline-flex min-h-[44px] min-w-[44px] items-center justify-center rounded-lg text-[#059669] transition-colors hover:bg-[#F8FAFC] dark:text-[#34D399] dark:hover:bg-[#0F172A]"
                        >
                          <ExternalLink className="h-[18px] w-[18px]" strokeWidth={1.75} aria-hidden="true" />
                        </a>
                      )}
                    </div>
                  </div>

                  <h2 className="mt-4 text-xl font-bold tracking-tight text-[#0F172A] dark:text-[#F8FAFC]">
                    <Link
                      to={`/projects/${project.slug}`}
                      className="transition-colors hover:text-[#2563EB] dark:hover:text-[#38BDF8]"
                    >
                      {project.title}
                    </Link>
                  </h2>

                  <p className="mt-2.5 text-sm leading-[1.65] text-[#475569] sm:text-base dark:text-[#CBD5E1]">
                    {project.summary}
                  </p>

                  <div className="mt-5 flex flex-wrap gap-2">
                    {(project.techStack || []).map((tech) => (
                      <span
                        key={tech}
                        className="rounded-md border border-[#E2E8F0] bg-[#F8FAFC] px-2.5 py-1 font-mono text-xs font-medium text-[#475569] dark:border-[#334155] dark:bg-[#0F172A] dark:text-[#CBD5E1]"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              <div className="flex items-center justify-between border-t border-[#E2E8F0] px-6 py-3.5 md:px-7 dark:border-[#334155]">
                <Link
                  to={`/projects/${project.slug}`}
                  className="inline-flex min-h-[44px] items-center gap-2 text-sm font-semibold text-[#2563EB] transition-colors hover:text-[#1D4ED8] dark:text-[#38BDF8]"
                >
                  <span>Explore Case Study</span>
                  <ArrowRight className="h-4 w-4" strokeWidth={1.75} aria-hidden="true" />
                </Link>

                {project.liveUrl && (
                  <span className="inline-flex items-center gap-1.5 font-mono text-xs font-medium text-[#059669] dark:text-[#34D399]">
                    <span className="h-1.5 w-1.5 rounded-full bg-[#059669] dark:bg-[#34D399]" aria-hidden="true" />
                    Live
                  </span>
                )}
              </div>
            </motion.article>
          ))}
        </div>
      )}
    </motion.div>
  );
}
