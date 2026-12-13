import { motion } from 'framer-motion';
import { ArrowRight, Check, ExternalLink, Figma, Smartphone, Wrench } from 'lucide-react';
import { PROFILE } from '../data/profile';
import { createRevealProps, EASE_OUT } from '../lib/motion';

const SERVICE_ICONS = {
  'custom-flutter': Smartphone,
  'figma-to-flutter': Figma,
  'flutter-bugfix': Wrench,
};

export default function ServicesSection({ onRequestQuote }) {
  return (
    <section
      id="services"
      aria-labelledby="services-heading"
      className="border-b border-[#27272A] py-24 md:py-32"
    >
      <div className="mx-auto max-w-[1160px] px-4 sm:px-6 lg:px-8">
        <motion.div {...createRevealProps(0)} className="mb-12 max-w-2xl">
          <p className="font-mono text-xs font-medium tracking-wider text-[#38BDF8] uppercase">
            Freelance Engineering Hub
          </p>
          <h2
            id="services-heading"
            className="mt-3 text-3xl font-bold tracking-tight text-[#FAFAFA] sm:text-4xl"
          >
            Client-Ready Flutter &amp; Firebase Services
          </h2>
          <p className="mt-3 text-base text-[#A1A1AA]">
            Structured delivery for global founders, agencies, and product teams via Fiverr or direct contract.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
          {PROFILE.services.map((service, index) => {
            const Icon = SERVICE_ICONS[service.id] || Smartphone;
            return (
              <motion.article
                key={service.id}
                {...createRevealProps(index)}
                whileHover={{ y: -2, transition: { duration: 0.2, ease: EASE_OUT } }}
                className="flex flex-col justify-between rounded-xl border border-[#27272A] bg-[#111113] p-6 transition-colors hover:border-[#3F3F46] hover:bg-[#18181B] md:p-8"
              >
                <div>
                  <div className="flex items-center justify-between gap-4">
                    <div className="flex h-10 w-10 items-center justify-center rounded-lg border border-[#27272A] bg-[#09090B]">
                      <Icon
                        className="h-5 w-5 text-[#38BDF8]"
                        strokeWidth={1.5}
                        aria-hidden="true"
                      />
                    </div>
                    <span className="font-mono text-xs text-[#8E8E98]">
                      {service.timeline}
                    </span>
                  </div>

                  <h3 className="mt-5 text-lg font-semibold tracking-tight text-[#FAFAFA]">
                    {service.title}
                  </h3>

                  <p className="mt-2.5 text-sm leading-relaxed text-[#A1A1AA]">
                    {service.summary}
                  </p>

                  <ul className="mt-5 space-y-2.5 border-t border-[#27272A] pt-5">
                    {service.deliverables.map((item) => (
                      <li
                        key={item}
                        className="flex items-start gap-2.5 text-sm text-[#A1A1AA]"
                      >
                        <Check
                          className="mt-0.5 h-4 w-4 shrink-0 text-[#38BDF8]"
                          strokeWidth={1.5}
                          aria-hidden="true"
                        />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </motion.article>
            );
          })}
        </div>

        {/* Action Strip (Hick's Law: max 2 CTAs side-by-side) */}
        <motion.div
          {...createRevealProps(3)}
          className="mt-8 flex flex-col items-start justify-between gap-6 rounded-xl border border-[#27272A] bg-[#111113] p-6 sm:flex-row sm:items-center md:p-8"
        >
          <div>
            <p className="text-base font-semibold text-[#FAFAFA]">
              Ready to ship your Flutter application or resolve a critical blocker?
            </p>
            <p className="mt-1 text-sm text-[#A1A1AA]">
              Order directly through Fiverr escrow or request a scoped custom quote below.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <motion.a
              href={PROFILE.socials.fiverr.url}
              target="_blank"
              rel="noopener noreferrer"
              whileTap={{ scale: 0.98 }}
              className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-md bg-[#FAFAFA] px-5 text-sm font-semibold text-[#09090B] transition-colors hover:bg-[#E4E4E7]"
            >
              <span>Order on Fiverr</span>
              <ExternalLink className="h-4 w-4" strokeWidth={1.5} aria-hidden="true" />
            </motion.a>

            <motion.button
              type="button"
              onClick={onRequestQuote}
              whileTap={{ scale: 0.98 }}
              className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-md border border-[#27272A] bg-[#09090B] px-5 text-sm font-medium text-[#FAFAFA] transition-colors hover:border-[#3F3F46] hover:bg-[#18181B]"
            >
              <span>Request a Custom Quote</span>
              <ArrowRight className="h-4 w-4" strokeWidth={1.5} aria-hidden="true" />
            </motion.button>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
