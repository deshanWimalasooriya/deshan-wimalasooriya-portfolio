import { motion } from 'framer-motion';
import { ArrowRight, Check, ExternalLink, Figma, Smartphone, Wrench } from 'lucide-react';
import { PROFILE } from '../data/profile';
import { createRevealProps, EASE_OUT } from '../lib/motion';

const SERVICE_ICONS = {
  'custom-flutter': Smartphone,
  'figma-to-flutter': Figma,
  'flutter-bugfix': Wrench,
};

const SERVICE_ACCENTS = {
  'custom-flutter': 'text-[#2563EB] dark:text-[#38BDF8]',
  'figma-to-flutter': 'text-[#4F46E5] dark:text-[#818CF8]',
  'flutter-bugfix': 'text-[#059669] dark:text-[#34D399]',
};

export default function ServicesSection({ onRequestQuote }) {
  return (
    <section
      id="services"
      aria-labelledby="services-heading"
      className="border-b border-[#E2E8F0] py-20 md:py-28 dark:border-[#334155]"
    >
      <div className="mx-auto max-w-[1160px] px-4 sm:px-6 lg:px-8">
        <motion.div {...createRevealProps(0)} className="mb-12 max-w-2xl">
          <p className="font-mono text-xs font-semibold tracking-wider text-[#2563EB] uppercase dark:text-[#38BDF8]">
            Freelance Engineering Hub
          </p>
          <h2
            id="services-heading"
            className="mt-3 text-3xl font-bold tracking-tight text-[#0F172A] sm:text-4xl dark:text-[#F8FAFC]"
          >
            Client-Ready Flutter &amp; Firebase Services
          </h2>
          <p className="mt-3 text-base text-[#475569] dark:text-[#CBD5E1]">
            Structured delivery for global founders, agencies, and product teams via Fiverr or direct contract.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
          {PROFILE.services.map((service, index) => {
            const Icon = SERVICE_ICONS[service.id] || Smartphone;
            const iconColor = SERVICE_ACCENTS[service.id] || SERVICE_ACCENTS['custom-flutter'];

            return (
              <motion.article
                key={service.id}
                {...createRevealProps(index)}
                whileHover={{ y: -3, transition: { duration: 0.2, ease: EASE_OUT } }}
                className="flex flex-col justify-between rounded-2xl border border-[#E2E8F0] bg-white p-6 shadow-[0_2px_10px_rgba(15,23,42,0.04)] transition-all hover:border-[#CBD5E1] hover:shadow-[0_12px_30px_rgba(15,23,42,0.08)] md:p-7 dark:border-[#334155] dark:bg-[#1E293B] dark:shadow-none dark:hover:border-[#475569]"
              >
                <div>
                  <div className="flex items-center justify-between gap-4">
                    <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] dark:border-[#334155] dark:bg-[#0F172A]">
                      <Icon
                        className={`h-5 w-5 ${iconColor}`}
                        strokeWidth={1.75}
                        aria-hidden="true"
                      />
                    </div>
                    <span className="font-mono text-xs font-medium text-[#64748B] dark:text-[#94A3B8]">
                      {service.timeline}
                    </span>
                  </div>

                  <h3 className="mt-5 text-lg font-bold tracking-tight text-[#0F172A] dark:text-[#F8FAFC]">
                    {service.title}
                  </h3>

                  <p className="mt-2.5 text-sm leading-[1.65] text-[#475569] dark:text-[#CBD5E1]">
                    {service.summary}
                  </p>

                  <ul className="mt-5 space-y-2.5 border-t border-[#E2E8F0] pt-5 dark:border-[#334155]">
                    {service.deliverables.map((item) => (
                      <li
                        key={item}
                        className="flex items-start gap-2.5 text-sm text-[#475569] dark:text-[#CBD5E1]"
                      >
                        <Check
                          className="mt-0.5 h-4 w-4 shrink-0 text-[#059669] dark:text-[#34D399]"
                          strokeWidth={2}
                          aria-hidden="true"
                        />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-6 border-t border-[#E2E8F0] pt-4 dark:border-[#334155]">
                  <button
                    type="button"
                    onClick={() => onRequestQuote(service.title)}
                    className="inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-lg border border-[#E2E8F0] bg-[#F8FAFC] px-4 text-sm font-semibold text-[#0F172A] transition-colors hover:border-[#2563EB] hover:bg-[#2563EB] hover:text-white dark:border-[#334155] dark:bg-[#0F172A] dark:text-[#F8FAFC] dark:hover:border-[#38BDF8] dark:hover:bg-[#38BDF8] dark:hover:text-[#0F172A]"
                  >
                    <span>Request Custom Quote</span>
                    <ArrowRight className="h-4 w-4" strokeWidth={1.75} aria-hidden="true" />
                  </button>
                </div>
              </motion.article>
            );
          })}
        </div>

        {/* Action Strip (Hick's Law: max 2 CTAs side-by-side) */}
        <motion.div
          {...createRevealProps(3)}
          className="mt-8 flex flex-col items-start justify-between gap-6 rounded-2xl border border-[#E2E8F0] bg-white p-6 shadow-[0_2px_10px_rgba(15,23,42,0.04)] sm:flex-row sm:items-center md:p-8 dark:border-[#334155] dark:bg-[#1E293B]"
        >
          <div>
            <p className="text-base font-bold text-[#0F172A] dark:text-[#F8FAFC]">
              Ready to ship your Flutter application or resolve a critical blocker?
            </p>
            <p className="mt-1 text-sm text-[#475569] dark:text-[#CBD5E1]">
              Order directly through Fiverr escrow or request a scoped custom quote below.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <motion.a
              href={PROFILE.socials.fiverr.url}
              target="_blank"
              rel="noopener noreferrer"
              whileTap={{ scale: 0.98 }}
              className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-lg bg-[#2563EB] px-5 text-sm font-semibold text-white shadow-[0_2px_8px_rgba(37,99,235,0.22)] transition-colors hover:bg-[#1D4ED8] dark:bg-[#38BDF8] dark:text-[#0F172A] dark:shadow-none dark:hover:bg-[#7DD3FC]"
            >
              <span>Order on Fiverr</span>
              <ExternalLink className="h-4 w-4" strokeWidth={1.75} aria-hidden="true" />
            </motion.a>

            <motion.button
              type="button"
              onClick={() => onRequestQuote()}
              whileTap={{ scale: 0.98 }}
              className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-lg border border-[#E2E8F0] bg-[#F8FAFC] px-5 text-sm font-semibold text-[#0F172A] transition-colors hover:border-[#CBD5E1] hover:bg-white dark:border-[#334155] dark:bg-[#0F172A] dark:text-[#F8FAFC] dark:hover:border-[#475569]"
            >
              <span>Request a Custom Quote</span>
              <ArrowRight className="h-4 w-4" strokeWidth={1.75} aria-hidden="true" />
            </motion.button>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
