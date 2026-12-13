import { motion } from 'framer-motion';
import { Cpu, Globe, Layers, Server } from 'lucide-react';
import { PROFILE } from '../data/profile';
import { createRevealProps, EASE_OUT } from '../lib/motion';

const CARD_ICONS = {
  mindset: Cpu,
  devops: Server,
  production: Layers,
  freelance: Globe,
};

export default function BentoOverview() {
  return (
    <section
      id="about"
      aria-labelledby="about-heading"
      className="border-b border-[#27272A] py-24 md:py-32"
    >
      <div className="mx-auto max-w-[1160px] px-4 sm:px-6 lg:px-8">
        <motion.div {...createRevealProps(0)} className="mb-12 max-w-2xl">
          <p className="font-mono text-xs font-medium tracking-wider text-[#38BDF8] uppercase">
            Engineering Overview
          </p>
          <h2
            id="about-heading"
            className="mt-3 text-3xl font-bold tracking-tight text-[#FAFAFA] sm:text-4xl"
          >
            Built on systems discipline and production shipping.
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-12">
          {PROFILE.bentoCards.map((card, index) => {
            const Icon = CARD_ICONS[card.id] || Cpu;
            return (
              <motion.article
                key={card.id}
                {...createRevealProps(index)}
                whileHover={{ y: -2, transition: { duration: 0.2, ease: EASE_OUT } }}
                className={`${card.span} flex flex-col justify-between rounded-xl border border-[#27272A] bg-[#111113] p-6 transition-colors hover:border-[#3F3F46] hover:bg-[#18181B] md:p-8`}
              >
                <div>
                  <div className="flex items-center justify-between gap-4">
                    <span className="font-mono text-xs text-[#8E8E98]">
                      {card.eyebrow}
                    </span>
                    <Icon
                      className="h-5 w-5 shrink-0 text-[#38BDF8]"
                      strokeWidth={1.5}
                      aria-hidden="true"
                    />
                  </div>
                  <h3 className="mt-4 text-xl font-semibold tracking-tight text-[#FAFAFA]">
                    {card.title}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-[#A1A1AA] sm:text-base">
                    {card.description}
                  </p>
                </div>

                <div className="mt-6 flex flex-wrap gap-2 border-t border-[#27272A] pt-5">
                  {card.meta.map((tag) => (
                    <span
                      key={tag}
                      className="rounded border border-[#27272A] bg-[#09090B] px-2.5 py-1 font-mono text-xs text-[#A1A1AA]"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
