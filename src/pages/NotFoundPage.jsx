import { motion } from 'framer-motion';
import { Terminal } from 'lucide-react';
import { Link } from 'react-router-dom';
import { PAGE_TRANSITION } from '../lib/motion';

export default function NotFoundPage() {
  return (
    <motion.div
      {...PAGE_TRANSITION}
      className="mx-auto flex min-h-[70vh] max-w-[1160px] items-center justify-center px-4 py-24 sm:px-6 lg:px-8"
    >
      <div className="w-full max-w-lg rounded-xl border border-[#27272A] bg-[#111113] p-8">
        <div className="flex items-center gap-2 border-b border-[#27272A] pb-4">
          <Terminal className="h-4 w-4 text-[#38BDF8]" strokeWidth={1.5} aria-hidden="true" />
          <span className="font-mono text-xs text-[#A1A1AA]">
            shell — zsh
          </span>
        </div>

        <div className="mt-6 font-mono">
          <p className="text-xs text-[#8E8E98]">$ curl -I current_route</p>
          <h1 className="mt-3 text-xl font-semibold text-[#FAFAFA] sm:text-2xl">
            Error 404: Route not found
          </h1>
          <p className="mt-2 text-sm text-[#A1A1AA]">
            The requested path does not exist on this host or has been relocated.
          </p>
        </div>

        <div className="mt-8">
          <Link
            to="/"
            className="inline-flex min-h-[44px] items-center justify-center rounded-md bg-[#FAFAFA] px-5 font-mono text-sm font-semibold text-[#09090B] transition-colors hover:bg-[#E4E4E7]"
          >
            cd ~ Return Home
          </Link>
        </div>
      </div>
    </motion.div>
  );
}
