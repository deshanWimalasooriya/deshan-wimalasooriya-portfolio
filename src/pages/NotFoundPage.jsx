import { motion } from 'framer-motion';
import { Terminal } from 'lucide-react';
import { Link } from 'react-router-dom';
import PageSEO from '../components/PageSEO';
import { PAGE_TRANSITION } from '../lib/motion';

export default function NotFoundPage() {
  return (
    <motion.div
      {...PAGE_TRANSITION}
      className="mx-auto flex min-h-[70vh] max-w-[1160px] items-center justify-center px-4 py-24 sm:px-6 lg:px-8"
    >
      <PageSEO
        title="Page Not Found | Deshan Wimalasooriya"
        description="The requested page could not be found on Deshan Wimalasooriya's portfolio."
        path="/404"
        robots="noindex, nofollow"
      />
      <div className="w-full max-w-lg rounded-2xl border border-[#E2E8F0] bg-white p-8 shadow-[0_8px_30px_rgba(15,23,42,0.06)] dark:border-[#334155] dark:bg-[#1E293B] dark:shadow-none">
        <div className="flex items-center gap-2 border-b border-[#E2E8F0] pb-4 dark:border-[#334155]">
          <Terminal className="h-4 w-4 text-[#2563EB] dark:text-[#38BDF8]" strokeWidth={1.75} aria-hidden="true" />
          <span className="font-mono text-xs font-medium text-[#64748B] dark:text-[#94A3B8]">
            shell — zsh
          </span>
        </div>

        <div className="mt-6 font-mono">
          <p className="text-xs text-[#64748B] dark:text-[#94A3B8]">$ curl -I current_route</p>
          <h1 className="mt-3 text-xl font-bold text-[#0F172A] sm:text-2xl dark:text-[#F8FAFC]">
            Error 404: Route not found
          </h1>
          <p className="mt-2 text-sm text-[#475569] dark:text-[#CBD5E1]">
            The requested path does not exist on this host or has been relocated.
          </p>
        </div>

        <div className="mt-8">
          <Link
            to="/"
            className="inline-flex min-h-[44px] items-center justify-center rounded-lg bg-[#2563EB] px-5 font-mono text-sm font-semibold text-white shadow-[0_4px_14px_rgba(37,99,235,0.24)] transition-colors hover:bg-[#1D4ED8] dark:bg-[#38BDF8] dark:text-[#0B1120] dark:shadow-none dark:hover:bg-[#7DD3FC]"
          >
            cd ~ Return Home
          </Link>
        </div>
      </div>
    </motion.div>
  );
}
