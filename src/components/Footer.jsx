import { ArrowUp } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useProfile } from '../context/ProfileContext';

export default function Footer() {
  const { profile } = useProfile();

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="no-print border-t border-[#27272A] bg-[#09090B]">
      <div className="mx-auto flex max-w-[1160px] flex-col items-start justify-between gap-4 px-4 py-8 sm:flex-row sm:items-center sm:px-6 lg:px-8">
        <div className="flex flex-wrap items-center gap-x-4 gap-y-2 text-sm text-[#71717A]">
          <span className="font-mono text-[#A1A1AA]">
            © 2026 {profile.fullName}
          </span>
          <span aria-hidden="true" className="text-[#27272A]">
            •
          </span>
          <span>Built with React &amp; Firebase</span>
        </div>

        <div className="flex items-center gap-2">
          <Link
            to="/cv"
            className="inline-flex min-h-[44px] items-center rounded-md px-3 text-sm text-[#A1A1AA] transition-colors hover:text-[#FAFAFA]"
          >
            Resume / CV
          </Link>
          <Link
            to="/admin"
            className="inline-flex min-h-[44px] items-center rounded-md px-3 font-mono text-xs text-[#71717A] transition-colors hover:text-[#A1A1AA]"
          >
            Admin
          </Link>
          <button
            type="button"
            onClick={scrollToTop}
            className="inline-flex min-h-[44px] items-center gap-1.5 rounded-md border border-[#27272A] bg-[#111113] px-3.5 text-sm font-medium text-[#A1A1AA] transition-colors hover:border-[#3F3F46] hover:bg-[#18181B] hover:text-[#FAFAFA]"
          >
            <span>Back to Top</span>
            <ArrowUp className="h-4 w-4" strokeWidth={1.5} aria-hidden="true" />
          </button>
        </div>
      </div>
    </footer>
  );
}
