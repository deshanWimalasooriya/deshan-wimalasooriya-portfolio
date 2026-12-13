import { motion } from 'framer-motion';
import {
  ArrowRight,
  Download,
  Github,
  Linkedin,
  Mail,
  MapPin,
  Phone,
  Terminal,
} from 'lucide-react';
import { Link } from 'react-router-dom';
import { useProfile } from '../context/ProfileContext';
import { PROFILE, extractGithubHandle } from '../data/profile';
import { EASE_OUT } from '../lib/motion';

export default function Hero() {
  const { profile } = useProfile();
  const githubHandle = extractGithubHandle(profile.githubUrl);
  const telHref = `tel:${profile.phone.replace(/\s+/g, '')}`;

  const scrollToProjects = (e) => {
    e.preventDefault();
    document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section
      id="home"
      aria-labelledby="hero-heading"
      className="border-b border-[#27272A] pt-14 pb-24 md:pt-20 md:pb-32"
    >
      <div className="mx-auto max-w-[1160px] px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-start gap-12 lg:grid-cols-12 lg:gap-10">
          {/* Left Column: 7 cols */}
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, ease: EASE_OUT }}
            className="lg:col-span-7"
          >
            {/* Availability Pill */}
            <div className="mb-6 inline-flex min-h-[36px] items-center gap-2.5 rounded-full border border-[#27272A] bg-[#111113] px-3.5 py-1.5">
              <span
                className="h-1.5 w-1.5 rounded-full bg-[#22C55E]"
                aria-hidden="true"
              />
              <span className="font-mono text-xs text-[#A1A1AA]">
                {profile.availability}
              </span>
            </div>

            <h1
              id="hero-heading"
              className="text-4xl font-bold tracking-tight text-[#FAFAFA] sm:text-5xl lg:text-[3.5rem] lg:leading-[1.08]"
            >
              {profile.fullName}
            </h1>

            <p className="mt-4 font-mono text-sm font-medium text-[#38BDF8] sm:text-base">
              {profile.headline}
            </p>

            <p className="mt-6 max-w-2xl text-base leading-relaxed text-[#A1A1AA] sm:text-lg">
              {PROFILE.valueProposition}
            </p>

            {/* Primary & Secondary CTAs (Hick's Law: max 2 side-by-side) */}
            <div className="mt-8 flex flex-wrap items-center gap-3">
              <motion.a
                href="#projects"
                onClick={scrollToProjects}
                whileTap={{ scale: 0.98 }}
                className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-md bg-[#FAFAFA] px-5 text-sm font-semibold text-[#09090B] transition-colors hover:bg-[#E4E4E7]"
              >
                <span>Explore My Systems</span>
                <ArrowRight className="h-4 w-4" strokeWidth={1.5} aria-hidden="true" />
              </motion.a>

              <motion.div whileTap={{ scale: 0.98 }}>
                <Link
                  to="/cv"
                  className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-md border border-[#27272A] bg-[#111113] px-5 text-sm font-medium text-[#FAFAFA] transition-colors hover:border-[#3F3F46] hover:bg-[#18181B]"
                >
                  <Download className="h-4 w-4 text-[#A1A1AA]" strokeWidth={1.5} aria-hidden="true" />
                  <span>Download CV</span>
                </Link>
              </motion.div>
            </div>

            {/* Minimal Social & Contact Row with explicit labels (Recognition Rather Than Recall) */}
            <div className="mt-8 flex flex-wrap items-center gap-2 border-t border-[#27272A] pt-6">
              <a
                href={profile.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                title={`GitHub (${githubHandle})`}
                aria-label={`GitHub profile: ${githubHandle}`}
                className="inline-flex min-h-[44px] items-center gap-2 rounded-md border border-transparent px-3 text-sm text-[#A1A1AA] transition-colors hover:border-[#27272A] hover:bg-[#111113] hover:text-[#FAFAFA]"
              >
                <Github className="h-4 w-4" strokeWidth={1.5} aria-hidden="true" />
                <span>GitHub</span>
                <span className="font-mono text-xs text-[#8E8E98]">
                  /{githubHandle}
                </span>
              </a>

              <a
                href={profile.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                title={`LinkedIn (${profile.fullName})`}
                aria-label={`LinkedIn profile: ${profile.fullName}`}
                className="inline-flex min-h-[44px] items-center gap-2 rounded-md border border-transparent px-3 text-sm text-[#A1A1AA] transition-colors hover:border-[#27272A] hover:bg-[#111113] hover:text-[#FAFAFA]"
              >
                <Linkedin className="h-4 w-4" strokeWidth={1.5} aria-hidden="true" />
                <span>LinkedIn</span>
              </a>

              <a
                href={`mailto:${profile.email}`}
                title={`Email (${profile.email})`}
                aria-label={`Send email to ${profile.email}`}
                className="inline-flex min-h-[44px] items-center gap-2 rounded-md border border-transparent px-3 text-sm text-[#A1A1AA] transition-colors hover:border-[#27272A] hover:bg-[#111113] hover:text-[#FAFAFA]"
              >
                <Mail className="h-4 w-4" strokeWidth={1.5} aria-hidden="true" />
                <span>Email</span>
              </a>

              <a
                href={telHref}
                title={`Call ${profile.phone}`}
                aria-label={`Call ${profile.phone}`}
                className="inline-flex min-h-[44px] items-center gap-2 rounded-md border border-transparent px-3 text-sm text-[#A1A1AA] transition-colors hover:border-[#27272A] hover:bg-[#111113] hover:text-[#FAFAFA]"
              >
                <Phone className="h-4 w-4" strokeWidth={1.5} aria-hidden="true" />
                <span className="font-mono text-xs">{profile.phone}</span>
              </a>
            </div>
          </motion.div>

          {/* Right Column: 5 cols — Monochrome Profile Frame + system-status.json */}
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.42, delay: 0.06, ease: EASE_OUT }}
            className="flex flex-col gap-4 lg:col-span-5"
          >
            {/* Monochrome Portrait / Engineering Identity Frame */}
            <div className="flex items-center gap-4 rounded-xl border border-[#27272A] bg-[#111113] p-5">
              <div
                className="flex h-20 w-20 shrink-0 items-center justify-center rounded-lg border border-[#27272A] bg-[#09090B] font-mono text-2xl font-semibold tracking-tighter text-[#FAFAFA]"
                role="img"
                aria-label={`Monochrome engineering emblem for ${profile.fullName}`}
              >
                DW
              </div>
              <div className="min-w-0">
                <div className="flex items-center gap-2">
                  <p className="truncate text-base font-semibold text-[#FAFAFA]">
                    {profile.fullName}
                  </p>
                </div>
                <p className="mt-0.5 text-sm text-[#A1A1AA]">
                  B.Sc. Computer Engineering
                </p>
                <div className="mt-2 flex items-center gap-1.5 font-mono text-xs text-[#8E8E98]">
                  <MapPin className="h-3.5 w-3.5 text-[#38BDF8]" strokeWidth={1.5} aria-hidden="true" />
                  <span>{profile.location}</span>
                </div>
              </div>
            </div>

            {/* Matte Terminal Card: system-status.json */}
            <div className="overflow-hidden rounded-xl border border-[#27272A] bg-[#111113]">
              <div className="flex items-center justify-between border-b border-[#27272A] bg-[#09090B]/60 px-4 py-2.5">
                <div className="flex items-center gap-2">
                  <Terminal className="h-3.5 w-3.5 text-[#38BDF8]" strokeWidth={1.5} aria-hidden="true" />
                  <span className="font-mono text-xs font-medium text-[#A1A1AA]">
                    system-status.json
                  </span>
                </div>
                <span className="inline-flex items-center gap-1.5 font-mono text-[11px] text-[#A1A1AA]">
                  <span className="h-1.5 w-1.5 rounded-full bg-[#22C55E]" aria-hidden="true" />
                  LIVE
                </span>
              </div>

              <pre className="overflow-x-auto p-5 font-mono text-[13px] leading-6 text-[#A1A1AA]">
                <code>
                  <span className="text-[#8E8E98]">{'{'}</span>
                  {'\n'}
                  {'  '}
                  <span className="text-[#38BDF8]">&quot;location&quot;</span>
                  <span className="text-[#8E8E98]">: </span>
                  <span className="text-[#FAFAFA]">&quot;{profile.location}&quot;</span>
                  <span className="text-[#8E8E98]">,</span>
                  {'\n'}
                  {'  '}
                  <span className="text-[#38BDF8]">&quot;focus&quot;</span>
                  <span className="text-[#8E8E98]">: [</span>
                  {PROFILE.systemStatus.focus.map((item, idx) => (
                    <span key={item}>
                      <span className="text-[#FAFAFA]">&quot;{item}&quot;</span>
                      {idx < PROFILE.systemStatus.focus.length - 1 && (
                        <span className="text-[#8E8E98]">, </span>
                      )}
                    </span>
                  ))}
                  <span className="text-[#8E8E98]">],</span>
                  {'\n'}
                  {'  '}
                  <span className="text-[#38BDF8]">&quot;live_production&quot;</span>
                  <span className="text-[#8E8E98]">: {'{'}</span>
                  {'\n'}
                  {'    '}
                  <span className="text-[#38BDF8]">&quot;url&quot;</span>
                  <span className="text-[#8E8E98]">: </span>
                  <a
                    href={`https://${PROFILE.systemStatus.live_production.url}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-[#FAFAFA] underline decoration-[#3F3F46] underline-offset-4 transition-colors hover:text-[#38BDF8] hover:decoration-[#38BDF8]"
                  >
                    &quot;{PROFILE.systemStatus.live_production.url}&quot;
                  </a>
                  <span className="text-[#8E8E98]">,</span>
                  {'\n'}
                  {'    '}
                  <span className="text-[#38BDF8]">&quot;status&quot;</span>
                  <span className="text-[#8E8E98]">: </span>
                  <span className="text-[#22C55E]">
                    &quot;{PROFILE.systemStatus.live_production.status}&quot;
                  </span>
                  {'\n'}
                  {'  '}
                  <span className="text-[#8E8E98]">{'}'},</span>
                  {'\n'}
                  {'  '}
                  <span className="text-[#38BDF8]">&quot;current_build&quot;</span>
                  <span className="text-[#8E8E98]">: </span>
                  <span className="text-[#FAFAFA]">
                    &quot;{PROFILE.systemStatus.current_build}&quot;
                  </span>
                  {'\n'}
                  <span className="text-[#8E8E98]">{'}'}</span>
                </code>
              </pre>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
