import { useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, Code2, Database, Server, Smartphone } from 'lucide-react';
import { Link } from 'react-router-dom';
import { PROJECTS } from '../data/projects';
import { SKILL_GROUPS } from '../data/skills';
import { createRevealProps, EASE_OUT } from '../lib/motion';

const GROUP_ICONS = {
  devops: Server,
  mobile: Smartphone,
  web: Code2,
  tooling: Database,
};

const GROUP_ACCENTS = {
  devops: 'text-[#D97706] dark:text-[#FBBF24]',
  mobile: 'text-[#2563EB] dark:text-[#38BDF8]',
  web: 'text-[#4F46E5] dark:text-[#818CF8]',
  tooling: 'text-[#059669] dark:text-[#34D399]',
};

const SKILL_DETAILS = {
  'Linux (Ubuntu/RHEL)': {
    note: 'Server administration, shell automation, systemd services, and firewall/DNS troubleshooting.',
    projectSlugs: ['openshift-tekton-cicd'],
  },
  'GitHub Actions': {
    note: 'Automated lint, production build, and zero-downtime Firebase Hosting deployment workflows.',
    projectSlugs: ['wimalasooriya-farms'],
  },
  Tekton: {
    note: 'Declarative Task, Pipeline, and shared PVC workspace runs in Kubernetes/OpenShift.',
    projectSlugs: ['openshift-tekton-cicd'],
  },
  OpenShift: {
    note: 'Containerized REST API deployment, S2I/Buildah rollouts, and cluster health gates.',
    projectSlugs: ['openshift-tekton-cicd'],
  },
  Docker: {
    note: 'Reproducible multi-stage container images and isolated service runtime environments.',
    projectSlugs: ['openshift-tekton-cicd'],
  },
  'DNS & Networking': {
    note: 'Domain routing, HTTPS TLS setup, and CDN edge configuration for production portals.',
    projectSlugs: ['wimalasooriya-farms'],
  },
  'Firebase Hosting': {
    note: 'Global CDN SPA delivery with immutable asset caching and GitHub Actions previews.',
    projectSlugs: ['wimalasooriya-farms'],
  },
  Flutter: {
    note: '3 production agri-tech apps + freelance cross-platform iOS/Android client deliveries.',
    projectSlugs: ['wimalasooriya-farms', 'bookgrid-library-system'],
  },
  Dart: {
    note: 'Strongly typed async streams, clean domain models, and responsive widget trees.',
    projectSlugs: ['wimalasooriya-farms', 'bookgrid-library-system'],
  },
  BLoC: {
    note: 'Predictable event-driven state management for complex multi-role mobile workflows.',
    projectSlugs: ['wimalasooriya-farms'],
  },
  Provider: {
    note: 'Lightweight dependency injection and reactive UI state propagation in Flutter.',
    projectSlugs: ['wimalasooriya-farms'],
  },
  'Firebase Auth & Firestore': {
    note: 'Role-scoped claims, atomic transactions, and real-time mobile/web telemetry.',
    projectSlugs: ['wimalasooriya-farms'],
  },
  'Figma-to-Flutter': {
    note: 'Pixel-accurate responsive conversion with design tokens and 60fps transitions.',
    projectSlugs: ['wimalasooriya-farms'],
  },
  React: {
    note: 'Interactive SPAs, concurrent reservation portals, and component architecture.',
    projectSlugs: ['wimalasooriya-farms', 'bookgrid-library-system', 'sri-lanka-travel-planner'],
  },
  Vite: {
    note: 'Fast HMR development and Rollup/Rolldown chunked production bundles.',
    projectSlugs: ['wimalasooriya-farms'],
  },
  'Tailwind CSS': {
    note: 'Utility-first responsive systems with light/dark theme tokens and WCAG contrast.',
    projectSlugs: ['wimalasooriya-farms'],
  },
  JavaScript: {
    note: 'Modern ES2022+ modular application logic, async flows, and browser APIs.',
    projectSlugs: ['wimalasooriya-farms', 'bookgrid-library-system'],
  },
  Python: {
    note: 'REST microservices, Flake8 static compliance, and Nose automated test suites.',
    projectSlugs: ['openshift-tekton-cicd'],
  },
  'REST APIs': {
    note: 'Role-verified HTTP contracts connecting web portals and Flutter mobile clients.',
    projectSlugs: ['bookgrid-library-system'],
  },
  MySQL: {
    note: 'Normalized relational destination graph engineered for ML itinerary scoring.',
    projectSlugs: ['sri-lanka-travel-planner'],
  },
  'Cloud Firestore': {
    note: 'Real-time document sync, security rules validation, and loyalty ledger transactions.',
    projectSlugs: ['wimalasooriya-farms'],
  },
  'Git & GitHub': {
    note: 'Branch protection, PR reviews, CI triggers, and collaborative Agile workflows.',
    projectSlugs: ['wimalasooriya-farms', 'openshift-tekton-cicd'],
  },
  Postman: {
    note: 'Endpoint contract verification, auth header testing, and automated smoke checks.',
    projectSlugs: ['bookgrid-library-system'],
  },
  'VS Code': {
    note: 'Primary multi-language IDE with linting, debugging, and containerized dev workflows.',
    projectSlugs: ['wimalasooriya-farms'],
  },
};

