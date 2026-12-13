import { motion } from 'framer-motion';
import {
  ArrowRight,
  Check,
  Copy,
  ExternalLink,
  FileText,
  Github,
  Globe,
  Linkedin,
  MapPin,
  Sparkles,
} from 'lucide-react';
import { useState } from 'react';
import { Link } from 'react-router-dom';
import { useProfile } from '../context/ProfileContext';
import { useToast } from '../context/ToastContext';
import { extractGithubHandle } from '../data/profile';
import { EASE_OUT } from '../lib/motion';
import InteractiveTerminal from './InteractiveTerminal';
import ProfileAvatar from './ProfileAvatar';

export default function Hero() {
  const { profile } = useProfile();
  const { showToast } = useToast();
  const [copiedEmail, setCopiedEmail] = useState(false);

  const githubHandle = extractGithubHandle(profile.githubUrl);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(profile.email);
      setCopiedEmail(true);
      showToast(`Email copied! (${profile.email})`, 'success');
      setTimeout(() => setCopiedEmail(false), 2000);
    } catch {
      window.location.href = `mailto:${profile.email}`;
    }
  };

  return (
    <section
      id="home"
      aria-labelledby="hero-heading"
      className="border-b border-[#E2E8F0] pt-10 pb-14 md:pt-14 md:pb-20 dark:border-[#334155]"
    >
      <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-start gap-10 lg:grid-cols-12 lg:gap-10">
          {/* Left Column: 6 cols */}
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.35, ease: EASE_OUT }}
            className="lg:col-span-6"
          >
            {/* Availability Pill */}
            <div className="mb-6 inline-flex min-h-[38px] items-center gap-2.5 rounded-full border border-[#059669]/25 bg-white px-4 py-1.5 shadow-[0_2px_8px_rgba(15,23,42,0.04)] dark:border-[#34D399]/30 dark:bg-[#1E293B]">
              <span
                className="h-2 w-2 rounded-full bg-[#059669] dark:bg-[#34D399]"
                aria-hidden="true"
              />
              <span className="font-mono text-xs font-medium text-[#059669] dark:text-[#34D399]">
                {profile.availability}
              </span>
            </div>

            <h1
              id="hero-heading"
              className="text-4xl font-extrabold tracking-tight text-[#0F172A] sm:text-5xl lg:text-[3.35rem] lg:leading-[1.06] dark:text-[#F8FAFC]"
            >
              {profile.fullName}
            </h1>

            <p className="mt-4 font-mono text-sm font-semibold text-[#2563EB] sm:text-base dark:text-[#38BDF8]">
              {profile.headline}
            </p>

            <p className="mt-5 max-w-xl text-base leading-[1.68] text-[#475569] sm:text-[17px] dark:text-[#CBD5E1]">
              {profile.bio}
            </p>

            {/* Primary & Secondary CTAs (Projects, Fiverr Gigs, View CV) */}
            <div className="mt-8 flex flex-wrap items-center gap-3">
              <motion.div whileTap={{ scale: 0.98 }}>
                <Link
                  to="/projects"
                  className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-xl bg-[#2563EB] px-5 text-sm font-semibold text-white shadow-[0_4px_14px_rgba(37,99,235,0.24)] transition-colors hover:bg-[#1D4ED8] dark:bg-[#38BDF8] dark:text-[#0B1120] dark:shadow-none dark:hover:bg-[#7DD3FC]"
                >
                  <span>Explore Projects</span>
                  <ArrowRight className="h-4 w-4" strokeWidth={1.75} aria-hidden="true" />
                </Link>
              </motion.div>

              <motion.div whileTap={{ scale: 0.98 }}>
                <Link
                  to="/gigs"
                  className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-xl border border-[#E2E8F0] bg-white px-4.5 text-sm font-semibold text-[#0F172A] shadow-[0_2px_10px_rgba(15,23,42,0.04)] transition-all hover:border-[#CBD5E1] hover:shadow-[0_6px_20px_rgba(15,23,42,0.08)] dark:border-[#334155] dark:bg-[#1E293B] dark:text-[#F8FAFC] dark:hover:border-[#475569]"
                >
                  <Sparkles className="h-4 w-4 text-[#059669] dark:text-[#34D399]" strokeWidth={1.75} aria-hidden="true" />
                  <span>Explore Fiverr Gigs</span>
                </Link>
              </motion.div>

              <motion.div whileTap={{ scale: 0.98 }}>
                <Link
                  to="/cv"
                  className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-xl border border-[#E2E8F0] bg-white px-4.5 text-sm font-semibold text-[#475569] shadow-[0_2px_10px_rgba(15,23,42,0.03)] transition-all hover:border-[#CBD5E1] hover:text-[#0F172A] dark:border-[#334155] dark:bg-[#1E293B] dark:text-[#CBD5E1] dark:hover:border-[#475569] dark:hover:text-[#F8FAFC]"
                >
                  <FileText className="h-4 w-4" strokeWidth={1.75} aria-hidden="true" />
                  <span>View CV</span>
                </Link>
              </motion.div>
            </div>

            {/* Quick Social & Copy Email Row */}
            <div className="mt-8 flex flex-wrap items-center gap-2 border-t border-[#E2E8F0] pt-6 dark:border-[#334155]">
              <a
                href={profile.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                title={`GitHub (${githubHandle})`}
                aria-label={`GitHub profile: ${githubHandle}`}
                className="inline-flex min-h-[44px] items-center gap-2 rounded-xl border border-[#E2E8F0] bg-white px-3.5 text-sm font-medium text-[#475569] transition-colors hover:border-[#CBD5E1] hover:text-[#0F172A] dark:border-[#334155] dark:bg-[#1E293B] dark:text-[#CBD5E1] dark:hover:border-[#475569] dark:hover:text-[#F8FAFC]"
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
                className="inline-flex min-h-[44px] items-center gap-2 rounded-xl border border-[#E2E8F0] bg-white px-3.5 text-sm font-medium text-[#475569] transition-colors hover:border-[#CBD5E1] hover:text-[#0F172A] dark:border-[#334155] dark:bg-[#1E293B] dark:text-[#CBD5E1] dark:hover:border-[#475569] dark:hover:text-[#F8FAFC]"
              >
                <Linkedin className="h-4 w-4" strokeWidth={1.75} aria-hidden="true" />
                <span>LinkedIn</span>
              </a>

              <button
                type="button"
                onClick={handleCopyEmail}
                title={`Copy ${profile.email}`}
                aria-label={`Copy email address ${profile.email}`}
                className="inline-flex min-h-[44px] items-center gap-2 rounded-xl border border-[#E2E8F0] bg-white px-3.5 text-sm font-medium text-[#475569] transition-colors hover:border-[#2563EB]/40 hover:text-[#2563EB] dark:border-[#334155] dark:bg-[#1E293B] dark:text-[#CBD5E1] dark:hover:border-[#38BDF8]/50 dark:hover:text-[#38BDF8]"
              >
                {copiedEmail ? (
                  <Check className="h-4 w-4 text-[#059669] dark:text-[#34D399]" strokeWidth={2} aria-hidden="true" />
                ) : (
                  <Copy className="h-4 w-4" strokeWidth={1.75} aria-hidden="true" />
                )}
                <span>{copiedEmail ? 'Email Copied' : 'Email (Copy)'}</span>
              </button>

              {profile.fiverrUrl && (
                <a
                  href={profile.fiverrUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  title="Fiverr Profile"
                  className="inline-flex min-h-[44px] items-center gap-1.5 rounded-xl border border-[#059669]/25 bg-[#059669]/10 px-3.5 text-sm font-medium text-[#059669] transition-colors hover:bg-[#059669]/15 dark:border-[#34D399]/30 dark:bg-[#34D399]/10 dark:text-[#34D399]"
                >
                  <span>Fiverr</span>
                  <ExternalLink className="h-3.5 w-3.5" strokeWidth={1.75} aria-hidden="true" />
                </a>
              )}
            </div>
          </motion.div>

          {/* Right Column: 6 cols — Avatar Identity Card + Interactive Terminal */}
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, delay: 0.06, ease: EASE_OUT }}
            className="flex flex-col gap-4 lg:col-span-6"
          >
            {/* Identity Card */}
            <div className="rounded-2xl border border-[#E2E8F0] bg-white p-4 shadow-[0_2px_10px_rgba(15,23,42,0.04)] sm:p-5 dark:border-[#334155] dark:bg-[#1E293B]">
              <div className="flex items-start justify-between gap-4">
                <div className="flex min-w-0 items-center gap-4">
                  <ProfileAvatar
                    profile={profile}
                    className="h-20 w-20 rounded-2xl sm:h-22 sm:w-22"
                    initialsClassName="text-xl"
                  />

                  <div className="min-w-0">
                    <p className="truncate text-base font-bold text-[#0F172A] dark:text-[#F8FAFC]">
                      {profile.fullName}
                    </p>
                    <p className="text-sm text-[#475569] dark:text-[#CBD5E1]">
                      B.Sc. Computer Engineering
                    </p>
                    <div className="mt-1.5 flex items-center gap-1.5 font-mono text-xs text-[#64748B] dark:text-[#94A3B8]">
                      <MapPin className="h-3.5 w-3.5 text-[#2563EB] dark:text-[#38BDF8]" strokeWidth={1.75} aria-hidden="true" />
                      <span>{profile.location}</span>
                    </div>
                  </div>
                </div>

                <span className="hidden shrink-0 items-center gap-1.5 rounded-full border border-[#059669]/25 bg-[#059669]/10 px-2.5 py-1 font-mono text-[11px] font-semibold text-[#059669] sm:inline-flex dark:border-[#34D399]/30 dark:bg-[#34D399]/10 dark:text-[#34D399]">
                  <span className="h-1.5 w-1.5 rounded-full bg-[#059669] dark:bg-[#34D399]" aria-hidden="true" />
                  ONLINE • PROD
                </span>
              </div>

              <div className="mt-4 flex flex-wrap items-center justify-between gap-2 border-t border-[#E2E8F0] pt-3 dark:border-[#334155]">
                <div className="flex flex-wrap items-center gap-1.5 font-mono text-[11px] text-[#475569] dark:text-[#CBD5E1]">
                  <span className="rounded-md border border-[#E2E8F0] bg-[#F8FAFC] px-2 py-0.5 dark:border-[#334155] dark:bg-[#0B1120]">
                    DevOps
                  </span>
                  <span className="rounded-md border border-[#E2E8F0] bg-[#F8FAFC] px-2 py-0.5 dark:border-[#334155] dark:bg-[#0B1120]">
                    Flutter
                  </span>
                  <span className="rounded-md border border-[#E2E8F0] bg-[#F8FAFC] px-2 py-0.5 dark:border-[#334155] dark:bg-[#0B1120]">
                    Full-Stack
                  </span>
                </div>

                <a
                  href="https://wimalasooriya-farms.web.app"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 font-mono text-[11px] text-[#64748B] transition-colors hover:text-[#2563EB] dark:text-[#94A3B8] dark:hover:text-[#38BDF8]"
                >
                  <Globe className="h-3 w-3 text-[#059669] dark:text-[#34D399]" strokeWidth={1.75} aria-hidden="true" />
                  <span>wimalasooriya-farms.web.app</span>
                </a>
              </div>
            </div>

            {/* Interactive Command Terminal */}
            <InteractiveTerminal />
          </motion.div>
        </div>
      </div>
    </section>
  );
}
