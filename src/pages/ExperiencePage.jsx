import { useMemo, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  Briefcase,
  CheckCircle2,
  ChevronDown,
  GraduationCap,
  MapPin,
  ShieldCheck,
} from 'lucide-react';
import { usePortfolioData } from '../context/PortfolioDataContext';
import PageSEO from '../components/PageSEO';
import { EXPERIENCE_TYPES } from '../data/experiences';
import { getPrimaryImage } from '../lib/media';
import { EASE_OUT, PAGE_TRANSITION } from '../lib/motion';

function getTypeIcon(type) {
  if (type === 'Education') return GraduationCap;
  if (type === 'Leadership') return ShieldCheck;
  return Briefcase;
}

function ExperienceLogo({ exp }) {
  const [imgFailed, setImgFailed] = useState(false);
  const logoUrl = getPrimaryImage(exp);
  const Icon = getTypeIcon(exp?.type);

  if (logoUrl && !imgFailed) {
    return (
      <div className="flex h-11 w-11 shrink-0 items-center justify-center overflow-hidden rounded-lg border border-[#E2E8F0] bg-[#F8FAFC] p-1 dark:border-[#334155] dark:bg-[#0F172A]">
        <img
          src={logoUrl}
          alt={exp.organization}
          loading="lazy"
          referrerPolicy="no-referrer"
          onError={() => setImgFailed(true)}
          className="h-10 w-10 rounded-lg object-contain"
        />
      </div>
    );
  }

  return (
    <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] dark:border-[#334155] dark:bg-[#0F172A]">
      <Icon
        className="h-5 w-5 text-[#2563EB] dark:text-[#38BDF8]"
        strokeWidth={1.75}
        aria-hidden="true"
      />
    </div>
  );
}

