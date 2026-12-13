import { useMemo, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  ArrowRight,
  Check,
  ChevronDown,
  Clock,
  ExternalLink,
  Sparkles,
} from 'lucide-react';
import { Link } from 'react-router-dom';
import { usePortfolioData } from '../context/PortfolioDataContext';
import { GIG_CATEGORIES } from '../data/gigs';
import { EASE_OUT, PAGE_TRANSITION } from '../lib/motion';

export default function GigsPage() {
  const { gigs } = usePortfolioData();
  const activeGigs = useMemo(
    () => gigs.filter((g) => g.active !== false),
    [gigs]
  );

  const categories = useMemo(() => {
    const extra = activeGigs
      .map((g) => g.category)
      .filter((c) => c && !GIG_CATEGORIES.includes(c));
    return [...GIG_CATEGORIES, ...Array.from(new Set(extra))];
  }, [activeGigs]);

  const [selectedCategory, setSelectedCategory] = useState('All');
  const [expandedId, setExpandedId] = useState(null);

  const filteredGigs = useMemo(() => {
    if (selectedCategory === 'All') return activeGigs;
    return activeGigs.filter((g) => g.category === selectedCategory);
  }, [activeGigs, selectedCategory]);

  return (
    <motion.div
      {...PAGE_TRANSITION}
      className="mx-auto max-w-[1160px] px-4 py-14 sm:px-6 md:py-20 lg:px-8"
    >
      {/* Header */}
      <header className="border-b border-[#E2E8F0] pb-10 dark:border-[#334155]">
        <div className="inline-flex items-center gap-2 rounded-full border border-[#059669]/30 bg-[#059669]/10 px-3 py-1 font-mono text-xs font-semibold text-[#059669] dark:border-[#34D399]/30 dark:text-[#34D399]">
          <span className="h-1.5 w-1.5 rounded-full bg-[#059669] dark:bg-[#34D399]" />
          Available for International Client Orders
        </div>

        <h1 className="mt-4 text-3xl font-extrabold tracking-tight text-[#0F172A] sm:text-5xl dark:text-[#F8FAFC]">
          Fiverr Gigs &amp; Freelance Works
        </h1>
        <p className="mt-4 max-w-2xl text-base leading-[1.65] text-[#475569] dark:text-[#CBD5E1]">
          High-converting, production-grade Flutter mobile apps, Figma-to-Flutter conversions, and rapid Firebase debugging. Order safely via Fiverr or request a custom scoped quote.
        </p>

        {/* Category Filter Tabs */}
        <div
          role="tablist"
          aria-label="Filter Fiverr gigs by service category"
          className="mt-8 inline-flex flex-wrap items-center gap-1 rounded-xl border border-[#E2E8F0] bg-white p-1 shadow-[0_2px_8px_rgba(15,23,42,0.04)] dark:border-[#334155] dark:bg-[#1E293B]"
        >
          {categories.map((cat) => {
            const isSelected = selectedCategory === cat;
            return (
              <button
                key={cat}
                type="button"
                role="tab"
                aria-selected={isSelected}
                onClick={() => setSelectedCategory(cat)}
                className={`relative min-h-[44px] rounded-lg px-4 text-sm font-medium transition-colors ${
                  isSelected
                    ? 'text-white dark:text-[#0F172A]'
                    : 'text-[#475569] hover:text-[#0F172A] dark:text-[#CBD5E1] dark:hover:text-[#F8FAFC]'
                }`}
              >
                {isSelected && (
                  <motion.span
                    layoutId="gigs-filter-pill"
                    transition={{ duration: 0.24, ease: EASE_OUT }}
                    className="absolute inset-0 rounded-lg bg-[#2563EB] dark:bg-[#38BDF8]"
                    aria-hidden="true"
                  />
                )}
                <span className="relative z-10">{cat}</span>
              </button>
            );
          })}
        </div>
      </header>

      {/* Gig Cards Grid */}
      {filteredGigs.length === 0 ? (
        <div className="mt-12 rounded-2xl border border-[#E2E8F0] bg-white p-12 text-center dark:border-[#334155] dark:bg-[#1E293B]">
          <p className="text-base font-semibold text-[#0F172A] dark:text-[#F8FAFC]">
            No active gigs in this category right now.
          </p>
        </div>
      ) : (
        <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {filteredGigs.map((gig, index) => {
            const gigKey = gig.id || gig.title;
            const isExpanded = expandedId === gigKey;
            const deliverables = Array.isArray(gig.deliverables)
              ? gig.deliverables
              : [];

            return (
              <motion.article
                key={gigKey}
                layout
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{
                  duration: 0.25,
                  delay: Math.min(index * 0.05, 0.2),
                  ease: EASE_OUT,
                }}
                whileHover={{ y: -4, transition: { duration: 0.2, ease: EASE_OUT } }}
                className="flex flex-col justify-between overflow-hidden rounded-2xl border border-[#E2E8F0] bg-white shadow-[0_2px_10px_rgba(15,23,42,0.04)] transition-all hover:border-[#CBD5E1] hover:shadow-[0_12px_30px_rgba(15,23,42,0.08)] dark:border-[#334155] dark:bg-[#1E293B] dark:shadow-none dark:hover:border-[#475569]"
              >
                <div>
                  {/* Thumbnail or Coded Header */}
                  {gig.imageUrl ? (
                    <div className="relative h-44 overflow-hidden border-b border-[#E2E8F0] bg-[#F1F5F9] dark:border-[#334155] dark:bg-[#0F172A]">
                      <img
                        src={gig.imageUrl}
                        alt={gig.title}
                        className="h-full w-full object-cover"
                      />
                    </div>
                  ) : (
                    <div className="flex h-36 flex-col justify-between border-b border-[#E2E8F0] bg-gradient-to-br from-[#ECFDF5] via-[#F8FAFC] to-[#EFF6FF] p-5 dark:border-[#334155] dark:from-[#064E3B]/35 dark:via-[#0F172A] dark:to-[#1E3A8A]/30">
                      <div className="flex items-center justify-between">
                        <span className="inline-flex items-center gap-1.5 rounded-full border border-[#059669]/30 bg-white/90 px-2.5 py-0.5 font-mono text-[11px] font-semibold text-[#059669] dark:bg-[#0F172A] dark:text-[#34D399]">
                          <span className="h-1.5 w-1.5 rounded-full bg-[#059669] dark:bg-[#34D399]" />
                          Active on {gig.platform || 'Fiverr'}
                        </span>
                        <Sparkles
                          className="h-4 w-4 text-[#059669] dark:text-[#34D399]"
                          aria-hidden="true"
                        />
                      </div>

                      <div className="flex items-center justify-between gap-2">
                        <span className="font-mono text-xs font-semibold text-[#2563EB] dark:text-[#38BDF8]">
                          {gig.category}
                        </span>
                        {gig.featured && (
                          <span className="rounded bg-[#2563EB] px-2 py-0.5 font-mono text-[10px] font-semibold text-white dark:bg-[#38BDF8] dark:text-[#0F172A]">
                            FEATURED
                          </span>
                        )}
                      </div>
                    </div>
                  )}

                  {/* Body */}
                  <div className="p-6">
                    <div className="flex flex-wrap items-center gap-2 font-mono text-xs">
                      <span className="rounded-md border border-[#059669]/25 bg-[#059669]/10 px-2.5 py-1 font-semibold text-[#059669] dark:border-[#34D399]/30 dark:text-[#34D399]">
                        Starting at {gig.startingPrice}
                      </span>
                      <span className="inline-flex items-center gap-1 rounded-md border border-[#E2E8F0] bg-[#F8FAFC] px-2.5 py-1 text-[#475569] dark:border-[#334155] dark:bg-[#0F172A] dark:text-[#CBD5E1]">
                        <Clock className="h-3 w-3" aria-hidden="true" />
                        {gig.deliveryTime}
                      </span>
                    </div>

                    <h2 className="mt-4 text-lg font-bold tracking-tight text-[#0F172A] dark:text-[#F8FAFC]">
                      {gig.title}
                    </h2>

                    <p className="mt-2.5 text-sm leading-[1.65] text-[#475569] dark:text-[#CBD5E1]">
                      {gig.description}
                    </p>

                    <div className="mt-4 flex flex-wrap gap-1.5">
                      {(gig.tags || []).map((tag) => (
                        <span
                          key={tag}
                          className="rounded-md border border-[#E2E8F0] bg-[#F8FAFC] px-2.5 py-1 font-mono text-[11px] font-medium text-[#475569] dark:border-[#334155] dark:bg-[#0F172A] dark:text-[#CBD5E1]"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>

                    {/* Expandable "What's Included" Preview */}
                    {deliverables.length > 0 && (
                      <div className="mt-4 border-t border-[#E2E8F0] pt-3 dark:border-[#334155]">
                        <button
                          type="button"
                          onClick={() =>
                            setExpandedId(isExpanded ? null : gigKey)
                          }
                          aria-expanded={isExpanded}
                          className="inline-flex min-h-[44px] w-full items-center justify-between text-xs font-semibold text-[#0F172A] transition-colors hover:text-[#2563EB] dark:text-[#F8FAFC] dark:hover:text-[#38BDF8]"
                        >
                          <span>What&apos;s Included</span>
                          <ChevronDown
                            className={`h-4 w-4 transition-transform ${
                              isExpanded ? 'rotate-180' : ''
                            }`}
                            aria-hidden="true"
                          />
                        </button>

                        <AnimatePresence initial={false}>
                          {isExpanded && (
                            <motion.ul
                              initial={{ opacity: 0, height: 0 }}
                              animate={{ opacity: 1, height: 'auto' }}
                              exit={{ opacity: 0, height: 0 }}
                              transition={{ duration: 0.2, ease: EASE_OUT }}
                              className="space-y-2 overflow-hidden pt-2 pb-1"
                            >
                              {deliverables.map((item) => (
                                <li
                                  key={item}
                                  className="flex items-start gap-2 text-xs text-[#475569] dark:text-[#CBD5E1]"
                                >
                                  <Check
                                    className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#059669] dark:text-[#34D399]"
                                    aria-hidden="true"
                                  />
                                  <span>{item}</span>
                                </li>
                              ))}
                            </motion.ul>
                          )}
                        </AnimatePresence>
                      </div>
                    )}
                  </div>
                </div>

                {/* Action Footer */}
                <div className="flex flex-col gap-2.5 border-t border-[#E2E8F0] p-6 pt-4 dark:border-[#334155]">
                  <a
                    href={gig.fiverrUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-lg bg-[#2563EB] px-4 text-sm font-semibold text-white shadow-[0_4px_14px_rgba(37,99,235,0.22)] transition-colors hover:bg-[#1D4ED8] dark:bg-[#38BDF8] dark:text-[#0F172A] dark:shadow-none dark:hover:bg-[#7DD3FC]"
                  >
                    <span>Order on Fiverr</span>
                    <ExternalLink className="h-4 w-4" aria-hidden="true" />
                  </a>

                  <Link
                    to={`/contact?type=${encodeURIComponent('Freelance Project')}&gig=${encodeURIComponent(gig.title)}`}
                    className="inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-lg border border-[#E2E8F0] bg-[#F8FAFC] px-4 text-sm font-semibold text-[#0F172A] transition-colors hover:border-[#CBD5E1] hover:bg-white dark:border-[#334155] dark:bg-[#0F172A] dark:text-[#F8FAFC] dark:hover:border-[#475569]"
                  >
                    <span>Request Custom Quote</span>
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </Link>
                </div>
              </motion.article>
            );
          })}
        </div>
      )}
    </motion.div>
  );
}
