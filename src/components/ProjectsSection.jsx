import { useState } from 'react';
import { motion } from 'framer-motion';
import {
  ArrowRight,
  CheckCircle2,
  ExternalLink,
  Github,
  Lock,
  MapPin,
} from 'lucide-react';
import { Link } from 'react-router-dom';
import { PROJECT_FILTERS, PROJECTS } from '../data/projects';
import { createRevealProps, EASE_OUT } from '../lib/motion';

function ProjectVisualPreview({ slug }) {
  if (slug === 'wimalasooriya-farms') {
    return (
      <div className="relative flex h-[190px] flex-col justify-between overflow-hidden border-b border-[#E2E8F0] bg-gradient-to-br from-[#ECFDF5] via-[#F8FAFC] to-[#D1FAE5]/60 p-5 dark:border-[#334155] dark:from-[#064E3B]/40 dark:via-[#0F172A] dark:to-[#065F46]/30">
        <div className="flex items-center justify-between gap-2">
          <span className="font-mono text-[11px] font-semibold text-[#059669] dark:text-[#34D399]">
            wimalasooriya-farms.web.app
          </span>
          <span className="inline-flex items-center gap-1.5 rounded-full border border-[#059669]/30 bg-white/90 px-2.5 py-0.5 font-mono text-[11px] font-semibold text-[#059669] dark:bg-[#0F172A] dark:text-[#34D399]">
            <span className="h-1.5 w-1.5 rounded-full bg-[#059669] dark:bg-[#34D399]" />
            200 OK
          </span>
        </div>

        <div className="rounded-xl border border-[#059669]/20 bg-white/95 p-3.5 shadow-[0_4px_12px_rgba(5,150,105,0.08)] dark:border-[#34D399]/20 dark:bg-[#1E293B]">
          <p className="text-xs font-semibold text-[#0F172A] dark:text-[#F8FAFC]">
            Live Web Portal + 3 Flutter Apps
          </p>
          <div className="mt-2.5 flex flex-wrap gap-1.5">
            {['Bronze', 'Silver', 'Gold', 'Platinum'].map((tier) => (
              <span
                key={tier}
                className="rounded border border-[#059669]/25 bg-[#ECFDF5] px-2 py-0.5 font-mono text-[10px] font-medium text-[#047857] dark:border-[#34D399]/30 dark:bg-[#064E3B]/50 dark:text-[#34D399]"
              >
                {tier}
              </span>
            ))}
          </div>
        </div>
      </div>
    );
  }

  if (slug === 'openshift-tekton-cicd') {
    return (
      <div className="relative flex h-[190px] flex-col justify-between overflow-hidden border-b border-[#E2E8F0] bg-gradient-to-br from-[#FFFBEB] via-[#F8FAFC] to-[#FEF3C7]/60 p-5 dark:border-[#334155] dark:from-[#78350F]/30 dark:via-[#0F172A] dark:to-[#92400E]/20">
        <div className="flex items-center justify-between gap-2">
          <span className="font-mono text-[11px] font-semibold text-[#D97706] dark:text-[#FBBF24]">
            TEKTON PIPELINERUN
          </span>
          <span className="rounded-full border border-[#D97706]/30 bg-white/90 px-2.5 py-0.5 font-mono text-[11px] font-semibold text-[#D97706] dark:bg-[#0F172A] dark:text-[#FBBF24]">
            5 / 5 GATES
          </span>
        </div>

        <div className="grid grid-cols-4 gap-2">
          {['Clone', 'Flake8', 'Nose', 'Deploy'].map((step) => (
            <div
              key={step}
              className="flex flex-col items-center justify-center rounded-lg border border-[#D97706]/25 bg-white/95 px-2 py-2.5 shadow-[0_2px_8px_rgba(217,119,6,0.08)] dark:border-[#FBBF24]/25 dark:bg-[#1E293B]"
            >
              <CheckCircle2
                className="h-3.5 w-3.5 text-[#059669] dark:text-[#34D399]"
                strokeWidth={2}
              />
              <span className="mt-1 font-mono text-[10px] font-semibold text-[#0F172A] dark:text-[#F8FAFC]">
                {step}
              </span>
            </div>
          ))}
        </div>
      </div>
    );
  }

  if (slug === 'bookgrid-library-system') {
    return (
      <div className="relative flex h-[190px] flex-col justify-between overflow-hidden border-b border-[#E2E8F0] bg-gradient-to-br from-[#EEF2FF] via-[#F8FAFC] to-[#E0E7FF]/60 p-5 dark:border-[#334155] dark:from-[#312E81]/35 dark:via-[#0F172A] dark:to-[#3730A3]/25">
        <div className="flex items-center justify-between gap-2">
          <span className="font-mono text-[11px] font-semibold text-[#4F46E5] dark:text-[#818CF8]">
            EC6060 • CONCURRENT ENGINE
          </span>
          <span className="inline-flex items-center gap-1 rounded-full border border-[#4F46E5]/30 bg-white/90 px-2.5 py-0.5 font-mono text-[10px] font-semibold text-[#4F46E5] dark:bg-[#0F172A] dark:text-[#818CF8]">
            <Lock className="h-3 w-3" />
            Lock: Active
          </span>
        </div>

        <div className="rounded-xl border border-[#4F46E5]/20 bg-white/95 p-3.5 shadow-[0_4px_12px_rgba(79,70,229,0.08)] dark:border-[#818CF8]/20 dark:bg-[#1E293B]">
          <p className="font-mono text-[10px] font-semibold text-[#64748B] dark:text-[#94A3B8]">
            ROLE-BASED ACCESS CONTROL
          </p>
          <div className="mt-2 flex flex-wrap gap-1.5">
            {['Student', 'Staff', 'Librarian', 'Admin'].map((role) => (
              <span
                key={role}
                className="rounded border border-[#4F46E5]/25 bg-[#EEF2FF] px-2 py-0.5 font-mono text-[10px] font-semibold text-[#4338CA] dark:border-[#818CF8]/30 dark:bg-[#312E81]/50 dark:text-[#A5B4FC]"
              >
                {role}
              </span>
            ))}
          </div>
        </div>
      </div>
    );
  }

  // Sri Lanka Smart Travel Planner
  return (
    <div className="relative flex h-[190px] flex-col justify-between overflow-hidden border-b border-[#E2E8F0] bg-gradient-to-br from-[#F0FDFA] via-[#F8FAFC] to-[#CCFBF1]/60 p-5 dark:border-[#334155] dark:from-[#134E4A]/35 dark:via-[#0F172A] dark:to-[#115E59]/25">
      <div className="flex items-center justify-between gap-2">
        <span className="font-mono text-[11px] font-semibold text-[#0D9488] dark:text-[#2DD4BF]">
          SURPRISE ITINERARY FLOW
        </span>
        <span className="rounded-full border border-[#0D9488]/30 bg-white/90 px-2.5 py-0.5 font-mono text-[10px] font-semibold text-[#0D9488] dark:bg-[#0F172A] dark:text-[#2DD4BF]">
          MySQL ML
        </span>
      </div>

      <div className="flex items-center justify-between gap-1.5 rounded-xl border border-[#0D9488]/20 bg-white/95 px-3.5 py-3 shadow-[0_4px_12px_rgba(13,148,136,0.08)] dark:border-[#2DD4BF]/20 dark:bg-[#1E293B]">
        {['Colombo', 'Matale', 'Ella'].map((stop, i) => (
          <div key={stop} className="flex items-center gap-1.5">
            <span className="inline-flex items-center gap-1 rounded bg-[#F0FDFA] px-2 py-1 font-mono text-[11px] font-semibold text-[#0F766E] dark:bg-[#134E4A]/50 dark:text-[#5EEAD4]">
              <MapPin className="h-3 w-3" />
              {stop}
            </span>
            {i < 2 && (
              <span className="font-mono text-xs text-[#64748B] dark:text-[#94A3B8]">
                →
              </span>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}

const BADGE_ACCENTS = {
  'wimalasooriya-farms':
    'border-[#059669]/25 bg-[#059669]/10 text-[#059669] dark:border-[#34D399]/30 dark:text-[#34D399]',
  'openshift-tekton-cicd':
    'border-[#D97706]/25 bg-[#D97706]/10 text-[#D97706] dark:border-[#FBBF24]/30 dark:text-[#FBBF24]',
  'bookgrid-library-system':
    'border-[#4F46E5]/25 bg-[#4F46E5]/10 text-[#4F46E5] dark:border-[#818CF8]/30 dark:text-[#818CF8]',
  'sri-lanka-travel-planner':
    'border-[#0D9488]/25 bg-[#0D9488]/10 text-[#0D9488] dark:border-[#2DD4BF]/30 dark:text-[#2DD4BF]',
};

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
      className="border-b border-[#E2E8F0] py-20 md:py-28 dark:border-[#334155]"
    >
      <div className="mx-auto max-w-[1160px] px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <motion.div {...createRevealProps(0)} className="max-w-2xl">
            <p className="font-mono text-xs font-semibold tracking-wider text-[#2563EB] uppercase dark:text-[#38BDF8]">
              Selected Systems &amp; Case Studies
            </p>
            <h2
              id="projects-heading"
              className="mt-3 text-3xl font-bold tracking-tight text-[#0F172A] sm:text-4xl dark:text-[#F8FAFC]"
            >
              Featured Engineering Work
            </h2>
          </motion.div>

          {/* Hick's Law: Strictly 3 filter tabs with layoutId sliding pill */}
          <div
            role="tablist"
            aria-label="Filter projects by engineering domain"
            className="inline-flex flex-wrap items-center gap-1 rounded-xl border border-[#E2E8F0] bg-white p-1 shadow-[0_2px_8px_rgba(15,23,42,0.04)] dark:border-[#334155] dark:bg-[#1E293B]"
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
                  className={`relative min-h-[44px] rounded-lg px-4 text-sm font-medium transition-colors ${
                    isSelected
                      ? 'text-white dark:text-[#0F172A]'
                      : 'text-[#475569] hover:text-[#0F172A] dark:text-[#CBD5E1] dark:hover:text-[#F8FAFC]'
                  }`}
                >
                  {isSelected && (
                    <motion.span
                      layoutId="project-filter-pill"
                      transition={{ duration: 0.25, ease: EASE_OUT }}
                      className="absolute inset-0 rounded-lg bg-[#2563EB] dark:bg-[#38BDF8]"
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

            const badgeStyle =
              BADGE_ACCENTS[project.slug] ||
              'border-[#2563EB]/25 bg-[#2563EB]/10 text-[#2563EB]';

            return (
              <motion.article
                key={project.slug}
                layout
                {...revealProps}
                whileHover={{ y: -4, transition: { duration: 0.2, ease: EASE_OUT } }}
                className="flex flex-col justify-between overflow-hidden rounded-2xl border border-[#E2E8F0] bg-white shadow-[0_2px_10px_rgba(15,23,42,0.04)] transition-all hover:border-[#CBD5E1] hover:shadow-[0_12px_30px_rgba(15,23,42,0.08)] dark:border-[#334155] dark:bg-[#1E293B] dark:shadow-none dark:hover:border-[#475569]"
              >
                <div>
                  {/* Custom Coded Visual Header */}
                  <ProjectVisualPreview slug={project.slug} />

                  {/* Content Body */}
                  <div className="p-6 md:p-7">
                    <div className="flex items-start justify-between gap-4">
                      <div className="flex flex-wrap items-center gap-2">
                        <span
                          className={`rounded-md border px-2.5 py-1 font-mono text-xs font-semibold ${badgeStyle}`}
                        >
                          {project.badge}
                        </span>
                        <span className="font-mono text-xs text-[#64748B] dark:text-[#94A3B8]">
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
                            className="inline-flex min-h-[44px] min-w-[44px] items-center justify-center rounded-lg border border-transparent text-[#475569] transition-colors hover:border-[#E2E8F0] hover:bg-[#F8FAFC] hover:text-[#0F172A] dark:text-[#CBD5E1] dark:hover:border-[#334155] dark:hover:bg-[#0F172A] dark:hover:text-[#F8FAFC]"
                          >
                            <Github className="h-[18px] w-[18px]" strokeWidth={1.75} aria-hidden="true" />
                          </a>
                        )}
                        {project.liveUrl && (
                          <a
                            href={project.liveUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            title={`Open live deployment: ${project.liveUrl}`}
                            aria-label={`Open live site for ${project.shortTitle}`}
                            className="inline-flex min-h-[44px] min-w-[44px] items-center justify-center rounded-lg border border-transparent text-[#059669] transition-colors hover:border-[#E2E8F0] hover:bg-[#F8FAFC] dark:text-[#34D399] dark:hover:border-[#334155] dark:hover:bg-[#0F172A]"
                          >
                            <ExternalLink className="h-[18px] w-[18px]" strokeWidth={1.75} aria-hidden="true" />
                          </a>
                        )}
                      </div>
                    </div>

                    <h3 className="mt-4 text-xl font-bold tracking-tight text-[#0F172A] dark:text-[#F8FAFC]">
                      <Link
                        to={`/projects/${project.slug}`}
                        className="transition-colors hover:text-[#2563EB] dark:hover:text-[#38BDF8]"
                      >
                        {project.title}
                      </Link>
                    </h3>

                    <p className="mt-2.5 text-sm leading-[1.65] text-[#475569] sm:text-base dark:text-[#CBD5E1]">
                      {project.summary}
                    </p>

                    <div className="mt-5 flex flex-wrap gap-2">
                      {project.stack.map((tech) => (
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
                    className="inline-flex min-h-[44px] items-center gap-2 text-sm font-semibold text-[#2563EB] transition-colors hover:text-[#1D4ED8] dark:text-[#38BDF8] dark:hover:text-[#7DD3FC]"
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
            );
          })}
        </div>
      </div>
    </section>
  );
}