export default function ExperiencePage() {
  const { experiences } = usePortfolioData();
  const [selectedType, setSelectedType] = useState('All');
  const [expandedId, setExpandedId] = useState(null);

  const filteredExperiences = useMemo(() => {
    if (selectedType === 'All') return experiences;
    if (selectedType === 'Work & Freelance') {
      return experiences.filter(
        (exp) => exp.type === 'Work' || exp.type === 'Freelance'
      );
    }
    return experiences.filter((exp) => exp.type === selectedType);
  }, [experiences, selectedType]);

  return (
    <motion.div
      {...PAGE_TRANSITION}
      className="mx-auto max-w-[1200px] px-4 py-14 sm:px-6 md:py-18 lg:px-8"
    >
      <PageSEO
        title="Experience & Positions | Deshan Wimalasooriya"
        description="Engineering leadership, software development, freelance Flutter delivery, and Computer Engineering education timeline of Deshan Wimalasooriya."
        path="/experience"
      />
      {/* Page Header */}
      <header className="border-b border-[#E2E8F0] pb-10 dark:border-[#334155]">
        <p className="font-mono text-xs font-semibold tracking-wider text-[#2563EB] uppercase dark:text-[#38BDF8]">
          Career, Leadership &amp; Academics
        </p>
        <h1 className="mt-3 text-3xl font-extrabold tracking-tight text-[#0F172A] sm:text-5xl dark:text-[#F8FAFC]">
          Experience &amp; Positions
        </h1>
        <p className="mt-4 max-w-2xl text-base leading-[1.65] text-[#475569] dark:text-[#CBD5E1]">
          Click any role below to inspect engineering responsibilities, leadership impact, and technical deliverables.
        </p>

        {/* Filter Tabs */}
        <div
          role="tablist"
          aria-label="Filter experience by role type"
          className="mt-8 inline-flex flex-wrap items-center gap-1 rounded-xl border border-[#E2E8F0] bg-white p-1 shadow-[0_2px_8px_rgba(15,23,42,0.04)] dark:border-[#334155] dark:bg-[#1E293B]"
        >
          {EXPERIENCE_TYPES.map((tab) => {
            const isSelected = selectedType === tab;
            return (
              <button
                key={tab}
                type="button"
                role="tab"
                aria-selected={isSelected}
                onClick={() => setSelectedType(tab)}
                className={`relative min-h-[44px] rounded-lg px-4 text-sm font-medium transition-colors ${
                  isSelected
                    ? 'text-white dark:text-[#0B1120]'
                    : 'text-[#475569] hover:text-[#0F172A] dark:text-[#CBD5E1] dark:hover:text-[#F8FAFC]'
                }`}
              >
                {isSelected && (
                  <motion.span
                    layoutId="experience-filter-pill"
                    transition={{ duration: 0.24, ease: EASE_OUT }}
                    className="absolute inset-0 rounded-lg bg-[#2563EB] dark:bg-[#38BDF8]"
                    aria-hidden="true"
                  />
                )}
                <span className="relative z-10">{tab}</span>
              </button>
            );
          })}
        </div>
      </header>

      {/* Interactive Timeline */}
      <div className="relative mt-12 pl-6 sm:pl-8">
        <div
          className="absolute top-2 bottom-2 left-[7px] w-[2px] bg-[#E2E8F0] sm:left-[11px] dark:bg-[#334155]"
          aria-hidden="true"
        />

        <div className="space-y-6">
          {filteredExperiences.map((exp, index) => {
            const expKey = exp.id || `${exp.role}-${index}`;
            const isExpanded =
              expandedId === expKey || (expandedId === null && index === 0);
            const highlights = Array.isArray(exp.highlights)
              ? exp.highlights
              : [];

            return (
              <motion.article
                key={expKey}
                layout
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{
                  duration: 0.24,
                  delay: Math.min(index * 0.04, 0.16),
                  ease: EASE_OUT,
                }}
                className="relative rounded-2xl border border-[#E2E8F0] bg-white shadow-[0_2px_10px_rgba(15,23,42,0.04)] transition-all hover:border-[#CBD5E1] hover:shadow-[0_12px_30px_rgba(15,23,42,0.08)] dark:border-[#334155] dark:bg-[#1E293B] dark:shadow-none dark:hover:border-[#475569]"
              >
                {/* Timeline Marker */}
                <span
                  aria-hidden="true"
                  className={`absolute top-8 -left-[23px] h-3 w-3 rounded-full border-2 border-[#F8FAFC] sm:-left-[27px] dark:border-[#0B1120] ${
                    exp.current
                      ? 'bg-[#059669] dark:bg-[#34D399]'
                      : 'bg-[#2563EB] dark:bg-[#38BDF8]'
                  }`}
                />

                <button
                  type="button"
                  onClick={() => setExpandedId(isExpanded ? '' : expKey)}
                  aria-expanded={isExpanded}
                  className="flex min-h-[44px] w-full flex-col gap-4 p-6 text-left md:p-8"
                >
                  <div className="flex w-full flex-wrap items-center justify-between gap-2">
                    <div className="flex flex-wrap items-center gap-2.5">
                      <span className="font-mono text-xs font-semibold text-[#2563EB] dark:text-[#38BDF8]">
                        {exp.period}
                      </span>
                      <span className="rounded-md border border-[#E2E8F0] bg-[#F8FAFC] px-2.5 py-0.5 font-mono text-xs font-medium text-[#475569] dark:border-[#334155] dark:bg-[#0B1120] dark:text-[#CBD5E1]">
                        {exp.type}
                      </span>
                      {exp.current && (
                        <span className="inline-flex items-center gap-1.5 rounded-full border border-[#059669]/30 bg-[#059669]/10 px-2.5 py-0.5 font-mono text-[11px] font-semibold text-[#059669] dark:border-[#34D399]/30 dark:text-[#34D399]">
                          <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-[#059669] dark:bg-[#34D399]" />
                          Current
                        </span>
                      )}
                    </div>

                    <ChevronDown
                      className={`h-5 w-5 text-[#64748B] transition-transform dark:text-[#94A3B8] ${
                        isExpanded ? 'rotate-180' : ''
                      }`}
                      aria-hidden="true"
                    />
                  </div>

                  <div className="flex items-start gap-3">
                    <ExperienceLogo exp={exp} />

                    <div>
                      <h2 className="text-xl font-bold tracking-tight text-[#0F172A] dark:text-[#F8FAFC]">
                        {exp.role}
                      </h2>
                      <div className="mt-1 flex flex-wrap items-center gap-x-3 gap-y-1 text-sm text-[#475569] dark:text-[#CBD5E1]">
                        <span className="font-medium">{exp.organization}</span>
                        {exp.location && (
                          <span className="inline-flex items-center gap-1 font-mono text-xs text-[#64748B] dark:text-[#94A3B8]">
                            <MapPin className="h-3.5 w-3.5" aria-hidden="true" />
                            {exp.location}
                          </span>
                        )}
                      </div>
                    </div>
                  </div>
                </button>

                <AnimatePresence initial={false}>
                  {isExpanded && (
                    <motion.div
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: 'auto' }}
                      exit={{ opacity: 0, height: 0 }}
                      transition={{ duration: 0.22, ease: EASE_OUT }}
                      className="overflow-hidden border-t border-[#E2E8F0] dark:border-[#334155]"
                    >
                      <div className="space-y-4 p-6 pt-5 md:p-8 md:pt-6">
                        <p className="max-w-3xl text-sm leading-[1.65] text-[#475569] sm:text-base dark:text-[#CBD5E1]">
                          {exp.description}
                        </p>

                        {highlights.length > 0 && (
                          <ul className="space-y-2.5">
                            {highlights.map((item) => (
                              <li
                                key={item}
                                className="flex items-start gap-2.5 text-sm text-[#0F172A] dark:text-[#F8FAFC]"
                              >
                                <CheckCircle2
                                  className="mt-0.5 h-4 w-4 shrink-0 text-[#059669] dark:text-[#34D399]"
                                  aria-hidden="true"
                                />
                                <span>{item}</span>
                              </li>
                            ))}
                          </ul>
                        )}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.article>
            );
          })}
        </div>
      </div>
    </motion.div>
  );
}
