import { motion } from 'framer-motion';
import {
  ArrowRight,
  Award,
  Clock,
  ExternalLink,
  FolderGit2,
  Sparkles,
} from 'lucide-react';
import { Link } from 'react-router-dom';
import Hero from '../components/Hero';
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
  ).slice(0, 2);

  return (
    <motion.div {...PAGE_TRANSITION}>
      <Hero />

      {/* Quick Impact Stats Bar (live counts from PortfolioDataContext) */}
      <section
        aria-label="Engineering Impact Summary"
        className="border-b border-[#E2E8F0] bg-white/70 py-8 dark:border-[#334155] dark:bg-[#1E293B]/40"
      >
        <div className="mx-auto grid max-w-[1160px] grid-cols-2 gap-4 px-4 sm:px-6 md:grid-cols-4 lg:px-8">
          <Link
            to="/projects"
            className="rounded-xl border border-[#E2E8F0] bg-white p-4 shadow-[0_2px_8px_rgba(15,23,42,0.03)] transition-colors hover:border-[#2563EB] dark:border-[#334155] dark:bg-[#1E293B] dark:hover:border-[#38BDF8]"
          >
            <div className="flex items-center justify-between">
              <span className="font-mono text-xs text-[#64748B] dark:text-[#94A3B8]">
                SYSTEMS BUILT
              </span>
              <FolderGit2 className="h-4 w-4 text-[#2563EB] dark:text-[#38BDF8]" aria-hidden="true" />
            </div>
            <p className="mt-2 font-mono text-2xl font-bold text-[#0F172A] dark:text-[#F8FAFC]">
              {projects.length}
            </p>
          </Link>

          <Link
            to="/gigs"
            className="rounded-xl border border-[#E2E8F0] bg-white p-4 shadow-[0_2px_8px_rgba(15,23,42,0.03)] transition-colors hover:border-[#059669] dark:border-[#334155] dark:bg-[#1E293B] dark:hover:border-[#34D399]"
          >
            <div className="flex items-center justify-between">
              <span className="font-mono text-xs text-[#64748B] dark:text-[#94A3B8]">
                ACTIVE GIGS
              </span>
              <Sparkles className="h-4 w-4 text-[#059669] dark:text-[#34D399]" aria-hidden="true" />
            </div>
            <p className="mt-2 font-mono text-2xl font-bold text-[#0F172A] dark:text-[#F8FAFC]">
              {activeGigs.length}
            </p>
          </Link>

          <Link
            to="/certificates"
            className="rounded-xl border border-[#E2E8F0] bg-white p-4 shadow-[0_2px_8px_rgba(15,23,42,0.03)] transition-colors hover:border-[#D97706] dark:border-[#334155] dark:bg-[#1E293B] dark:hover:border-[#FBBF24]"
          >
            <div className="flex items-center justify-between">
              <span className="font-mono text-xs text-[#64748B] dark:text-[#94A3B8]">
                CERTIFICATES
              </span>
              <Award className="h-4 w-4 text-[#D97706] dark:text-[#FBBF24]" aria-hidden="true" />
            </div>
            <p className="mt-2 font-mono text-2xl font-bold text-[#0F172A] dark:text-[#F8FAFC]">
              {certificates.length}
            </p>
          </Link>

          <Link
            to="/experience"
            className="rounded-xl border border-[#E2E8F0] bg-white p-4 shadow-[0_2px_8px_rgba(15,23,42,0.03)] transition-colors hover:border-[#4F46E5] dark:border-[#334155] dark:bg-[#1E293B] dark:hover:border-[#818CF8]"
          >
            <div className="flex items-center justify-between">
              <span className="font-mono text-xs text-[#64748B] dark:text-[#94A3B8]">
                ROLES &amp; POSITIONS
              </span>
              <Clock className="h-4 w-4 text-[#4F46E5] dark:text-[#818CF8]" aria-hidden="true" />
            </div>
            <p className="mt-2 font-mono text-2xl font-bold text-[#0F172A] dark:text-[#F8FAFC]">
              {experiences.length}
            </p>
          </Link>
        </div>
      </section>

      {/* Playable CI/CD Pipeline Simulator */}
      <section
        aria-label="CI/CD Pipeline Simulator"
        className="border-b border-[#E2E8F0] py-16 md:py-20 dark:border-[#334155]"
      >
        <div className="mx-auto max-w-[1160px] px-4 sm:px-6 lg:px-8">
          <PipelineSimulator />
        </div>
      </section>

      {/* Featured Projects Preview */}
      <section
        aria-labelledby="featured-projects-heading"
        className="border-b border-[#E2E8F0] py-16 md:py-24 dark:border-[#334155]"
      >
        <div className="mx-auto max-w-[1160px] px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <p className="font-mono text-xs font-semibold tracking-wider text-[#2563EB] uppercase dark:text-[#38BDF8]">
                Selected Architecture
              </p>
              <h2
                id="featured-projects-heading"
                className="mt-2 text-3xl font-bold tracking-tight text-[#0F172A] sm:text-4xl dark:text-[#F8FAFC]"
              >
                Featured Projects
              </h2>
            </div>

            <Link
              to="/projects"
              className="inline-flex min-h-[44px] items-center gap-2 font-mono text-sm font-semibold text-[#2563EB] transition-colors hover:text-[#1D4ED8] dark:text-[#38BDF8] dark:hover:text-[#7DD3FC]"
            >
              <span>View All Projects</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-3">
            {featuredProjects.map((project, index) => (
              <motion.article
                key={project.id || project.slug}
                {...createRevealProps(index)}
                whileHover={{ y: -4, transition: { duration: 0.2, ease: EASE_OUT } }}
                className="group flex flex-col justify-between overflow-hidden rounded-2xl border border-[#E2E8F0] bg-white shadow-[0_2px_10px_rgba(15,23,42,0.04)] transition-all hover:border-[#CBD5E1] hover:shadow-[0_12px_30px_rgba(15,23,42,0.08)] dark:border-[#334155] dark:bg-[#1E293B] dark:shadow-none dark:hover:border-[#475569]"
              >
                <div>
                  <ProjectVisualPreview project={project} />
                  <div className="p-6">
                    <span className="rounded-md border border-[#E2E8F0] bg-[#F8FAFC] px-2.5 py-0.5 font-mono text-[11px] font-semibold text-[#2563EB] dark:border-[#334155] dark:bg-[#0F172A] dark:text-[#38BDF8]">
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
                  </div>
                </div>

                <div className="border-t border-[#E2E8F0] px-6 py-3 dark:border-[#334155]">
                  <Link
                    to={`/projects/${project.slug}`}
                    className="inline-flex min-h-[44px] items-center gap-1.5 text-sm font-semibold text-[#2563EB] hover:text-[#1D4ED8] dark:text-[#38BDF8]"
                  >
                    <span>Explore Case Study</span>
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </Link>
                </div>
              </motion.article>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Fiverr Gigs Preview */}
      <section
        aria-labelledby="featured-gigs-heading"
        className="py-16 md:py-24"
      >
        <div className="mx-auto max-w-[1160px] px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <p className="font-mono text-xs font-semibold tracking-wider text-[#059669] uppercase dark:text-[#34D399]">
                Freelance Services
              </p>
              <h2
                id="featured-gigs-heading"
                className="mt-2 text-3xl font-bold tracking-tight text-[#0F172A] sm:text-4xl dark:text-[#F8FAFC]"
              >
                Fiverr Gigs &amp; Client Works
              </h2>
            </div>

            <Link
              to="/gigs"
              className="inline-flex min-h-[44px] items-center gap-2 font-mono text-sm font-semibold text-[#2563EB] transition-colors hover:text-[#1D4ED8] dark:text-[#38BDF8] dark:hover:text-[#7DD3FC]"
            >
              <span>Explore All Gigs</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2">
            {featuredGigs.map((gig, index) => (
              <motion.article
                key={gig.id || gig.title}
                {...createRevealProps(index)}
                whileHover={{ y: -3, transition: { duration: 0.2, ease: EASE_OUT } }}
                className="flex flex-col justify-between rounded-2xl border border-[#E2E8F0] bg-white p-6 shadow-[0_2px_10px_rgba(15,23,42,0.04)] transition-all hover:border-[#CBD5E1] hover:shadow-[0_12px_30px_rgba(15,23,42,0.08)] md:p-7 dark:border-[#334155] dark:bg-[#1E293B] dark:shadow-none dark:hover:border-[#475569]"
              >
                <div>
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="inline-flex items-center gap-1.5 rounded-full border border-[#059669]/30 bg-[#059669]/10 px-2.5 py-0.5 font-mono text-[11px] font-semibold text-[#059669] dark:border-[#34D399]/30 dark:text-[#34D399]">
                      <span className="h-1.5 w-1.5 rounded-full bg-[#059669] dark:bg-[#34D399]" />
                      Active on {gig.platform || 'Fiverr'}
                    </span>

                    <div className="flex items-center gap-2 font-mono text-xs">
                      <span className="rounded-md border border-[#E2E8F0] bg-[#F8FAFC] px-2.5 py-1 font-semibold text-[#0F172A] dark:border-[#334155] dark:bg-[#0F172A] dark:text-[#F8FAFC]">
                        From {gig.startingPrice}
                      </span>
                      <span className="text-[#64748B] dark:text-[#94A3B8]">
                        {gig.deliveryTime}
                      </span>
                    </div>
                  </div>

                  <h3 className="mt-4 text-lg font-bold tracking-tight text-[#0F172A] dark:text-[#F8FAFC]">
                    {gig.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#475569] dark:text-[#CBD5E1]">
                    {gig.description}
                  </p>
                </div>

                <div className="mt-6 flex flex-wrap items-center gap-3 border-t border-[#E2E8F0] pt-5 dark:border-[#334155]">
                  <a
                    href={gig.fiverrUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[44px] items-center gap-2 rounded-lg bg-[#2563EB] px-4 text-sm font-semibold text-white transition-colors hover:bg-[#1D4ED8] dark:bg-[#38BDF8] dark:text-[#0F172A]"
                  >
                    <span>Order on Fiverr</span>
                    <ExternalLink className="h-4 w-4" aria-hidden="true" />
                  </a>
                  <Link
                    to={`/contact?type=${encodeURIComponent('Freelance Project')}&gig=${encodeURIComponent(gig.title)}`}
                    className="inline-flex min-h-[44px] items-center gap-1.5 rounded-lg border border-[#E2E8F0] bg-[#F8FAFC] px-4 text-sm font-semibold text-[#0F172A] transition-colors hover:border-[#CBD5E1] dark:border-[#334155] dark:bg-[#0F172A] dark:text-[#F8FAFC]"
                  >
                    <span>Request Custom Quote</span>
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
