import { useEffect, useMemo, useState } from 'react';
import { motion } from 'framer-motion';
import {
  ArrowDown,
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  Cpu,
  ExternalLink,
  Github,
  Layers,
} from 'lucide-react';
import { Link, useParams } from 'react-router-dom';
import { usePortfolioData } from '../context/PortfolioDataContext';
import { EASE_OUT, PAGE_TRANSITION } from '../lib/motion';
import NotFoundPage from './NotFoundPage';

export default function ProjectCaseStudyPage() {
  const { slug } = useParams();
  const { projects } = usePortfolioData();

  const currentIndex = projects.findIndex((p) => p.slug === slug);
  const project = currentIndex >= 0 ? projects[currentIndex] : null;
  const nextProject =
    projects.length > 0
      ? projects[(Math.max(currentIndex, 0) + 1) % projects.length]
      : null;

  const groupedTiers = useMemo(() => {
    if (!project) return [];
    const nodes = project.architectureNodes || [];
    if (nodes.length === 0) {
      return [
        {
          layer: 'System Stack',
          nodes: (project.techStack || []).slice(0, 3).map((tech) => ({
            name: tech,
            detail: `Core technology powering ${project.title}.`,
          })),
        },
      ];
    }

    const tierMap = new Map();
    nodes.forEach((node) => {
      const layer = node.layer || 'System Layer';
      if (!tierMap.has(layer)) tierMap.set(layer, []);
      tierMap.get(layer).push({
        name: node.tech || node.name,
        detail: node.detail,
      });
    });

    return Array.from(tierMap.entries()).map(([layer, tierNodes]) => ({
      layer,
      nodes: tierNodes,
    }));
  }, [project]);

  const [selectedNodeKey, setSelectedNodeKey] = useState('');
  const [heroImgFailed, setHeroImgFailed] = useState(false);

  useEffect(() => {
    setHeroImgFailed(false);
    if (groupedTiers[0]?.nodes?.[0]) {
      setSelectedNodeKey(`${groupedTiers[0].layer}::${groupedTiers[0].nodes[0].name}`);
    } else {
      setSelectedNodeKey('');
    }
  }, [groupedTiers]);

  if (!project) {
    return <NotFoundPage />;
  }

  const allNodes = groupedTiers.flatMap((tier, tierIdx) =>
    tier.nodes.map((node) => ({
      key: `${tier.layer}::${node.name}`,
      layer: tier.layer,
      layerNumber: String(tierIdx + 1).padStart(2, '0'),
      name: node.name,
      detail: node.detail,
    }))
  );

  const activeNode =
    allNodes.find((item) => item.key === selectedNodeKey) || allNodes[0];

  const outcomes = Array.isArray(project.outcomes) ? project.outcomes : [];

  return (
    <motion.div {...PAGE_TRANSITION}>
      {/* Sticky Top Breadcrumb */}
      <div className="sticky top-16 z-30 border-b border-[#E2E8F0] bg-[#F8FAFC]/90 backdrop-blur-md dark:border-[#334155] dark:bg-[#0F172A]/90">
        <div className="mx-auto flex h-12 max-w-[1160px] items-center justify-between px-4 sm:px-6 lg:px-8">
          <Link
            to="/projects"
            className="inline-flex min-h-[44px] items-center gap-2 font-mono text-xs font-semibold text-[#475569] transition-colors hover:text-[#2563EB] dark:text-[#CBD5E1] dark:hover:text-[#38BDF8]"
          >
            <ArrowLeft className="h-4 w-4" strokeWidth={1.75} aria-hidden="true" />
            <span>Back to Projects</span>
          </Link>

          <span className="hidden font-mono text-xs text-[#64748B] sm:inline dark:text-[#94A3B8]">
            /projects/{project.slug}
          </span>
        </div>
      </div>

      <article className="mx-auto max-w-[1160px] px-4 py-14 sm:px-6 md:py-20 lg:px-8">
        {/* Project Header */}
        <header className="border-b border-[#E2E8F0] pb-12 dark:border-[#334155]">
          <div className="flex flex-wrap items-center gap-3">
            <span className="rounded-md border border-[#2563EB]/25 bg-[#2563EB]/10 px-2.5 py-1 font-mono text-xs font-semibold text-[#2563EB] dark:border-[#38BDF8]/30 dark:bg-[#38BDF8]/10 dark:text-[#38BDF8]">
              {project.category || project.badge}
            </span>
            {project.year && (
              <span className="font-mono text-xs text-[#64748B] dark:text-[#94A3B8]">
                {project.year}
              </span>
            )}
            {project.role && (
              <>
                <span aria-hidden="true" className="text-[#CBD5E1] dark:text-[#334155]">
                  •
                </span>
                <span className="font-mono text-xs text-[#475569] dark:text-[#CBD5E1]">
                  {project.role}
                </span>
              </>
            )}
          </div>

          <h1 className="mt-5 text-3xl font-extrabold tracking-tight text-[#0F172A] sm:text-5xl dark:text-[#F8FAFC]">
            {project.title}
          </h1>

          <p className="mt-5 max-w-3xl text-base leading-[1.65] text-[#475569] sm:text-lg dark:text-[#CBD5E1]">
            {project.summary}
          </p>

          {(project.imageUrl || project.image || project.coverImage) && !heroImgFailed && (
            <div className="mt-8 overflow-hidden rounded-2xl border border-[#E2E8F0] bg-white shadow-[0_8px_30px_rgba(15,23,42,0.06)] dark:border-[#334155] dark:bg-[#1E293B]">
              <img
                src={(project.imageUrl || project.image || project.coverImage).trim()}
                alt={`${project.title} cover`}
                onError={() => setHeroImgFailed(true)}
                className="max-h-[420px] w-full object-cover"
              />
            </div>
          )}

          <div className="mt-6 flex flex-wrap gap-2">
            {(project.techStack || []).map((tech) => (
              <span
                key={tech}
                className="rounded-md border border-[#E2E8F0] bg-white px-3 py-1 font-mono text-xs font-medium text-[#0F172A] shadow-[0_1px_2px_rgba(15,23,42,0.03)] dark:border-[#334155] dark:bg-[#1E293B] dark:text-[#F8FAFC]"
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
                  className="inline-flex min-h-[44px] items-center gap-2 rounded-lg bg-[#2563EB] px-5 text-sm font-semibold text-white shadow-[0_4px_14px_rgba(37,99,235,0.24)] transition-colors hover:bg-[#1D4ED8] dark:bg-[#38BDF8] dark:text-[#0F172A] dark:shadow-none dark:hover:bg-[#7DD3FC]"
                >
                  <span>Visit Live Deployment</span>
                  <ExternalLink className="h-4 w-4" strokeWidth={1.75} aria-hidden="true" />
                </a>
              )}

              {project.githubUrl && (
                <a
                  href={project.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[44px] items-center gap-2 rounded-lg border border-[#E2E8F0] bg-white px-5 text-sm font-semibold text-[#0F172A] shadow-[0_2px_8px_rgba(15,23,42,0.04)] transition-colors hover:border-[#CBD5E1] dark:border-[#334155] dark:bg-[#1E293B] dark:text-[#F8FAFC] dark:hover:border-[#475569]"
                >
                  <Github className="h-4 w-4" strokeWidth={1.75} aria-hidden="true" />
                  <span>View Source on GitHub</span>
                </a>
              )}
            </div>
          )}
        </header>

        {/* Case Study Sections */}
        <div className="mt-14 space-y-16">
          {/* 01. Challenge & Solution */}
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
            <section aria-labelledby="challenge-heading">
              <h2
                id="challenge-heading"
                className="font-mono text-xs font-semibold tracking-wider text-[#2563EB] uppercase dark:text-[#38BDF8]"
              >
                01. The Challenge
              </h2>
              <div className="mt-4 h-full rounded-2xl border border-[#E2E8F0] bg-white p-6 shadow-[0_2px_10px_rgba(15,23,42,0.04)] md:p-8 dark:border-[#334155] dark:bg-[#1E293B]">
                <p className="text-base leading-[1.65] text-[#475569] dark:text-[#CBD5E1]">
                  {project.challenge || project.summary}
                </p>
              </div>
            </section>

            <section aria-labelledby="solution-heading">
              <h2
                id="solution-heading"
                className="font-mono text-xs font-semibold tracking-wider text-[#059669] uppercase dark:text-[#34D399]"
              >
                02. Engineering Solution
              </h2>
              <div className="mt-4 h-full rounded-2xl border border-[#E2E8F0] bg-white p-6 shadow-[0_2px_10px_rgba(15,23,42,0.04)] md:p-8 dark:border-[#334155] dark:bg-[#1E293B]">
                <p className="text-base leading-[1.65] text-[#475569] dark:text-[#CBD5E1]">
                  {project.solution || project.summary}
                </p>
              </div>
            </section>
          </div>

          {/* 03. Interactive System Architecture Explorer */}
          {allNodes.length > 0 && (
            <section aria-labelledby="architecture-heading">
              <div className="flex flex-wrap items-baseline justify-between gap-2">
                <h2
                  id="architecture-heading"
                  className="font-mono text-xs font-semibold tracking-wider text-[#2563EB] uppercase dark:text-[#38BDF8]"
                >
                  03. Interactive System Architecture Explorer
                </h2>
                <span className="font-mono text-xs text-[#64748B] dark:text-[#94A3B8]">
                  Click any component node to inspect details
                </span>
              </div>

              <div className="mt-4 rounded-2xl border border-[#E2E8F0] bg-white p-6 shadow-[0_2px_10px_rgba(15,23,42,0.04)] md:p-8 dark:border-[#334155] dark:bg-[#1E293B]">
                <div className="space-y-4">
                  {groupedTiers.map((tier, idx) => (
                    <div key={tier.layer}>
                      <div className="rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] p-4 sm:p-5 dark:border-[#334155] dark:bg-[#0F172A]">
                        <div className="mb-3 flex items-center justify-between">
                          <span className="font-mono text-xs font-semibold text-[#0F172A] dark:text-[#F8FAFC]">
                            {tier.layer}
                          </span>
                          <span className="font-mono text-[11px] text-[#64748B] dark:text-[#94A3B8]">
                            LAYER {String(idx + 1).padStart(2, '0')}
                          </span>
                        </div>

                        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
                          {tier.nodes.map((node) => {
                            const nodeKey = `${tier.layer}::${node.name}`;
                            const isSelected = activeNode?.key === nodeKey;

                            return (
                              <button
                                key={nodeKey}
                                type="button"
                                onClick={() => setSelectedNodeKey(nodeKey)}
                                aria-pressed={isSelected}
                                className={`relative min-h-[44px] rounded-xl border p-4 text-left transition-colors ${
                                  isSelected
                                    ? 'border-[#2563EB] bg-white shadow-[0_4px_14px_rgba(37,99,235,0.12)] dark:border-[#38BDF8] dark:bg-[#1E293B]'
                                    : 'border-[#E2E8F0] bg-white/80 hover:border-[#CBD5E1] hover:bg-white dark:border-[#334155] dark:bg-[#1E293B]/70 dark:hover:border-[#475569] dark:hover:bg-[#1E293B]'
                                }`}
                              >
                                {isSelected && (
                                  <motion.span
                                    layoutId={`arch-node-active-${project.slug}`}
                                    transition={{ duration: 0.22, ease: EASE_OUT }}
                                    className="pointer-events-none absolute inset-0 rounded-xl ring-2 ring-[#2563EB] dark:ring-[#38BDF8]"
                                    aria-hidden="true"
                                  />
                                )}
                                <p className="relative z-10 font-mono text-xs font-semibold text-[#2563EB] dark:text-[#38BDF8]">
                                  {node.name}
                                </p>
                                <p className="relative z-10 mt-1.5 text-xs leading-relaxed text-[#475569] dark:text-[#CBD5E1]">
                                  {node.detail}
                                </p>
                              </button>
                            );
                          })}
                        </div>
                      </div>

                      {idx < groupedTiers.length - 1 && (
                        <div
                          className="flex justify-center py-2 text-[#64748B] dark:text-[#94A3B8]"
                          aria-hidden="true"
                        >
                          <ArrowDown className="h-4 w-4" strokeWidth={1.75} />
                        </div>
                      )}
                    </div>
                  ))}
                </div>

                {activeNode && (
                  <motion.div
                    key={activeNode.key}
                    initial={{ opacity: 0, y: 6 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.2, ease: EASE_OUT }}
                    aria-live="polite"
                    className="mt-6 rounded-xl border border-[#2563EB]/25 bg-[#F8FAFC] p-5 dark:border-[#38BDF8]/30 dark:bg-[#0F172A]"
                  >
                    <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#E2E8F0] pb-3 dark:border-[#334155]">
                      <div className="flex items-center gap-2">
                        <Layers className="h-4 w-4 text-[#2563EB] dark:text-[#38BDF8]" aria-hidden="true" />
                        <span className="font-mono text-xs font-semibold text-[#2563EB] uppercase dark:text-[#38BDF8]">
                          Inspector • Layer {activeNode.layerNumber}: {activeNode.layer}
                        </span>
                      </div>
                      <span className="font-mono text-xs text-[#64748B] dark:text-[#94A3B8]">
                        {project.title}
                      </span>
                    </div>

                    <div className="mt-4">
                      <p className="flex items-center gap-2 text-base font-bold text-[#0F172A] dark:text-[#F8FAFC]">
                        <Cpu className="h-4 w-4 text-[#059669] dark:text-[#34D399]" aria-hidden="true" />
                        <span>{activeNode.name}</span>
                      </p>
                      <p className="mt-2 text-sm leading-[1.65] text-[#475569] dark:text-[#CBD5E1]">
                        {activeNode.detail}
                      </p>
                    </div>
                  </motion.div>
                )}
              </div>
            </section>
          )}

          {/* 04. Measurable Outcomes */}
          {outcomes.length > 0 && (
            <section aria-labelledby="outcomes-heading">
              <h2
                id="outcomes-heading"
                className="font-mono text-xs font-semibold tracking-wider text-[#2563EB] uppercase dark:text-[#38BDF8]"
              >
                04. Measurable Outcomes
              </h2>
              <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2">
                {outcomes.map((item, idx) => {
                  const text =
                    typeof item === 'string'
                      ? item
                      : `${item.metric} — ${item.label}`;
                  return (
                    <div
                      key={`${idx}-${text}`}
                      className="flex items-start gap-3 rounded-2xl border border-[#E2E8F0] bg-white p-5 shadow-[0_2px_10px_rgba(15,23,42,0.04)] dark:border-[#334155] dark:bg-[#1E293B]"
                    >
                      <CheckCircle2
                        className="mt-0.5 h-5 w-5 shrink-0 text-[#059669] dark:text-[#34D399]"
                        aria-hidden="true"
                      />
                      <p className="text-sm leading-relaxed text-[#0F172A] dark:text-[#F8FAFC]">
                        {text}
                      </p>
                    </div>
                  );
                })}
              </div>
            </section>
          )}
        </div>

        {/* Next Project Navigation Footer */}
        {nextProject && nextProject.slug !== project.slug && (
          <nav
            aria-label="Next Project"
            className="mt-20 border-t border-[#E2E8F0] pt-10 dark:border-[#334155]"
          >
            <p className="font-mono text-xs font-semibold text-[#64748B] dark:text-[#94A3B8]">
              NEXT CASE STUDY
            </p>
            <Link
              to={`/projects/${nextProject.slug}`}
              className="mt-3 flex min-h-[64px] items-center justify-between gap-4 rounded-2xl border border-[#E2E8F0] bg-white p-6 shadow-[0_2px_10px_rgba(15,23,42,0.04)] transition-all hover:border-[#CBD5E1] hover:shadow-[0_12px_30px_rgba(15,23,42,0.08)] dark:border-[#334155] dark:bg-[#1E293B] dark:hover:border-[#475569]"
            >
              <div>
                <p className="font-mono text-xs font-semibold text-[#2563EB] dark:text-[#38BDF8]">
                  {nextProject.category}
                </p>
                <p className="mt-1 text-lg font-bold text-[#0F172A] sm:text-xl dark:text-[#F8FAFC]">
                  {nextProject.title}
                </p>
              </div>
              <ArrowRight
                className="h-5 w-5 shrink-0 text-[#0F172A] dark:text-[#F8FAFC]"
                strokeWidth={1.75}
                aria-hidden="true"
              />
            </Link>
          </nav>
        )}
      </article>
    </motion.div>
  );
}
