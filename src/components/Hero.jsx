import { motion } from 'framer-motion';
import {
  ArrowRight,
  Github,
  Linkedin,
  Mail,
  MapPin,
  Phone,
  Sparkles,
} from 'lucide-react';
import { Link } from 'react-router-dom';
import { useProfile } from '../context/ProfileContext';
import { extractGithubHandle } from '../data/profile';
import { EASE_OUT } from '../lib/motion';
import InteractiveTerminal from './InteractiveTerminal';

export default function Hero() {
  const { profile } = useProfile();
  const githubHandle = extractGithubHandle(profile.githubUrl);
  const telHref = `tel:${profile.phone.replace(/\s+/g, '')}`;

  return (
    <section
      id="home"
      aria-labelledby="hero-heading"
      className="border-b border-[#E2E8F0] pt-12 pb-16 md:pt-16 md:pb-24 dark:border-[#334155]"
    >
      <div className="mx-auto max-w-[1160px] px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-start gap-12 lg:grid-cols-12 lg:gap-10">
          {/* Left Column: 6 cols */}
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.35, ease: EASE_OUT }}
            className="lg:col-span-6"
          >
            {/* Availability Pill */}
            <div className="mb-6 inline-flex min-h-[36px] items-center gap-2.5 rounded-full border border-[#E2E8F0] bg-white px-3.5 py-1.5 shadow-[0_2px_8px_rgba(15,23,42,0.04)] dark:border-[#334155] dark:bg-[#1E293B]">
              <span
                className="h-1.5 w-1.5 rounded-full bg-[#059669] dark:bg-[#34D399]"
                aria-hidden="true"
              />
              <span className="font-mono text-xs font-medium text-[#475569] dark:text-[#CBD5E1]">
                {profile.availability}
              </span>
            </div>

            <h1
              id="hero-heading"
              className="text-4xl font-extrabold tracking-tight text-[#0F172A] sm:text-5xl lg:text-[3.25rem] lg:leading-[1.08] dark:text-[#F8FAFC]"
            >
              {profile.fullName}
            </h1>

            <p className="mt-4 font-mono text-sm font-medium text-[#2563EB] sm:text-base dark:text-[#38BDF8]">
              {profile.headline}
            </p>

            <p className="mt-5 max-w-xl text-base leading-[1.65] text-[#475569] sm:text-lg dark:text-[#CBD5E1]">
              {profile.bio}
            </p>

            {/* Primary & Secondary CTAs (to /projects and /gigs) */}
            <div className="mt-8 flex flex-wrap items-center gap-3">
              <motion.div whileTap={{ scale: 0.98 }}>
                <Link
                  to="/projects"
                  className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-lg bg-[#2563EB] px-5 text-sm font-semibold text-white shadow-[0_4px_14px_rgba(37,99,235,0.24)] transition-colors hover:bg-[#1D4ED8] dark:bg-[#38BDF8] dark:text-[#0F172A] dark:shadow-none dark:hover:bg-[#7DD3FC]"
                >
                  <span>Explore Projects</span>
                  <ArrowRight className="h-4 w-4" strokeWidth={1.75} aria-hidden="true" />
                </Link>
              </motion.div>

              <motion.div whileTap={{ scale: 0.98 }}>
                <Link
                  to="/gigs"
                  className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-lg border border-[#E2E8F0] bg-white px-5 text-sm font-semibold text-[#0F172A] shadow-[0_2px_10px_rgba(15,23,42,0.04)] transition-all hover:border-[#CBD5E1] hover:shadow-[0_6px_20px_rgba(15,23,42,0.08)] dark:border-[#334155] dark:bg-[#1E293B] dark:text-[#F8FAFC] dark:hover:border-[#475569]"
                >
                  <Sparkles className="h-4 w-4 text-[#059669] dark:text-[#34D399]" strokeWidth={1.75} aria-hidden="true" />
                  <span>Hire on Fiverr</span>
                </Link>
              </motion.div>
            </div>

            {/* Social & Contact Row from ProfileContext */}
            <div className="mt-8 flex flex-wrap items-center gap-2 border-t border-[#E2E8F0] pt-6 dark:border-[#334155]">
              <a
                href={profile.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                title={`GitHub (${githubHandle})`}
                aria-label={`GitHub profile: ${githubHandle}`}
                className="inline-flex min-h-[44px] items-center gap-2 rounded-lg border border-transparent px-3 text-sm font-medium text-[#475569] transition-colors hover:border-[#E2E8F0] hover:bg-white hover:text-[#0F172A] dark:text-[#CBD5E1] dark:hover:border-[#334155] dark:hover:bg-[#1E293B] dark:hover:text-[#F8FAFC]"
              >
                <Github className="h-4 w-4" strokeWidth={1.75} aria-hidden="true" />
                <span>GitHub</span>
              </a>

              <a
                href={profile.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                title={`LinkedIn (${profile.fullName})`}
                aria-label={`LinkedIn profile: ${profile.fullName}`}
                className="inline-flex min-h-[44px] items-center gap-2 rounded-lg border border-transparent px-3 text-sm font-medium text-[#475569] transition-colors hover:border-[#E2E8F0] hover:bg-white hover:text-[#0F172A] dark:text-[#CBD5E1] dark:hover:border-[#334155] dark:hover:bg-[#1E293B] dark:hover:text-[#F8FAFC]"
              >
                <Linkedin className="h-4 w-4" strokeWidth={1.75} aria-hidden="true" />
                <span>LinkedIn</span>
              </a>

              <a
                href={`mailto:${profile.email}`}
                title={`Email (${profile.email})`}
                aria-label={`Send email to ${profile.email}`}
                className="inline-flex min-h-[44px] items-center gap-2 rounded-lg border border-transparent px-3 text-sm font-medium text-[#475569] transition-colors hover:border-[#E2E8F0] hover:bg-white hover:text-[#0F172A] dark:text-[#CBD5E1] dark:hover:border-[#334155] dark:hover:bg-[#1E293B] dark:hover:text-[#F8FAFC]"
              >
                <Mail className="h-4 w-4" strokeWidth={1.75} aria-hidden="true" />
                <span>Email</span>
              </a>

              <a
                href={telHref}
                title={`Call ${profile.phone}`}
                aria-label={`Call ${profile.phone}`}
                className="inline-flex min-h-[44px] items-center gap-2 rounded-lg border border-transparent px-3 text-sm font-medium text-[#475569] transition-colors hover:border-[#E2E8F0] hover:bg-white hover:text-[#0F172A] dark:text-[#CBD5E1] dark:hover:border-[#334155] dark:hover:bg-[#1E293B] dark:hover:text-[#F8FAFC]"
              >
                <Phone className="h-4 w-4" strokeWidth={1.75} aria-hidden="true" />
                <span className="font-mono text-xs">{profile.phone}</span>
              </a>
            </div>
          </motion.div>

          {/* Right Column: 6 cols — Avatar Portrait Frame + Interactive Terminal */}
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, delay: 0.06, ease: EASE_OUT }}
            className="flex flex-col gap-4 lg:col-span-6"
          >
            {/* Clean Portrait / Engineering Identity Frame */}
            <div className="flex items-center justify-between gap-4 rounded-2xl border border-[#E2E8F0] bg-white p-4 shadow-[0_2px_10px_rgba(15,23,42,0.04)] sm:p-5 dark:border-[#334155] dark:bg-[#1E293B]">
              <div className="flex min-w-0 items-center gap-4">
                {profile.avatarUrl ? (
                  <img
                    src={profile.avatarUrl}
                    alt={`${profile.fullName} portrait`}
                    className="h-16 w-16 shrink-0 rounded-xl border border-[#E2E8F0] object-cover dark:border-[#334155]"
                  />
                ) : (
                  <div
                    className="flex h-16 w-16 shrink-0 items-center justify-center rounded-xl bg-[#0F172A] font-mono text-xl font-bold tracking-tighter text-[#F8FAFC] dark:ring-1 dark:ring-[#334155]"
                    role="img"
                    aria-label={`Engineering emblem for ${profile.fullName}`}
                  >
                    DW
                  </div>
                )}

                <div className="min-w-0">
                  <p className="truncate text-base font-bold text-[#0F172A] dark:text-[#F8FAFC]">
                    {profile.fullName}
                  </p>
                  <p className="text-sm text-[#475569] dark:text-[#CBD5E1]">
                    B.Sc. Computer Engineering
                  </p>
                  <div className="mt-1 flex items-center gap-1.5 font-mono text-xs text-[#64748B] dark:text-[#94A3B8]">
                    <MapPin className="h-3.5 w-3.5 text-[#2563EB] dark:text-[#38BDF8]" strokeWidth={1.75} aria-hidden="true" />
                    <span>{profile.location}</span>
                  </div>
                </div>
              </div>

              <span className="hidden rounded-lg border border-[#059669]/25 bg-[#059669]/10 px-2.5 py-1 font-mono text-xs font-medium text-[#059669] sm:inline-flex dark:border-[#34D399]/30 dark:bg-[#34D399]/10 dark:text-[#34D399]">
                200 OK
              </span>
            </div>

            {/* Interactive Command Terminal */}
            <InteractiveTerminal />
          </motion.div>
        </div>
      </div>
    </section>
  );
}
