import { motion } from 'framer-motion';
import {
  ArrowRight,
  Award,
  Clock,
  ExternalLink,
  FolderGit2,
  Github,
  Sparkles,
  Star,
} from 'lucide-react';
import { Link } from 'react-router-dom';
import GigVisualHeader from '../components/GigVisualHeader';
import Hero from '../components/Hero';
import PageSEO from '../components/PageSEO';
import PipelineSimulator from '../components/PipelineSimulator';
import { ProjectVisualPreview } from '../components/ProjectVisualPreview';
import { usePortfolioData } from '../context/PortfolioDataContext';
import { createRevealProps, EASE_OUT, PAGE_TRANSITION } from '../lib/motion';

export default function HomePage() {
  const { projects, gigs, certificates, experiences } = usePortfolioData();

  const activeGigs = gigs.filter((g) => g.active !== false);
  const featuredProjects = (
    projects.filter((p) => p.featured).length > 0
      ? projects.filter((p) => p.featured)
      : projects
  ).slice(0, 3);
  const featuredGigs = (
    activeGigs.filter((g) => g.featured).length > 0
      ? activeGigs.filter((g) => g.featured)
      : activeGigs
  ).slice(0, 3);

  return (
    <motion.div {...PAGE_TRANSITION}>
      <PageSEO
        title="Deshan Wimalasooriya | DevOps, Full-Stack & Flutter Portfolio"
        description="Official portfolio of Deshan Wimalasooriya — Computer Engineering undergraduate in Sri Lanka specializing in DevOps, CI/CD pipelines, full-stack React web systems, and Flutter mobile apps."
        path="/"
      />
      <Hero />

      {/* Unified 4-Column Quick Impact Stats Strip */}
      <section
        aria-label="Engineering Impact Summary"
        className="border-b border-[#E2E8F0] py-8 dark:border-[#334155]"
      >
        <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 divide-y divide-[#E2E8F0] overflow-hidden rounded-2xl border border-[#E2E8F0] bg-white shadow-[0_2px_10px_rgba(15,23,42,0.04)] sm:grid-cols-4 sm:divide-x sm:divide-y-0 dark:divide-[#334155] dark:border-[#334155] dark:bg-[#1E293B]">
            <Link
              to="/projects"
              className="group p-5 transition-colors hover:bg-[#F8FAFC] dark:hover:bg-[#0B1120]/50"
            >
              <div className="flex items-center justify-between">
                <span className="font-mono text-[11px] font-semibold tracking-wider text-[#64748B] uppercase dark:text-[#94A3B8]">
                  Systems Built
                </span>
                <FolderGit2 className="h-4 w-4 text-[#2563EB] dark:text-[#38BDF8]" aria-hidden="true" />
              </div>
              <p className="mt-2 font-mono text-2xl font-bold text-[#0F172A] transition-colors group-hover:text-[#2563EB] dark:text-[#F8FAFC] dark:group-hover:text-[#38BDF8]">
                {projects.length}
              </p>
            </Link>

            <Link
              to="/gigs"
              className="group p-5 transition-colors hover:bg-[#F8FAFC] dark:hover:bg-[#0B1120]/50"
            >
              <div className="flex items-center justify-between">
                <span className="font-mono text-[11px] font-semibold tracking-wider text-[#64748B] uppercase dark:text-[#94A3B8]">
                  Active Gigs
                </span>
                <Sparkles className="h-4 w-4 text-[#059669] dark:text-[#34D399]" aria-hidden="true" />
              </div>
              <p className="mt-2 font-mono text-2xl font-bold text-[#0F172A] transition-colors group-hover:text-[#059669] dark:text-[#F8FAFC] dark:group-hover:text-[#34D399]">
                {activeGigs.length}
              </p>
            </Link>

            <Link
              to="/certificates"
              className="group p-5 transition-colors hover:bg-[#F8FAFC] dark:hover:bg-[#0B1120]/50"
            >
              <div className="flex items-center justify-between">
                <span className="font-mono text-[11px] font-semibold tracking-wider text-[#64748B] uppercase dark:text-[#94A3B8]">
                  Certificates
                </span>
                <Award className="h-4 w-4 text-[#D97706] dark:text-[#FBBF24]" aria-hidden="true" />
              </div>
              <p className="mt-2 font-mono text-2xl font-bold text-[#0F172A] transition-colors group-hover:text-[#D97706] dark:text-[#F8FAFC] dark:group-hover:text-[#FBBF24]">
                {certificates.length}
              </p>
            </Link>

            <Link
              to="/experience"
              className="group p-5 transition-colors hover:bg-[#F8FAFC] dark:hover:bg-[#0B1120]/50"
            >
              <div className="flex items-center justify-between">
                <span className="font-mono text-[11px] font-semibold tracking-wider text-[#64748B] uppercase dark:text-[#94A3B8]">
                  Roles &amp; Positions
                </span>
                <Clock className="h-4 w-4 text-[#4F46E5] dark:text-[#818CF8]" aria-hidden="true" />
              </div>
              <p className="mt-2 font-mono text-2xl font-bold text-[#0F172A] transition-colors group-hover:text-[#4F46E5] dark:text-[#F8FAFC] dark:group-hover:text-[#818CF8]">
                {experiences.length}
              </p>
            </Link>
          </div>
        </div>
      </section>

      {/* Playable CI/CD Pipeline Simulator */}
      <section
        aria-label="CI/CD Pipeline Simulator"
        className="border-b border-[#E2E8F0] py-14 md:py-18 dark:border-[#334155]"
      >
        <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8">
          <PipelineSimulator />
        </div>
      </section>

      {/* Featured Projects Preview */}
      <section
        aria-labelledby="featured-projects-heading"
        className="border-b border-[#E2E8F0] py-16 md:py-22 dark:border-[#334155]"
      >
        <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <p className="font-mono text-xs font-semibold tracking-wider text-[#2563EB] uppercase dark:text-[#38BDF8]">
                Selected Architecture
              </p>
              <h2
                id="featured-projects-heading"
                className="mt-2 text-3xl font-extrabold tracking-tight text-[#0F172A] sm:text-4xl dark:text-[#F8FAFC]"
              >
                Featured Projects
              </h2>
            </div>

            <Link
              to="/projects"
              className="inline-flex min-h-[44px] items-center gap-2 rounded-xl border border-[#E2E8F0] bg-white px-4 font-mono text-xs font-semibold text-[#0F172A] shadow-[0_2px_8px_rgba(15,23,42,0.04)] transition-colors hover:border-[#2563EB] hover:text-[#2563EB] dark:border-[#334155] dark:bg-[#1E293B] dark:text-[#F8FAFC] dark:hover:border-[#38BDF8] dark:hover:text-[#38BDF8]"
            >
              <span>View All Projects</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {featuredProjects.map((project, index) => {
              const stack = project.techStack || project.tags || [];
              const visibleStack = stack.slice(0, 3);
              const extraStack = stack.length - visibleStack.length;

              return (
                <motion.article
                  key={project.id || project.slug}
                  {...createRevealProps(index)}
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
                      <span className="rounded-md border border-[#E2E8F0] bg-[#F8FAFC] px-2.5 py-0.5 font-mono text-[11px] font-semibold text-[#2563EB] dark:border-[#334155] dark:bg-[#0B1120] dark:text-[#38BDF8]">
                        {project.category}
                      </span>

                      <h3 className="mt-3 text-lg font-bold tracking-tight text-[#0F172A] dark:text-[#F8FAFC]">
                        <Link
                          to={`/projects/${project.slug}`}
                          className="transition-colors hover:text-[#2563EB] dark:hover:text-[#38BDF8]"
                        >
                          {project.title}
                        </Link>
                      </h3>

                      <p className="mt-2 line-clamp-3 text-sm leading-relaxed text-[#475569] dark:text-[#CBD5E1]">
                        {project.summary}
                      </p>

                      {visibleStack.length > 0 && (
                        <ul className="mt-4 flex flex-wrap gap-1.5">
                          {visibleStack.map((tech) => (
                            <li
                              key={tech}
                              className="rounded-md border border-[#E2E8F0] bg-[#F8FAFC] px-2 py-0.5 font-mono text-[11px] text-[#475569] dark:border-[#334155] dark:bg-[#0B1120] dark:text-[#CBD5E1]"
                            >
                              {tech}
                            </li>
                          ))}
                          {extraStack > 0 && (
                            <li className="rounded-md border border-[#E2E8F0] bg-[#F8FAFC] px-2 py-0.5 font-mono text-[11px] text-[#64748B] dark:border-[#334155] dark:bg-[#0B1120] dark:text-[#94A3B8]">
                              +{extraStack}
                            </li>
                          )}
                        </ul>
                      )}
                    </div>
                  </div>

                  <div className="flex items-center justify-between gap-2 border-t border-[#E2E8F0] px-6 py-3 dark:border-[#334155]">
                    <Link
                      to={`/projects/${project.slug}`}
                      className="inline-flex min-h-[44px] items-center gap-1.5 text-sm font-semibold text-[#2563EB] hover:text-[#1D4ED8] dark:text-[#38BDF8] dark:hover:text-[#7DD3FC]"
                    >
                      <span>Explore Case Study</span>
                      <ArrowRight className="h-4 w-4" aria-hidden="true" />
                    </Link>

                    <div className="flex items-center gap-1">
                      {project.githubUrl && (
                        <a
                          href={project.githubUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          aria-label={`${project.title} GitHub repository`}
                          className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-transparent text-[#64748B] transition-colors hover:border-[#E2E8F0] hover:bg-[#F8FAFC] hover:text-[#0F172A] dark:text-[#94A3B8] dark:hover:border-[#334155] dark:hover:bg-[#0B1120] dark:hover:text-[#F8FAFC]"
                        >
                          <Github className="h-4 w-4" aria-hidden="true" />
                        </a>
                      )}
                      {project.liveUrl && (
                        <a
                          href={project.liveUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          aria-label={`${project.title} live deployment`}
                          className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-transparent text-[#64748B] transition-colors hover:border-[#E2E8F0] hover:bg-[#F8FAFC] hover:text-[#059669] dark:text-[#94A3B8] dark:hover:border-[#334155] dark:hover:bg-[#0B1120] dark:hover:text-[#34D399]"
                        >
                          <ExternalLink className="h-4 w-4" aria-hidden="true" />
                        </a>
                      )}
                    </div>
                  </div>
                </motion.article>
              );
            })}
          </div>
        </div>
      </section>

      {/* Featured Fiverr Gigs Preview */}
      <section
        aria-labelledby="featured-gigs-heading"
        className="py-16 md:py-22"
      >
        <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <p className="font-mono text-xs font-semibold tracking-wider text-[#059669] uppercase dark:text-[#34D399]">
                Freelance Services
              </p>
              <h2
                id="featured-gigs-heading"
                className="mt-2 text-3xl font-extrabold tracking-tight text-[#0F172A] sm:text-4xl dark:text-[#F8FAFC]"
              >
                Fiverr Gigs &amp; Client Works
              </h2>
            </div>

            <Link
              to="/gigs"
              className="inline-flex min-h-[44px] items-center gap-2 rounded-xl border border-[#E2E8F0] bg-white px-4 font-mono text-xs font-semibold text-[#0F172A] shadow-[0_2px_8px_rgba(15,23,42,0.04)] transition-colors hover:border-[#059669] hover:text-[#059669] dark:border-[#334155] dark:bg-[#1E293B] dark:text-[#F8FAFC] dark:hover:border-[#34D399] dark:hover:text-[#34D399]"
            >
              <span>Explore All Gigs</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {featuredGigs.map((gig, index) => (
              <motion.article
                key={gig.id || gig.title}
                {...createRevealProps(index)}
                whileHover={{ y: -3, transition: { duration: 0.2, ease: EASE_OUT } }}
                className="group flex flex-col justify-between overflow-hidden rounded-2xl border border-[#E2E8F0] bg-white shadow-[0_2px_10px_rgba(15,23,42,0.04)] transition-all hover:border-[#CBD5E1] hover:shadow-[0_12px_30px_rgba(15,23,42,0.08)] dark:border-[#334155] dark:bg-[#1E293B] dark:shadow-none dark:hover:border-[#475569]"
              >
                <div>
                  <GigVisualHeader gig={gig} />

                  <div className="p-6">
                    <div className="flex flex-wrap items-center gap-2 font-mono text-xs">
                      <span className="rounded-md border border-[#059669]/25 bg-[#059669]/10 px-2.5 py-0.5 font-semibold text-[#059669] dark:border-[#34D399]/30 dark:text-[#34D399]">
                        From {gig.startingPrice}
                      </span>
                      <span className="text-[#64748B] dark:text-[#94A3B8]">
                        {gig.deliveryTime}
                      </span>
                    </div>

                    <h3 className="mt-3.5 text-lg font-bold tracking-tight text-[#0F172A] dark:text-[#F8FAFC]">
                      {gig.title}
                    </h3>
                    <p className="mt-2 line-clamp-3 text-sm leading-relaxed text-[#475569] dark:text-[#CBD5E1]">
                      {gig.description}
                    </p>
                  </div>
                </div>

                <div className="flex flex-wrap items-center gap-2.5 border-t border-[#E2E8F0] px-6 py-4 dark:border-[#334155]">
                  <a
                    href={gig.fiverrUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[44px] items-center gap-2 rounded-xl bg-[#2563EB] px-4 text-sm font-semibold text-white transition-colors hover:bg-[#1D4ED8] dark:bg-[#38BDF8] dark:text-[#0B1120] dark:hover:bg-[#7DD3FC]"
                  >
                    <span>Order on Fiverr</span>
                    <ExternalLink className="h-4 w-4" aria-hidden="true" />
                  </a>
                  <Link
                    to={`/contact?type=${encodeURIComponent('Freelance Project')}&gig=${encodeURIComponent(gig.title)}`}
                    className="inline-flex min-h-[44px] items-center gap-1.5 rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] px-3.5 text-sm font-semibold text-[#0F172A] transition-colors hover:border-[#CBD5E1] dark:border-[#334155] dark:bg-[#0B1120] dark:text-[#F8FAFC]"
                  >
                    <span>Request Quote</span>
                  </Link>
                </div>
              </motion.article>
            ))}
          </div>
        </div>
      </section>
    </motion.div>
  );
}
