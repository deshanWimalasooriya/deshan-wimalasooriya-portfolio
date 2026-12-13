import { motion } from 'framer-motion';
import { Code2, Database, Server, Smartphone } from 'lucide-react';
import { SKILL_GROUPS } from '../data/skills';
import { createRevealProps, EASE_OUT } from '../lib/motion';

const GROUP_ICONS = {
  devops: Server,
  mobile: Smartphone,
  web: Code2,
  tooling: Database,
};

export default function TechStackSection() {
  return (
    <section
      id="stack"
      aria-labelledby="stack-heading"
      className="border-b border-[#27272A] py-24 md:py-32"
    >
      <div className="mx-auto max-w-[1160px] px-4 sm:px-6 lg:px-8">
        <motion.div {...createRevealProps(0)} className="mb-12 max-w-2xl">
          <p className="font-mono text-xs font-medium tracking-wider text-[#38BDF8] uppercase">
            Technical Matrix
          </p>
          <h2
            id="stack-heading"
            className="mt-3 text-3xl font-bold tracking-tight text-[#FAFAFA] sm:text-4xl"
          >
            Categorized Tech Stack
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {SKILL_GROUPS.map((group, index) => {
            const Icon = GROUP_ICONS[group.id] || Code2;
            return (
              <motion.article
                key={group.id}
                {...createRevealProps(index)}
                whileHover={{ y: -2, transition: { duration: 0.2, ease: EASE_OUT } }}
                className="flex h-full flex-col justify-between rounded-xl border border-[#27272A] bg-[#111113] p-6 transition-colors hover:border-[#3F3F46] hover:bg-[#18181B]"
              >
                <div>
                  <div className="flex items-center justify-between">
                    <span className="font-mono text-xs text-[#8E8E98]">
                      {group.code}
                    </span>
                    <Icon
                      className="h-5 w-5 text-[#38BDF8]"
                      strokeWidth={1.5}
                      aria-hidden="true"
                    />
                  </div>

                  <h3 className="mt-4 text-lg font-semibold tracking-tight text-[#FAFAFA]">
                    {group.category}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#A1A1AA]">
                    {group.summary}
                  </p>
                </div>

                <ul className="mt-6 flex flex-wrap gap-2 border-t border-[#27272A] pt-5">
                  {group.items.map((skill) => (
                    <li
                      key={skill}
                      className="rounded border border-[#27272A] bg-[#09090B] px-2.5 py-1 font-mono text-xs text-[#FAFAFA]"
                    >
                      {skill}
                    </li>
                  ))}
                </ul>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
