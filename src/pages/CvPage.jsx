import { motion } from 'framer-motion';
import { ArrowLeft, Download, ExternalLink, Printer } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useProfile } from '../context/ProfileContext';
import { MILESTONES } from '../data/milestones';
import { PROFILE, extractGithubHandle } from '../data/profile';
import { PROJECTS } from '../data/projects';
import { SKILL_GROUPS } from '../data/skills';
import { PAGE_TRANSITION } from '../lib/motion';

export default function CvPage() {
  const { profile } = useProfile();
  const githubHandle = extractGithubHandle(profile.githubUrl);

  const handlePrint = () => {
    window.print();
  };

  return (
    <motion.div {...PAGE_TRANSITION}>
      {/* Sticky Top Action Bar */}
      <div className="no-print sticky top-16 z-30 border-b border-[#27272A] bg-[#09090B]/90 backdrop-blur-md">
        <div className="mx-auto flex h-14 max-w-[1160px] items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
          <Link
            to="/"
            className="inline-flex min-h-[44px] items-center gap-2 font-mono text-xs font-medium text-[#A1A1AA] transition-colors hover:text-[#FAFAFA]"
          >
            <ArrowLeft className="h-4 w-4" strokeWidth={1.5} aria-hidden="true" />
            <span>Back to Portfolio</span>
          </Link>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={handlePrint}
              className="inline-flex min-h-[44px] items-center gap-2 rounded-md border border-[#27272A] bg-[#111113] px-4 text-xs font-medium text-[#FAFAFA] transition-colors hover:border-[#3F3F46] hover:bg-[#18181B]"
            >
              <Printer className="h-4 w-4" strokeWidth={1.5} aria-hidden="true" />
              <span className="hidden sm:inline">Print View</span>
            </button>

            <a
              href={PROFILE.cvPath}
              download={PROFILE.cvFileName}
              className="inline-flex min-h-[44px] items-center gap-2 rounded-md bg-[#FAFAFA] px-4 text-xs font-semibold text-[#09090B] transition-colors hover:bg-[#E4E4E7]"
            >
              <Download className="h-4 w-4" strokeWidth={1.5} aria-hidden="true" />
              <span>Download PDF</span>
            </a>
          </div>
        </div>
      </div>

      {/* Embedded Resume Document Preview */}
      <div className="mx-auto max-w-[920px] px-4 py-12 sm:px-6 md:py-16">
        <div className="print-surface rounded-xl border border-[#27272A] bg-[#111113] p-6 sm:p-10 md:p-12">
          {/* Header */}
          <header className="border-b border-[#27272A] pb-8">
            <h1 className="text-3xl font-bold tracking-tight text-[#FAFAFA] sm:text-4xl">
              {profile.fullName}
            </h1>
            <p className="mt-2 font-mono text-sm text-[#38BDF8]">
              {profile.headline}
            </p>
            <div className="mt-4 flex flex-wrap gap-x-5 gap-y-2 font-mono text-xs text-[#A1A1AA]">
              <span>{profile.location}</span>
              <span>{profile.email}</span>
              <span>{profile.phone}</span>
              <a
                href={profile.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 underline decoration-[#3F3F46] underline-offset-4 hover:text-[#FAFAFA]"
              >
                github.com/{githubHandle}
                <ExternalLink className="h-3 w-3" strokeWidth={1.5} aria-hidden="true" />
              </a>
              <a
                href="https://wimalasooriya-farms.web.app"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 underline decoration-[#3F3F46] underline-offset-4 hover:text-[#FAFAFA]"
              >
                wimalasooriya-farms.web.app
                <ExternalLink className="h-3 w-3" strokeWidth={1.5} aria-hidden="true" />
              </a>
            </div>
          </header>

          {/* Engineering Summary */}
          <section className="mt-8 border-b border-[#27272A] pb-8">
            <h2 className="font-mono text-xs font-semibold tracking-wider text-[#38BDF8] uppercase">
              Profile Summary
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-[#A1A1AA]">
              {PROFILE.valueProposition}
            </p>
          </section>

          {/* Technical Skills */}
          <section className="mt-8 border-b border-[#27272A] pb-8">
            <h2 className="font-mono text-xs font-semibold tracking-wider text-[#38BDF8] uppercase">
              Technical Skills
            </h2>
            <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2">
              {SKILL_GROUPS.map((group) => (
                <div key={group.id}>
                  <h3 className="text-sm font-semibold text-[#FAFAFA]">
                    {group.category}
                  </h3>
                  <p className="mt-1 font-mono text-xs leading-relaxed text-[#A1A1AA]">
                    {group.items.join(' • ')}
                  </p>
                </div>
              ))}
            </div>
          </section>

          {/* Key Projects */}
          <section className="mt-8 border-b border-[#27272A] pb-8">
            <h2 className="font-mono text-xs font-semibold tracking-wider text-[#38BDF8] uppercase">
              Key Engineering Projects
            </h2>
            <div className="mt-4 space-y-5">
              {PROJECTS.map((project) => (
                <div key={project.slug}>
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <h3 className="text-base font-semibold text-[#FAFAFA]">
                      {project.title}
                    </h3>
                    <span className="font-mono text-xs text-[#8E8E98]">
                      {project.year} • {project.role}
                    </span>
                  </div>
                  <p className="mt-1.5 text-sm leading-relaxed text-[#A1A1AA]">
                    {project.summary}
                  </p>
                  <p className="mt-1.5 font-mono text-xs text-[#8E8E98]">
                    Stack: {project.stack.join(', ')}
                  </p>
                </div>
              ))}
            </div>
          </section>

          {/* Education & Milestones */}
          <section className="mt-8">
            <h2 className="font-mono text-xs font-semibold tracking-wider text-[#38BDF8] uppercase">
              Education, Certifications &amp; Experience
            </h2>
            <div className="mt-4 space-y-5">
              {MILESTONES.map((milestone) => (
                <div key={milestone.id}>
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <h3 className="text-base font-semibold text-[#FAFAFA]">
                      {milestone.title}
                    </h3>
                    <span className="font-mono text-xs text-[#38BDF8]">
                      {milestone.period}
                    </span>
                  </div>
                  <p className="font-mono text-xs text-[#8E8E98]">
                    {milestone.organization}
                  </p>
                  <p className="mt-1.5 text-sm leading-relaxed text-[#A1A1AA]">
                    {milestone.description}
                  </p>
                </div>
              ))}
            </div>
          </section>
        </div>
      </div>
    </motion.div>
  );
}
