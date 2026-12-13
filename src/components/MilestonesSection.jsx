import { motion } from 'framer-motion';
import { MILESTONES } from '../data/milestones';
import { createRevealProps } from '../lib/motion';

export default function MilestonesSection() {
  return (
    <section
      id="experience"
      aria-labelledby="experience-heading"
      className="border-b border-[#E2E8F0] py-20 md:py-28 dark:border-[#334155]"
    >
      <div className="mx-auto max-w-[1160px] px-4 sm:px-6 lg:px-8">
        <motion.div {...createRevealProps(0)} className="mb-12 max-w-2xl">
          <p className="font-mono text-xs font-semibold tracking-wider text-[#2563EB] uppercase dark:text-[#38BDF8]">
            Timeline &amp; Credentials
          </p>
          <h2
            id="experience-heading"
            className="mt-3 text-3xl font-bold tracking-tight text-[#0F172A] sm:text-4xl dark:text-[#F8FAFC]"
          >
            Engineering Milestones &amp; Certifications
          </h2>
        </motion.div>

        <div className="relative pl-6 sm:pl-8">
          {/* Crisp 2px vertical rail */}
          <div
            className="absolute top-2 bottom-2 left-[7px] w-[2px] bg-[#E2E8F0] sm:left-[11px] dark:bg-[#334155]"
            aria-hidden="true"
          />

          <div className="space-y-6">
            {MILESTONES.map((milestone, index) => (
              <motion.article
                key={milestone.id}
                {...createRevealProps(index)}
                className="relative rounded-2xl border border-[#E2E8F0] bg-white p-6 shadow-[0_2px_10px_rgba(15,23,42,0.04)] transition-all hover:border-[#CBD5E1] hover:shadow-[0_12px_30px_rgba(15,23,42,0.08)] md:p-8 dark:border-[#334155] dark:bg-[#1E293B] dark:shadow-none dark:hover:border-[#475569]"
              >
                {/* Solid indicator marker */}
                <span
                  aria-hidden="true"
                  className={`absolute top-8 -left-[23px] h-3 w-3 rounded-full border-2 border-[#F8FAFC] sm:-left-[27px] dark:border-[#0F172A] ${
                    index === 0 || index === 1
                      ? 'bg-[#2563EB] dark:bg-[#38BDF8]'
                      : 'bg-[#059669] dark:bg-[#34D399]'
                  }`}
                />

                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="flex flex-wrap items-center gap-3">
                    <span className="font-mono text-xs font-semibold text-[#2563EB] dark:text-[#38BDF8]">
                      {milestone.period}
                    </span>
                    <span className="rounded-md border border-[#E2E8F0] bg-[#F8FAFC] px-2.5 py-0.5 font-mono text-xs font-medium text-[#475569] dark:border-[#334155] dark:bg-[#0F172A] dark:text-[#CBD5E1]">
                      {milestone.tag}
                    </span>
                  </div>
                  <span className="font-mono text-xs text-[#64748B] dark:text-[#94A3B8]">
                    {milestone.organization}
                  </span>
                </div>

                <h3 className="mt-3 text-xl font-bold tracking-tight text-[#0F172A] dark:text-[#F8FAFC]">
                  {milestone.title}
                </h3>

                <p className="mt-2.5 max-w-3xl text-sm leading-[1.65] text-[#475569] sm:text-base dark:text-[#CBD5E1]">
                  {milestone.description}
                </p>

                <div className="mt-5 flex flex-wrap gap-2">
                  {milestone.highlights.map((item) => (
                    <span
                      key={item}
                      className="rounded-md border border-[#E2E8F0] bg-[#F8FAFC] px-2.5 py-1 font-mono text-xs font-medium text-[#475569] dark:border-[#334155] dark:bg-[#0F172A] dark:text-[#CBD5E1]"
                    >
                      {item}
                    </span>
                  ))}
                </div>
              </motion.article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
