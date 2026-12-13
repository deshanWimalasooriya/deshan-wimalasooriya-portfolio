import { useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, ExternalLink, Github } from 'lucide-react';
import { Link } from 'react-router-dom';
import { PROJECT_FILTERS, PROJECTS } from '../data/projects';
import { createRevealProps, EASE_OUT } from '../lib/motion';

export default function ProjectsSection() {
  const [activeFilter, setActiveFilter] = useState('All');
  const [hasFiltered, setHasFiltered] = useState(false);

  const handleFilterChange = (filter) => {
    setHasFiltered(true);
    setActiveFilter(filter);
  };

  const filteredProjects =
    activeFilter === 'All'
      ? PROJECTS
      : PROJECTS.filter((project) => project.categories.includes(activeFilter));

  return (
    <section
      id="projects"
      aria-labelledby="projects-heading"
      className="border-b border-[#27272A] py-24 md:py-32"
    >
      <div className="mx-auto max-w-[1160px] px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <motion.div {...createRevealProps(0)} className="max-w-2xl">
            <p className="font-mono text-xs font-medium tracking-wider text-[#38BDF8] uppercase">
              Selected Systems &amp; Case Studies
            </p>
            <h2
              id="projects-heading"
              className="mt-3 text-3xl font-bold tracking-tight text-[#FAFAFA] sm:text-4xl"
            >
              Featured Engineering Work
            </h2>
          </motion.div>

          {/* Hick's Law: Strictly 3 filter tabs with layoutId sliding pill */}
          <div
            role="tablist"
            aria-label="Filter projects by engineering domain"
            className="inline-flex flex-wrap items-center gap-1 rounded-lg border border-[#27272A] bg-[#111113] p-1"
          >
            {PROJECT_FILTERS.map((filter) => {
              const isSelected = activeFilter === filter;
              return (
                <button
                  key={filter}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => handleFilterChange(filter)}
                  className={`relative min-h-[44px] rounded-md px-4 text-sm font-medium transition-colors ${
                    isSelected
                      ? 'text-[#09090B]'
                      : 'text-[#A1A1AA] hover:text-[#FAFAFA]'
                  }`}
                >
                  {isSelected && (
                    <motion.span
                      layoutId="project-filter-pill"
                      transition={{ duration: 0.25, ease: EASE_OUT }}
                      className="absolute inset-0 rounded-md bg-[#FAFAFA]"
                      aria-hidden="true"
                    />
                  )}
                  <span className="relative z-10">{filter}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Project Cards Grid */}
        <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2">
          {filteredProjects.map((project, index) => {
            const revealProps = hasFiltered
              ? {
                  initial: { opacity: 0, y: 10 },
                  animate: { opacity: 1, y: 0 },
                  transition: {
                    duration: 0.25,
                    delay: Math.min(index * 0.04, 0.16),
                    ease: EASE_OUT,
                  },
                }
              : createRevealProps(index);

            return (
              <motion.article
                key={project.slug}
                layout
                {...revealProps}
                whileHover={{ y: -2, transition: { duration: 0.2, ease: EASE_OUT } }}
                className="flex flex-col justify-between rounded-xl border border-[#27272A] bg-[#111113] p-6 transition-colors hover:border-[#3F3F46] hover:bg-[#18181B] md:p-8"
              >
              <div>
                <div className="flex items-start justify-between gap-4">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="rounded border border-[#27272A] bg-[#09090B] px-2.5 py-1 font-mono text-xs text-[#38BDF8]">
                      {project.badge}
                    </span>
                    <span className="font-mono text-xs text-[#8E8E98]">
                      {project.year}
                    </span>
                  </div>

                  <div className="flex items-center gap-1">
                    {project.githubUrl && (
                      <a
                        href={project.githubUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        title={`View ${project.shortTitle} source on GitHub`}
                        aria-label={`View ${project.shortTitle} repository on GitHub`}
                        className="inline-flex min-h-[44px] min-w-[44px] items-center justify-center rounded-md border border-transparent text-[#A1A1AA] transition-colors hover:border-[#27272A] hover:bg-[#09090B] hover:text-[#FAFAFA]"
                      >
                        <Github className="h-[18px] w-[18px]" strokeWidth={1.5} aria-hidden="true" />
                      </a>
                    )}
                    {project.liveUrl && (
                      <a
                        href={project.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        title={`Open live deployment: ${project.liveUrl}`}
                        aria-label={`Open live site for ${project.shortTitle}`}
                        className="inline-flex min-h-[44px] min-w-[44px] items-center justify-center rounded-md border border-transparent text-[#A1A1AA] transition-colors hover:border-[#27272A] hover:bg-[#09090B] hover:text-[#38BDF8]"
                      >
                        <ExternalLink className="h-[18px] w-[18px]" strokeWidth={1.5} aria-hidden="true" />
                      </a>
                    )}
                  </div>
                </div>

                <h3 className="mt-4 text-xl font-semibold tracking-tight text-[#FAFAFA]">
                  <Link
                    to={`/projects/${project.slug}`}
                    className="transition-colors hover:text-[#38BDF8]"
                  >
                    {project.title}
                  </Link>
                </h3>

                <p className="mt-3 text-sm leading-relaxed text-[#A1A1AA] sm:text-base">
                  {project.summary}
                </p>

                <div className="mt-5 flex flex-wrap gap-2">
                  {project.stack.map((tech) => (
                    <span
                      key={tech}
                      className="rounded border border-[#27272A] bg-[#09090B] px-2.5 py-1 font-mono text-xs text-[#A1A1AA]"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

              <div className="mt-6 flex items-center justify-between border-t border-[#27272A] pt-5">
                <Link
                  to={`/projects/${project.slug}`}
                  className="inline-flex min-h-[44px] items-center gap-2 text-sm font-medium text-[#FAFAFA] transition-colors hover:text-[#38BDF8]"
                >
                  <span>Read Case Study</span>
                  <ArrowRight className="h-4 w-4" strokeWidth={1.5} aria-hidden="true" />
                </Link>

                {project.liveUrl && (
                  <span className="inline-flex items-center gap-1.5 font-mono text-xs text-[#22C55E]">
                    <span className="h-1.5 w-1.5 rounded-full bg-[#22C55E]" aria-hidden="true" />
                    Live
                  </span>
                )}
              </div>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