export default function TechStackSection() {
  const [selectedSkill, setSelectedSkill] = useState('OpenShift');

  const activeInfo = SKILL_DETAILS[selectedSkill] || {
    note: 'Applied across production web, mobile, and DevOps delivery systems.',
    projectSlugs: [],
  };

  const relatedProjects = PROJECTS.filter((p) =>
    activeInfo.projectSlugs.includes(p.slug)
  );

  return (
    <section
      id="stack"
      aria-labelledby="stack-heading"
      className="border-b border-[#E2E8F0] py-20 md:py-28 dark:border-[#334155]"
    >
      <div className="mx-auto max-w-[1160px] px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <motion.div {...createRevealProps(0)} className="max-w-2xl">
            <p className="font-mono text-xs font-semibold tracking-wider text-[#2563EB] uppercase dark:text-[#38BDF8]">
              Technical Matrix
            </p>
            <h2
              id="stack-heading"
              className="mt-3 text-3xl font-bold tracking-tight text-[#0F172A] sm:text-4xl dark:text-[#F8FAFC]"
            >
              Categorized Tech Stack
            </h2>
          </motion.div>

          <p className="font-mono text-xs text-[#64748B] dark:text-[#94A3B8]">
            Click or hover any technology badge to inspect real usage
          </p>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {SKILL_GROUPS.map((group, index) => {
            const Icon = GROUP_ICONS[group.id] || Code2;
            const iconColor = GROUP_ACCENTS[group.id] || GROUP_ACCENTS.web;

            return (
              <motion.article
                key={group.id}
                {...createRevealProps(index)}
                whileHover={{ y: -3, transition: { duration: 0.2, ease: EASE_OUT } }}
                className="flex h-full flex-col justify-between rounded-2xl border border-[#E2E8F0] bg-white p-6 shadow-[0_2px_10px_rgba(15,23,42,0.04)] transition-all hover:border-[#CBD5E1] hover:shadow-[0_12px_30px_rgba(15,23,42,0.08)] dark:border-[#334155] dark:bg-[#1E293B] dark:shadow-none dark:hover:border-[#475569]"
              >
                <div>
                  <div className="flex items-center justify-between">
                    <span className="font-mono text-xs font-semibold text-[#64748B] dark:text-[#94A3B8]">
                      {group.code}
                    </span>
                    <Icon
                      className={`h-5 w-5 ${iconColor}`}
                      strokeWidth={1.75}
                      aria-hidden="true"
                    />
                  </div>

                  <h3 className="mt-4 text-lg font-bold tracking-tight text-[#0F172A] dark:text-[#F8FAFC]">
                    {group.category}
                  </h3>
                  <p className="mt-2 text-sm leading-[1.6] text-[#475569] dark:text-[#CBD5E1]">
                    {group.summary}
                  </p>
                </div>

                <ul className="mt-6 flex flex-wrap gap-2 border-t border-[#E2E8F0] pt-5 dark:border-[#334155]">
                  {group.items.map((skill) => {
                    const isSelected = selectedSkill === skill;
                    return (
                      <li key={skill}>
                        <button
                          type="button"
                          onMouseEnter={() => setSelectedSkill(skill)}
                          onClick={() => setSelectedSkill(skill)}
                          aria-pressed={isSelected}
                          className={`inline-flex min-h-[44px] items-center rounded-lg border px-2.5 font-mono text-xs font-medium transition-colors ${
                            isSelected
                              ? 'border-[#2563EB] bg-[#2563EB] text-white dark:border-[#38BDF8] dark:bg-[#38BDF8] dark:text-[#0F172A]'
                              : 'border-[#E2E8F0] bg-[#F8FAFC] text-[#0F172A] hover:border-[#CBD5E1] dark:border-[#334155] dark:bg-[#0F172A] dark:text-[#F8FAFC] dark:hover:border-[#475569]'
                          }`}
                        >
                          {skill}
                        </button>
                      </li>
                    );
                  })}
                </ul>
              </motion.article>
            );
          })}
        </div>

        {/* Interactive Skill Use-Case Inspector Bar */}
        <motion.div
          {...createRevealProps(4)}
          aria-live="polite"
          className="mt-6 flex flex-col justify-between gap-4 rounded-2xl border border-[#E2E8F0] bg-white p-5 shadow-[0_2px_10px_rgba(15,23,42,0.04)] sm:flex-row sm:items-center md:px-6 dark:border-[#334155] dark:bg-[#1E293B]"
        >
          <div className="min-w-0">
            <div className="flex flex-wrap items-center gap-2">
              <span className="rounded-md bg-[#2563EB]/10 px-2.5 py-0.5 font-mono text-xs font-semibold text-[#2563EB] dark:bg-[#38BDF8]/15 dark:text-[#38BDF8]">
                {selectedSkill}
              </span>
              <span className="font-mono text-xs text-[#64748B] dark:text-[#94A3B8]">
                Production Use-Case
              </span>
            </div>
            <p className="mt-2 text-sm text-[#475569] dark:text-[#CBD5E1]">
              {activeInfo.note}
            </p>
          </div>

          {relatedProjects.length > 0 && (
            <div className="flex flex-wrap items-center gap-2">
              {relatedProjects.map((proj) => (
                <Link
                  key={proj.slug}
                  to={`/projects/${proj.slug}`}
                  className="inline-flex min-h-[44px] items-center gap-1.5 rounded-lg border border-[#E2E8F0] bg-[#F8FAFC] px-3.5 text-xs font-semibold text-[#0F172A] transition-colors hover:border-[#2563EB] hover:text-[#2563EB] dark:border-[#334155] dark:bg-[#0F172A] dark:text-[#F8FAFC] dark:hover:border-[#38BDF8] dark:hover:text-[#38BDF8]"
                >
                  <span>{proj.shortTitle}</span>
                  <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                </Link>
              ))}
            </div>
          )}
        </motion.div>
      </div>
    </section>
  );
}
