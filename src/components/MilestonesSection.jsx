import { motion } from 'framer-motion';
import { MILESTONES } from '../data/milestones';
import { createRevealProps } from '../lib/motion';

export default function MilestonesSection() {
  return (
    <section
      id="experience"
      aria-labelledby="experience-heading"
      className="border-b border-[#27272A] py-24 md:py-32"
    >
      <div className="mx-auto max-w-[1160px] px-4 sm:px-6 lg:px-8">
        <motion.div {...createRevealProps(0)} className="mb-12 max-w-2xl">
          <p className="font-mono text-xs font-medium tracking-wider text-[#38BDF8] uppercase">
            Timeline &amp; Credentials
          </p>
          <h2
            id="experience-heading"
            className="mt-3 text-3xl font-bold tracking-tight text-[#FAFAFA] sm:text-4xl"
          >
            Engineering Milestones &amp; Certifications
          </h2>
        </motion.div>

        <div className="relative pl-6 sm:pl-8">
          {/* Crisp 1px vertical rail */}
          <div
            className="absolute top-2 bottom-2 left-[7px] w-px bg-[#27272A] sm:left-[11px]"
            aria-hidden="true"
          />

          <div className="space-y-8">
            {MILESTONES.map((milestone, index) => (
              <motion.article
                key={milestone.id}
                {...createRevealProps(index)}
                className="relative rounded-xl border border-[#27272A] bg-[#111113] p-6 transition-colors hover:border-[#3F3F46] hover:bg-[#18181B] md:p-8"
              >
                {/* Solid zinc/sky marker */}
                <span
                  aria-hidden="true"
                  className={`absolute top-8 -left-[23px] h-2.5 w-2.5 rounded-full border-2 border-[#09090B] sm:-left-[27px] ${
                    index === 0 || index === 1 ? 'bg-[#38BDF8]' : 'bg-[#71717A]'
                  }`}
                />

                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="flex flex-wrap items-center gap-3">
                    <span className="font-mono text-xs font-semibold text-[#38BDF8]">
                      {milestone.period}
                    </span>
                    <span className="rounded border border-[#27272A] bg-[#09090B] px-2.5 py-0.5 font-mono text-xs text-[#A1A1AA]">
                      {milestone.tag}
                    </span>
                  </div>
                  <span className="font-mono text-xs text-[#8E8E98]">
                    {milestone.organization}
                  </span>
                </div>

                <h3 className="mt-3 text-xl font-semibold tracking-tight text-[#FAFAFA]">
                  {milestone.title}
                </h3>

                <p className="mt-2.5 max-w-3xl text-sm leading-relaxed text-[#A1A1AA] sm:text-base">
                  {milestone.description}
                </p>

                <div className="mt-5 flex flex-wrap gap-2">
                  {milestone.highlights.map((item) => (
                    <span
                      key={item}
                      className="rounded border border-[#27272A] bg-[#09090B] px-2.5 py-1 font-mono text-xs text-[#A1A1AA]"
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
