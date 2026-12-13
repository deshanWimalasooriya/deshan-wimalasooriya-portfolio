import { motion } from 'framer-motion';
import { ArrowLeft, Download, ExternalLink, Printer } from 'lucide-react';
import { Link } from 'react-router-dom';
import PageSEO from '../components/PageSEO';
import ProfileAvatar from '../components/ProfileAvatar';
import { usePortfolioData } from '../context/PortfolioDataContext';
import { PROFILE, extractGithubHandle } from '../data/profile';
import { SKILL_GROUPS } from '../data/skills';
import { PAGE_TRANSITION } from '../lib/motion';

export default function CvPage() {
  const { profile, projects, experiences, certificates } = usePortfolioData();
  const githubHandle = extractGithubHandle(profile.githubUrl);

  const handlePrint = () => {
    window.print();
  };

  return (
    <motion.div {...PAGE_TRANSITION}>
      <PageSEO
        title="Resume / CV | Deshan Wimalasooriya"
        description="Curriculum Vitae of Deshan Wimalasooriya — Computer Engineering undergraduate, DevOps engineer, and Flutter & full-stack developer."
        path="/cv"
      />
      {/* Sticky Top Action Bar */}
      <div className="no-print sticky top-16 z-30 border-b border-[#E2E8F0] bg-[#F8FAFC]/90 backdrop-blur-md dark:border-[#334155] dark:bg-[#0B1120]/90">
        <div className="mx-auto flex h-14 max-w-[1200px] items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
          <Link
            to="/"
            className="inline-flex min-h-[44px] items-center gap-2 font-mono text-xs font-semibold text-[#475569] transition-colors hover:text-[#2563EB] dark:text-[#CBD5E1] dark:hover:text-[#38BDF8]"
          >
            <ArrowLeft className="h-4 w-4" strokeWidth={1.75} aria-hidden="true" />
            <span>Back to Home</span>
          </Link>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={handlePrint}
              className="inline-flex min-h-[44px] items-center gap-2 rounded-lg border border-[#E2E8F0] bg-white px-4 text-xs font-semibold text-[#0F172A] shadow-[0_1px_3px_rgba(15,23,42,0.04)] transition-colors hover:border-[#CBD5E1] dark:border-[#334155] dark:bg-[#1E293B] dark:text-[#F8FAFC] dark:hover:border-[#475569]"
            >
              <Printer className="h-4 w-4" strokeWidth={1.75} aria-hidden="true" />
              <span className="hidden sm:inline">Print View</span>
            </button>

            <a
              href={PROFILE.cvPath}
              download={PROFILE.cvFileName}
              className="inline-flex min-h-[44px] items-center gap-2 rounded-lg bg-[#2563EB] px-4 text-xs font-semibold text-white shadow-[0_2px_8px_rgba(37,99,235,0.22)] transition-colors hover:bg-[#1D4ED8] dark:bg-[#38BDF8] dark:text-[#0B1120] dark:shadow-none dark:hover:bg-[#7DD3FC]"
            >
              <Download className="h-4 w-4" strokeWidth={1.75} aria-hidden="true" />
              <span>Download PDF</span>
            </a>
          </div>
        </div>
      </div>

      {/* Embedded Resume Document Preview */}
      <div className="mx-auto max-w-[920px] px-4 py-12 sm:px-6 md:py-16">
        <div className="print-surface rounded-2xl border border-[#E2E8F0] bg-white p-6 shadow-[0_8px_30px_rgba(15,23,42,0.06)] sm:p-10 md:p-12 dark:border-[#334155] dark:bg-[#1E293B] dark:shadow-none">
          {/* Header */}
          <header className="border-b border-[#E2E8F0] pb-8 dark:border-[#334155]">
            <div className="flex flex-wrap items-center gap-5">
              {profile.avatarUrl && (
                <ProfileAvatar
                  profile={profile}
                  className="no-print h-16 w-16 rounded-2xl"
                  initialsClassName="text-base"
                />
              )}
              <div>
                <h1 className="text-3xl font-extrabold tracking-tight text-[#0F172A] sm:text-4xl dark:text-[#F8FAFC]">
                  {profile.fullName}
                </h1>
                <p className="mt-2 font-mono text-sm font-medium text-[#2563EB] dark:text-[#38BDF8]">
                  {profile.headline}
                </p>
              </div>
            </div>
            <div className="mt-4 flex flex-wrap gap-x-5 gap-y-2 font-mono text-xs text-[#475569] dark:text-[#CBD5E1]">
              <span>{profile.location}</span>
              <span>{profile.email}</span>
              <span>{profile.phone}</span>
              <a
                href={profile.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 underline decoration-[#CBD5E1] underline-offset-4 hover:text-[#2563EB] dark:decoration-[#475569] dark:hover:text-[#38BDF8]"
              >
                github.com/{githubHandle}
                <ExternalLink className="h-3 w-3" strokeWidth={1.75} aria-hidden="true" />
              </a>
              <a
                href="https://wimalasooriya-farms.web.app"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 underline decoration-[#CBD5E1] underline-offset-4 hover:text-[#2563EB] dark:decoration-[#475569] dark:hover:text-[#38BDF8]"
              >
                wimalasooriya-farms.web.app
                <ExternalLink className="h-3 w-3" strokeWidth={1.75} aria-hidden="true" />
              </a>
            </div>
          </header>

          {/* Engineering Summary */}
          <section className="mt-8 border-b border-[#E2E8F0] pb-8 dark:border-[#334155]">
            <h2 className="font-mono text-xs font-semibold tracking-wider text-[#2563EB] uppercase dark:text-[#38BDF8]">
              Profile Summary
            </h2>
            <p className="mt-3 text-sm leading-[1.65] text-[#475569] dark:text-[#CBD5E1]">
              {profile.bio}
            </p>
          </section>

          {/* Technical Skills */}
          <section className="mt-8 border-b border-[#E2E8F0] pb-8 dark:border-[#334155]">
            <h2 className="font-mono text-xs font-semibold tracking-wider text-[#2563EB] uppercase dark:text-[#38BDF8]">
              Technical Skills
            </h2>
            <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2">
              {SKILL_GROUPS.map((group) => (
                <div key={group.id}>
                  <h3 className="text-sm font-bold text-[#0F172A] dark:text-[#F8FAFC]">
                    {group.category}
                  </h3>
                  <p className="mt-1 font-mono text-xs leading-relaxed text-[#475569] dark:text-[#CBD5E1]">
                    {group.items.join(' • ')}
                  </p>
                </div>
              ))}
            </div>
          </section>

          {/* Key Projects */}
          <section className="mt-8 border-b border-[#E2E8F0] pb-8 dark:border-[#334155]">
            <h2 className="font-mono text-xs font-semibold tracking-wider text-[#2563EB] uppercase dark:text-[#38BDF8]">
              Key Engineering Projects
            </h2>
            <div className="mt-4 space-y-5">
              {projects.map((project) => (
                <div key={project.id || project.slug}>
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <h3 className="text-base font-bold text-[#0F172A] dark:text-[#F8FAFC]">
                      {project.title}
                    </h3>
                    <span className="font-mono text-xs text-[#64748B] dark:text-[#94A3B8]">
                      {project.year || project.category}
                    </span>
                  </div>
                  <p className="mt-1.5 text-sm leading-[1.65] text-[#475569] dark:text-[#CBD5E1]">
                    {project.summary}
                  </p>
                  <p className="mt-1.5 font-mono text-xs text-[#64748B] dark:text-[#94A3B8]">
                    Stack: {(project.techStack || []).join(', ')}
                  </p>
                </div>
              ))}
            </div>
          </section>

          {/* Experience & Certificates */}
          <section className="mt-8 border-b border-[#E2E8F0] pb-8 dark:border-[#334155]">
            <h2 className="font-mono text-xs font-semibold tracking-wider text-[#2563EB] uppercase dark:text-[#38BDF8]">
              Experience, Leadership &amp; Education
            </h2>
            <div className="mt-4 space-y-5">
              {experiences.map((exp) => (
                <div key={exp.id || exp.role}>
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <h3 className="text-base font-bold text-[#0F172A] dark:text-[#F8FAFC]">
                      {exp.role}
                    </h3>
                    <span className="font-mono text-xs font-semibold text-[#2563EB] dark:text-[#38BDF8]">
                      {exp.period}
                    </span>
                  </div>
                  <p className="font-mono text-xs text-[#64748B] dark:text-[#94A3B8]">
                    {exp.organization}
                  </p>
                  <p className="mt-1.5 text-sm leading-[1.65] text-[#475569] dark:text-[#CBD5E1]">
                    {exp.description}
                  </p>
                </div>
              ))}
            </div>
          </section>

          <section className="mt-8">
            <h2 className="font-mono text-xs font-semibold tracking-wider text-[#2563EB] uppercase dark:text-[#38BDF8]">
              Certifications
            </h2>
            <div className="mt-4 space-y-3">
              {certificates.map((cert) => (
                <div
                  key={cert.id || cert.title}
                  className="flex flex-wrap items-baseline justify-between gap-2"
                >
                  <p className="text-sm font-semibold text-[#0F172A] dark:text-[#F8FAFC]">
                    {cert.title}{' '}
                    <span className="font-normal text-[#475569] dark:text-[#CBD5E1]">
                      — {cert.issuer}
                    </span>
                  </p>
                  <span className="font-mono text-xs text-[#64748B] dark:text-[#94A3B8]">
                    {cert.issueDate}
                  </span>
                </div>
              ))}
            </div>
          </section>
        </div>
      </div>
    </motion.div>
  );
}
