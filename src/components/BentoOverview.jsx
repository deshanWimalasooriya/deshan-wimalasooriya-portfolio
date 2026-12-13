import { motion } from 'framer-motion';
import { Cpu, Globe, Layers, Server } from 'lucide-react';
import { PROFILE } from '../data/profile';
import { createRevealProps, EASE_OUT } from '../lib/motion';
import PipelineSimulator from './PipelineSimulator';

const CARD_ICONS = {
  mindset: Cpu,
  devops: Server,
  production: Layers,
  freelance: Globe,
};

const CARD_ACCENTS = {
  mindset: 'text-[#2563EB] dark:text-[#38BDF8]',
  devops: 'text-[#D97706] dark:text-[#FBBF24]',
  production: 'text-[#059669] dark:text-[#34D399]',
  freelance: 'text-[#4F46E5] dark:text-[#818CF8]',
};

export default function BentoOverview() {
  return (
    <section
      id="about"
      aria-labelledby="about-heading"
      className="border-b border-[#E2E8F0] py-20 md:py-28 dark:border-[#334155]"
    >
      <div className="mx-auto max-w-[1160px] px-4 sm:px-6 lg:px-8">
        <motion.div {...createRevealProps(0)} className="mb-12 max-w-2xl">
          <p className="font-mono text-xs font-semibold tracking-wider text-[#2563EB] uppercase dark:text-[#38BDF8]">
            Engineering Overview
          </p>
          <h2
            id="about-heading"
            className="mt-3 text-3xl font-bold tracking-tight text-[#0F172A] sm:text-4xl dark:text-[#F8FAFC]"
          >
            Built on systems discipline and production shipping.
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-12">
          {PROFILE.bentoCards.map((card, index) => {
            const Icon = CARD_ICONS[card.id] || Cpu;
            const iconColor = CARD_ACCENTS[card.id] || CARD_ACCENTS.mindset;

            return (
              <motion.article
                key={card.id}
                {...createRevealProps(index)}
                whileHover={{ y: -3, transition: { duration: 0.2, ease: EASE_OUT } }}
                className={`${card.span} flex flex-col justify-between rounded-2xl border border-[#E2E8F0] bg-white p-6 shadow-[0_2px_10px_rgba(15,23,42,0.04)] transition-all hover:border-[#CBD5E1] hover:shadow-[0_12px_30px_rgba(15,23,42,0.08)] md:p-8 dark:border-[#334155] dark:bg-[#1E293B] dark:shadow-none dark:hover:border-[#475569]`}
              >
                <div>
                  <div className="flex items-center justify-between gap-4">
                    <span className="font-mono text-xs font-medium text-[#64748B] dark:text-[#94A3B8]">
                      {card.eyebrow}
                    </span>
                    <Icon
                      className={`h-5 w-5 shrink-0 ${iconColor}`}
                      strokeWidth={1.75}
                      aria-hidden="true"
                    />
                  </div>
                  <h3 className="mt-4 text-xl font-bold tracking-tight text-[#0F172A] dark:text-[#F8FAFC]">
                    {card.title}
                  </h3>
                  <p className="mt-3 text-sm leading-[1.65] text-[#475569] sm:text-base dark:text-[#CBD5E1]">
                    {card.description}
                  </p>
                </div>

                <div className="mt-6 flex flex-wrap gap-2 border-t border-[#E2E8F0] pt-5 dark:border-[#334155]">
                  {card.meta.map((tag) => (
                    <span
                      key={tag}
                      className="rounded-md border border-[#E2E8F0] bg-[#F8FAFC] px-2.5 py-1 font-mono text-xs font-medium text-[#475569] dark:border-[#334155] dark:bg-[#0F172A] dark:text-[#CBD5E1]"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </motion.article>
            );
          })}

          {/* Full-width Playable DevOps CI/CD Pipeline Simulator */}
          <motion.div {...createRevealProps(4)} className="md:col-span-12">
            <PipelineSimulator />
          </motion.div>
        </div>
      </div>
    </section>
  );
}
