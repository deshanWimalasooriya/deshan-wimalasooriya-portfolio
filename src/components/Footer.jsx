import { ArrowUp, Briefcase, Github, Linkedin, Mail } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useProfile } from '../context/ProfileContext';

export default function Footer() {
  const { profile } = useProfile();

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="no-print border-t border-[#E2E8F0] bg-white/90 backdrop-blur-sm dark:border-[#334155] dark:bg-[#0B1120]/90">
      <div className="mx-auto flex max-w-[1200px] flex-col items-start justify-between gap-4 px-4 py-8 sm:flex-row sm:items-center sm:px-6 lg:px-8">
        <div className="flex flex-wrap items-center gap-x-3 gap-y-2 text-sm text-[#475569] dark:text-[#CBD5E1]">
          <span className="font-mono font-semibold text-[#0F172A] dark:text-[#F8FAFC]">
            © 2026 {profile.fullName}
          </span>
          <span aria-hidden="true" className="text-[#CBD5E1] dark:text-[#334155]">
            •
          </span>
          <span>Built with React &amp; Firebase</span>

          <div className="flex items-center gap-1 pl-1">
            <a
              href={profile.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub"
              className="inline-flex h-9 w-9 items-center justify-center rounded-lg text-[#64748B] transition-colors hover:bg-[#F1F5F9] hover:text-[#0F172A] dark:text-[#94A3B8] dark:hover:bg-[#1E293B] dark:hover:text-[#F8FAFC]"
            >
              <Github className="h-4 w-4" aria-hidden="true" />
            </a>
            <a
              href={profile.linkedinUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn"
              className="inline-flex h-9 w-9 items-center justify-center rounded-lg text-[#64748B] transition-colors hover:bg-[#F1F5F9] hover:text-[#0F172A] dark:text-[#94A3B8] dark:hover:bg-[#1E293B] dark:hover:text-[#F8FAFC]"
            >
              <Linkedin className="h-4 w-4" aria-hidden="true" />
            </a>
            {profile.fiverrUrl && (
              <a
                href={profile.fiverrUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Fiverr"
                className="inline-flex h-9 w-9 items-center justify-center rounded-lg text-[#64748B] transition-colors hover:bg-[#F1F5F9] hover:text-[#059669] dark:text-[#94A3B8] dark:hover:bg-[#1E293B] dark:hover:text-[#34D399]"
              >
                <Briefcase className="h-4 w-4" aria-hidden="true" />
              </a>
            )}
            <a
              href={`mailto:${profile.email}`}
              aria-label="Email"
              className="inline-flex h-9 w-9 items-center justify-center rounded-lg text-[#64748B] transition-colors hover:bg-[#F1F5F9] hover:text-[#2563EB] dark:text-[#94A3B8] dark:hover:bg-[#1E293B] dark:hover:text-[#38BDF8]"
            >
              <Mail className="h-4 w-4" aria-hidden="true" />
            </a>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-1.5 sm:gap-2">
          <Link
            to="/projects"
            className="inline-flex min-h-[44px] items-center rounded-lg px-2.5 text-sm font-medium text-[#475569] transition-colors hover:text-[#0F172A] dark:text-[#CBD5E1] dark:hover:text-[#F8FAFC]"
          >
            Projects
          </Link>
          <Link
            to="/gigs"
            className="inline-flex min-h-[44px] items-center rounded-lg px-2.5 text-sm font-medium text-[#475569] transition-colors hover:text-[#0F172A] dark:text-[#CBD5E1] dark:hover:text-[#F8FAFC]"
          >
            Fiverr Gigs
          </Link>
          <Link
            to="/cv"
            className="inline-flex min-h-[44px] items-center rounded-lg px-2.5 text-sm font-medium text-[#475569] transition-colors hover:text-[#0F172A] dark:text-[#CBD5E1] dark:hover:text-[#F8FAFC]"
          >
            CV
          </Link>
          <Link
            to="/admin"
            className="inline-flex min-h-[44px] items-center rounded-lg px-2.5 font-mono text-xs text-[#64748B] transition-colors hover:text-[#2563EB] dark:text-[#94A3B8] dark:hover:text-[#38BDF8]"
          >
            Admin
          </Link>
          <button
            type="button"
            onClick={scrollToTop}
            className="inline-flex min-h-[44px] items-center gap-1.5 rounded-lg border border-[#E2E8F0] bg-[#F8FAFC] px-3.5 text-sm font-semibold text-[#0F172A] transition-colors hover:border-[#CBD5E1] hover:bg-white dark:border-[#334155] dark:bg-[#1E293B] dark:text-[#F8FAFC] dark:hover:border-[#475569]"
          >
            <span>Top</span>
            <ArrowUp className="h-4 w-4" strokeWidth={1.75} aria-hidden="true" />
          </button>
        </div>
      </div>
    </footer>
  );
}
