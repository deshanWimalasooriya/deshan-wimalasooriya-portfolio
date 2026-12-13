import { motion } from 'framer-motion';
import {
  ArrowDown,
  ArrowLeft,
  ArrowRight,
  ExternalLink,
  Github,
} from 'lucide-react';
import { Link, useParams } from 'react-router-dom';
import { getNextProject, getProjectBySlug } from '../data/projects';
import { PAGE_TRANSITION } from '../lib/motion';
import NotFoundPage from './NotFoundPage';

export default function ProjectCaseStudyPage() {
  const { slug } = useParams();
  const project = getProjectBySlug(slug);

  if (!project) {
    return <NotFoundPage />;
  }

  const nextProject = getNextProject(slug);
  const { caseStudy } = project;

  return (
    <motion.div {...PAGE_TRANSITION}>
      {/* Sticky Top Breadcrumb */}
      <div className="sticky top-16 z-30 border-b border-[#27272A] bg-[#09090B]/90 backdrop-blur-md">
        <div className="mx-auto flex h-12 max-w-[1160px] items-center justify-between px-4 sm:px-6 lg:px-8">
          <Link
            to="/#projects"
            className="inline-flex min-h-[44px] items-center gap-2 font-mono text-xs font-medium text-[#A1A1AA] transition-colors hover:text-[#FAFAFA]"
          >
            <ArrowLeft className="h-4 w-4" strokeWidth={1.5} aria-hidden="true" />
            <span>Back to Projects</span>
          </Link>

          <span className="hidden font-mono text-xs text-[#8E8E98] sm:inline">
            /projects/{project.slug}
          </span>
        </div>
      </div>

      <article className="mx-auto max-w-[1160px] px-4 py-16 sm:px-6 md:py-24 lg:px-8">
        {/* Project Header */}
        <header className="border-b border-[#27272A] pb-12">
          <div className="flex flex-wrap items-center gap-3">
            <span className="rounded border border-[#27272A] bg-[#111113] px-2.5 py-1 font-mono text-xs text-[#38BDF8]">
              {project.badge}
            </span>
            <span className="font-mono text-xs text-[#8E8E98]">
              {project.year}
            </span>
            <span aria-hidden="true" className="text-[#27272A]">
              •
            </span>
            <span className="font-mono text-xs text-[#A1A1AA]">
              {project.role}
            </span>
          </div>

          <h1 className="mt-5 text-3xl font-bold tracking-tight text-[#FAFAFA] sm:text-5xl">
            {project.title}
          </h1>

          <p className="mt-5 max-w-3xl text-base leading-relaxed text-[#A1A1AA] sm:text-lg">
            {project.summary}
          </p>

          <div className="mt-6 flex flex-wrap gap-2">
            {project.stack.map((tech) => (
              <span
                key={tech}
                className="rounded border border-[#27272A] bg-[#111113] px-3 py-1 font-mono text-xs text-[#FAFAFA]"
              >
                {tech}
              </span>
            ))}
          </div>

          {(project.liveUrl || project.githubUrl) && (
            <div className="mt-8 flex flex-wrap items-center gap-3">
              {project.liveUrl && (
                <a
                  href={project.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[44px] items-center gap-2 rounded-md bg-[#FAFAFA] px-5 text-sm font-semibold text-[#09090B] transition-colors hover:bg-[#E4E4E7]"
                >
                  <span>Visit Live Deployment</span>
                  <ExternalLink className="h-4 w-4" strokeWidth={1.5} aria-hidden="true" />
                </a>
              )}

              {project.githubUrl && (
                <a
                  href={project.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[44px] items-center gap-2 rounded-md border border-[#27272A] bg-[#111113] px-5 text-sm font-medium text-[#FAFAFA] transition-colors hover:border-[#3F3F46] hover:bg-[#18181B]"
                >
                  <Github className="h-4 w-4" strokeWidth={1.5} aria-hidden="true" />
                  <span>View Source on GitHub</span>
                </a>
              )}
            </div>
          )}
        </header>

        {/* Case Study Sections */}
        <div className="mt-14 space-y-16">
          {/* 01. The Challenge */}
          <section aria-labelledby="challenge-heading">
            <h2
              id="challenge-heading"
              className="font-mono text-xs font-semibold tracking-wider text-[#38BDF8] uppercase"
            >
              01. The Challenge
            </h2>
            <div className="mt-4 rounded-xl border border-[#27272A] bg-[#111113] p-6 md:p-8">
              <p className="max-w-3xl text-base leading-relaxed text-[#A1A1AA]">
                {caseStudy.challenge}
              </p>
            </div>
          </section>

          {/* 02. System Architecture & Flow (Structured HTML/CSS Diagram) */}
          <section aria-labelledby="architecture-heading">
            <h2
              id="architecture-heading"
              className="font-mono text-xs font-semibold tracking-wider text-[#38BDF8] uppercase"
            >
              02. System Architecture &amp; Flow
            </h2>
            <div className="mt-4 rounded-xl border border-[#27272A] bg-[#111113] p-6 md:p-8">
              <div className="space-y-4">
                {caseStudy.architecture.map((tier, idx) => (
                  <div key={tier.layer}>
                    <div className="rounded-lg border border-[#27272A] bg-[#09090B] p-4 sm:p-5">
                      <div className="mb-3 flex items-center justify-between">
                        <span className="font-mono text-xs font-semibold text-[#FAFAFA]">
                          {tier.layer}
                        </span>
                        <span className="font-mono text-[11px] text-[#8E8E98]">
                          LAYER 0{idx + 1}
                        </span>
                      </div>
                      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
                        {tier.nodes.map((node) => (
                          <div
                            key={node.name}
                            className="rounded-md border border-[#27272A] bg-[#111113] p-3.5"
                          >
                            <p className="font-mono text-xs font-semibold text-[#38BDF8]">
                              {node.name}
                            </p>
                            <p className="mt-1.5 text-xs leading-relaxed text-[#A1A1AA]">
                              {node.detail}
                            </p>
                          </div>
                        ))}
                      </div>
                    </div>

                    {idx < caseStudy.architecture.length - 1 && (
                      <div
                        className="flex justify-center py-2 text-[#71717A]"
                        aria-hidden="true"
                      >
                        <ArrowDown className="h-4 w-4" strokeWidth={1.5} />
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </div>
          </section>

          {/* 03. Key Engineering Decisions */}
          <section aria-labelledby="decisions-heading">
            <h2
              id="decisions-heading"
              className="font-mono text-xs font-semibold tracking-wider text-[#38BDF8] uppercase"
            >
              03. Key Engineering Decisions
            </h2>
            <div className="mt-4 grid grid-cols-1 gap-6 md:grid-cols-3">
              {caseStudy.decisions.map((decision) => (
                <div
                  key={decision.title}
                  className="rounded-xl border border-[#27272A] bg-[#111113] p-6"
                >
                  <h3 className="text-base font-semibold tracking-tight text-[#FAFAFA]">
                    {decision.title}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-[#A1A1AA]">
                    {decision.detail}
                  </p>
                </div>
              ))}
            </div>
          </section>

          {/* 04. Measurable Outcomes */}
          <section aria-labelledby="outcomes-heading">
            <h2
              id="outcomes-heading"
              className="font-mono text-xs font-semibold tracking-wider text-[#38BDF8] uppercase"
            >
              04. Measurable Outcomes
            </h2>
            <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {caseStudy.outcomes.map((item) => (
                <div
                  key={item.label}
                  className="rounded-xl border border-[#27272A] bg-[#111113] p-6"
                >
                  <p className="font-mono text-2xl font-bold text-[#FAFAFA]">
                    {item.metric}
                  </p>
                  <p className="mt-2 text-sm leading-relaxed text-[#A1A1AA]">
                    {item.label}
                  </p>
                </div>
              ))}
            </div>
          </section>
        </div>

        {/* Next Project Navigation Footer */}
        <nav
          aria-label="Next Project"
          className="mt-20 border-t border-[#27272A] pt-10"
        >
          <p className="font-mono text-xs text-[#8E8E98]">NEXT CASE STUDY</p>
          <Link
            to={`/projects/${nextProject.slug}`}
            className="mt-3 flex min-h-[64px] items-center justify-between gap-4 rounded-xl border border-[#27272A] bg-[#111113] p-6 transition-colors hover:border-[#3F3F46] hover:bg-[#18181B]"
          >
            <div>
              <p className="font-mono text-xs text-[#38BDF8]">
                {nextProject.badge}
              </p>
              <p className="mt-1 text-lg font-semibold text-[#FAFAFA] sm:text-xl">
                {nextProject.title}
              </p>
            </div>
            <ArrowRight
              className="h-5 w-5 shrink-0 text-[#FAFAFA]"
              strokeWidth={1.5}
              aria-hidden="true"
            />
          </Link>
        </nav>
      </article>
    </motion.div>
  );
}
