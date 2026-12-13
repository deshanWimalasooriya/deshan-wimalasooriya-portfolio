import { useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import {
  AlertCircle,
  Check,
  Clock,
  Copy,
  Github,
  Linkedin,
  Loader2,
  Phone,
  Send,
} from 'lucide-react';
import { useProfile } from '../context/ProfileContext';
import { PROFILE, extractGithubHandle } from '../data/profile';
import {
  ALLOWED_INQUIRY_TYPES,
  submitContactMessage,
  validateContactPayload,
} from '../lib/firebase';
import { createRevealProps } from '../lib/motion';

export default function ContactSection({ preselectedInquiryType, preselectSeq = 0 }) {
  const { profile } = useProfile();
  const githubHandle = extractGithubHandle(profile.githubUrl);
  const telHref = `tel:${profile.phone.replace(/\s+/g, '')}`;
  const [copied, setCopied] = useState(false);
  const copyTimerRef = useRef(null);

  const [formState, setFormState] = useState({
    name: '',
    email: '',
    inquiryType: ALLOWED_INQUIRY_TYPES[0],
    message: '',
    companyWebsite: '', // Honeypot field
  });

  const [touched, setTouched] = useState({});
  const [fieldErrors, setFieldErrors] = useState({});
  const [submitStatus, setSubmitStatus] = useState('idle'); // 'idle' | 'submitting' | 'success' | 'error'
  const [statusMessage, setStatusMessage] = useState('');

  useEffect(() => {
    return () => {
      if (copyTimerRef.current) {
        clearTimeout(copyTimerRef.current);
      }
    };
  }, []);

  // Sync inquiry type when "Request a Custom Quote" is triggered
  useEffect(() => {
    if (
      preselectedInquiryType &&
      ALLOWED_INQUIRY_TYPES.includes(preselectedInquiryType)
    ) {
      setFormState((prev) => ({
        ...prev,
        inquiryType: preselectedInquiryType,
      }));
    }
  }, [preselectedInquiryType, preselectSeq]);

  const scheduleCopiedReset = () => {
    if (copyTimerRef.current) {
      clearTimeout(copyTimerRef.current);
    }
    setCopied(true);
    copyTimerRef.current = setTimeout(() => {
      setCopied(false);
      copyTimerRef.current = null;
    }, 2600);
  };

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(profile.email);
      scheduleCopiedReset();
    } catch {
      // Fallback for restricted clipboard contexts
      const textarea = document.createElement('textarea');
      textarea.value = profile.email;
      textarea.setAttribute('readonly', '');
      textarea.style.position = 'absolute';
      textarea.style.left = '-9999px';
      document.body.appendChild(textarea);
      try {
        textarea.select();
        if (document.execCommand('copy')) {
          scheduleCopiedReset();
        }
      } finally {
        document.body.removeChild(textarea);
      }
    }
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    const nextState = { ...formState, [name]: value };
    setFormState(nextState);

    if (touched[name]) {
      const { errors } = validateContactPayload(nextState);
      setFieldErrors((prev) => ({ ...prev, [name]: errors[name] }));
    }

    if (submitStatus === 'error' || submitStatus === 'success') {
      setSubmitStatus('idle');
      setStatusMessage('');
    }
  };

  const handleBlur = (e) => {
    const { name } = e.target;
    setTouched((prev) => ({ ...prev, [name]: true }));
    const { errors } = validateContactPayload(formState);
    setFieldErrors((prev) => ({ ...prev, [name]: errors[name] }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setTouched({
      name: true,
      email: true,
      inquiryType: true,
      message: true,
    });

    const validation = validateContactPayload(formState);
    if (!validation.isValid && !validation.isSpam) {
      setFieldErrors(validation.errors);
      setSubmitStatus('error');
      setStatusMessage('Please review the highlighted fields before submitting.');
      return;
    }

    setFieldErrors({});
    setSubmitStatus('submitting');
    setStatusMessage('');

    const result = await submitContactMessage(formState);

    if (result.ok) {
      setSubmitStatus('success');
      setStatusMessage(
        'Message received and stored securely. Thank you—I will get back to you shortly.'
      );
      setFormState({
        name: '',
        email: '',
        inquiryType: preselectedInquiryType || ALLOWED_INQUIRY_TYPES[0],
        message: '',
        companyWebsite: '',
      });
      setTouched({});
    } else {
      setSubmitStatus('error');
      if (result.errors) {
        setFieldErrors(result.errors);
      }
      setStatusMessage(result.error || 'Submission failed. Please retry.');
    }
  };

  return (
    <section
      id="contact"
      aria-labelledby="contact-heading"
      className="py-24 md:py-32"
    >
      <div className="mx-auto max-w-[1160px] px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-10">
          {/* Left Column: Direct Details & Copy Email */}
          <motion.div {...createRevealProps(0)} className="lg:col-span-5">
            <p className="font-mono text-xs font-medium tracking-wider text-[#38BDF8] uppercase">
              Direct Inquiry
            </p>
            <h2
              id="contact-heading"
              className="mt-3 text-3xl font-bold tracking-tight text-[#FAFAFA] sm:text-4xl"
            >
              Let&apos;s engineer reliable systems together.
            </h2>

            <p className="mt-4 text-base leading-relaxed text-[#A1A1AA]">
              Whether you are hiring for a DevOps or Software Engineering role, or need a reliable Flutter &amp; Firebase product shipped, reach out directly.
            </p>

            {/* Copy Email Box */}
            <div className="mt-8 rounded-xl border border-[#27272A] bg-[#111113] p-5">
              <span className="font-mono text-xs text-[#8E8E98]">
                DIRECT EMAIL
              </span>
              <div className="mt-2 flex flex-wrap items-center justify-between gap-3">
                <a
                  href={`mailto:${profile.email}`}
                  className="font-mono text-sm font-medium text-[#FAFAFA] break-all transition-colors hover:text-[#38BDF8]"
                >
                  {profile.email}
                </a>

                <motion.button
                  type="button"
                  onClick={handleCopyEmail}
                  whileTap={{ scale: 0.98 }}
                  aria-label="Copy email address to clipboard"
                  className="inline-flex min-h-[44px] items-center gap-2 rounded-md border border-[#27272A] bg-[#09090B] px-3.5 text-xs font-medium text-[#FAFAFA] transition-colors hover:border-[#3F3F46] hover:bg-[#18181B]"
                >
                  {copied ? (
                    <>
                      <Check
                        className="h-4 w-4 text-[#22C55E]"
                        strokeWidth={1.5}
                        aria-hidden="true"
                      />
                      <span className="text-[#22C55E]">Copied!</span>
                    </>
                  ) : (
                    <>
                      <Copy
                        className="h-4 w-4 text-[#A1A1AA]"
                        strokeWidth={1.5}
                        aria-hidden="true"
                      />
                      <span>Copy Email</span>
                    </>
                  )}
                </motion.button>
              </div>

              {/* Accessible live status toast */}
              <div aria-live="polite" className="min-h-[20px] pt-2">
                {copied && (
                  <p className="font-mono text-xs text-[#22C55E]">
                    Copied to clipboard: {profile.email}
                  </p>
                )}
              </div>
            </div>

            {/* Clickable Phone Box */}
            <div className="mt-4 flex items-center justify-between gap-3 rounded-xl border border-[#27272A] bg-[#111113] p-5">
              <div>
                <span className="font-mono text-xs text-[#8E8E98]">
                  DIRECT PHONE
                </span>
                <div className="mt-1.5">
                  <a
                    href={telHref}
                    className="inline-flex items-center gap-2 font-mono text-sm font-medium text-[#FAFAFA] transition-colors hover:text-[#38BDF8]"
                  >
                    <Phone className="h-4 w-4 text-[#38BDF8]" strokeWidth={1.5} aria-hidden="true" />
                    <span>{profile.phone}</span>
                  </a>
                </div>
              </div>
              <a
                href={telHref}
                aria-label={`Call ${profile.phone}`}
                className="inline-flex min-h-[44px] items-center rounded-md border border-[#27272A] bg-[#09090B] px-3.5 text-xs font-medium text-[#FAFAFA] transition-colors hover:border-[#3F3F46] hover:bg-[#18181B]"
              >
                Call Now
              </a>
            </div>

            <div className="mt-4 flex items-center gap-2 text-sm text-[#A1A1AA]">
              <Clock
                className="h-4 w-4 text-[#38BDF8]"
                strokeWidth={1.5}
                aria-hidden="true"
              />
              <span>{PROFILE.responseExpectation}</span>
            </div>

            {/* External Profiles */}
            <div className="mt-8 flex flex-wrap gap-2 border-t border-[#27272A] pt-6">
              <a
                href={profile.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[44px] items-center gap-2 rounded-md border border-[#27272A] bg-[#111113] px-4 text-sm text-[#A1A1AA] transition-colors hover:border-[#3F3F46] hover:bg-[#18181B] hover:text-[#FAFAFA]"
              >
                <Github className="h-4 w-4" strokeWidth={1.5} aria-hidden="true" />
                <span>GitHub ({githubHandle})</span>
              </a>
              <a
                href={profile.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[44px] items-center gap-2 rounded-md border border-[#27272A] bg-[#111113] px-4 text-sm text-[#A1A1AA] transition-colors hover:border-[#3F3F46] hover:bg-[#18181B] hover:text-[#FAFAFA]"
              >
                <Linkedin className="h-4 w-4" strokeWidth={1.5} aria-hidden="true" />
                <span>LinkedIn</span>
              </a>
            </div>
          </motion.div>

          {/* Right Column: Firestore Contact Form */}
          <motion.div {...createRevealProps(1)} className="lg:col-span-7">
            <form
              onSubmit={handleSubmit}
              noValidate
              className="rounded-xl border border-[#27272A] bg-[#111113] p-6 md:p-8"
            >
              {/* Hidden Honeypot Input for Bot Prevention */}
              <div className="sr-only" aria-hidden="true">
                <label htmlFor="companyWebsite">Company Website</label>
                <input
                  id="companyWebsite"
                  name="companyWebsite"
                  type="text"
                  tabIndex={-1}
                  autoComplete="off"
                  value={formState.companyWebsite}
                  onChange={handleChange}
                />
              </div>

              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                {/* Full Name */}
                <div>
                  <label
                    htmlFor="contact-name"
                    className="block text-sm font-medium text-[#FAFAFA]"
                  >
                    Full Name <span className="text-[#38BDF8]">*</span>
                  </label>
                  <input
                    id="contact-name"
                    name="name"
                    type="text"
                    required
                    autoComplete="name"
                    placeholder="Alex Perera"
                    value={formState.name}
                    onChange={handleChange}
                    onBlur={handleBlur}
                    aria-invalid={Boolean(fieldErrors.name)}
                    aria-describedby={
                      fieldErrors.name ? 'contact-name-error' : undefined
                    }
                    className={`mt-2 min-h-[44px] w-full rounded-md border bg-[#09090B] px-3.5 text-sm text-[#FAFAFA] placeholder-[#71717A] transition-colors focus:outline-none ${
                      fieldErrors.name
                        ? 'border-red-500/80 focus:border-red-400'
                        : 'border-[#27272A] focus:border-[#38BDF8]'
                    }`}
                  />
                  {fieldErrors.name && (
                    <p
                      id="contact-name-error"
                      role="alert"
                      className="mt-1.5 text-xs text-red-400"
                    >
                      {fieldErrors.name}
                    </p>
                  )}
                </div>

                {/* Email Address */}
                <div>
                  <label
                    htmlFor="contact-email"
                    className="block text-sm font-medium text-[#FAFAFA]"
                  >
                    Email Address <span className="text-[#38BDF8]">*</span>
                  </label>
                  <input
                    id="contact-email"
                    name="email"
                    type="email"
                    required
                    autoComplete="email"
                    placeholder="alex@company.com"
                    value={formState.email}
                    onChange={handleChange}
                    onBlur={handleBlur}
                    aria-invalid={Boolean(fieldErrors.email)}
                    aria-describedby={
                      fieldErrors.email ? 'contact-email-error' : undefined
                    }
                    className={`mt-2 min-h-[44px] w-full rounded-md border bg-[#09090B] px-3.5 text-sm text-[#FAFAFA] placeholder-[#71717A] transition-colors focus:outline-none ${
                      fieldErrors.email
                        ? 'border-red-500/80 focus:border-red-400'
                        : 'border-[#27272A] focus:border-[#38BDF8]'
                    }`}
                  />
                  {fieldErrors.email && (
                    <p
                      id="contact-email-error"
                      role="alert"
                      className="mt-1.5 text-xs text-red-400"
                    >
                      {fieldErrors.email}
                    </p>
                  )}
                </div>
              </div>

              {/* Inquiry Type */}
              <div className="mt-5">
                <label
                  htmlFor="contact-inquiry-type"
                  className="block text-sm font-medium text-[#FAFAFA]"
                >
                  Inquiry Type <span className="text-[#38BDF8]">*</span>
                </label>
                <select
                  id="contact-inquiry-type"
                  name="inquiryType"
                  value={formState.inquiryType}
                  onChange={handleChange}
                  onBlur={handleBlur}
                  className="mt-2 min-h-[44px] w-full rounded-md border border-[#27272A] bg-[#09090B] px-3.5 text-sm text-[#FAFAFA] transition-colors focus:border-[#38BDF8] focus:outline-none"
                >
                  {ALLOWED_INQUIRY_TYPES.map((type) => (
                    <option key={type} value={type}>
                      {type}
                    </option>
                  ))}
                </select>
              </div>

              {/* Message */}
              <div className="mt-5">
                <div className="flex items-center justify-between">
                  <label
                    htmlFor="contact-message"
                    className="block text-sm font-medium text-[#FAFAFA]"
                  >
                    Message <span className="text-[#38BDF8]">*</span>
                  </label>
                  <span className="font-mono text-xs text-[#8E8E98]">
                    {formState.message.trim().length}/3000
                  </span>
                </div>
                <textarea
                  id="contact-message"
                  name="message"
                  rows={5}
                  required
                  placeholder="Share role details, project scope, timeline, or technical requirements..."
                  value={formState.message}
                  onChange={handleChange}
                  onBlur={handleBlur}
                  aria-invalid={Boolean(fieldErrors.message)}
                  aria-describedby={
                    fieldErrors.message ? 'contact-message-error' : undefined
                  }
                  className={`mt-2 w-full rounded-md border bg-[#09090B] p-3.5 text-sm leading-relaxed text-[#FAFAFA] placeholder-[#71717A] transition-colors focus:outline-none ${
                    fieldErrors.message
                      ? 'border-red-500/80 focus:border-red-400'
                      : 'border-[#27272A] focus:border-[#38BDF8]'
                  }`}
                />
                {fieldErrors.message && (
                  <p
                    id="contact-message-error"
                    role="alert"
                    className="mt-1.5 text-xs text-red-400"
                  >
                    {fieldErrors.message}
                  </p>
                )}
              </div>

              {/* Status Feedback Banner */}
              <div aria-live="polite" className="mt-5">
                {submitStatus === 'success' && (
                  <div className="flex items-start gap-2.5 rounded-md border border-[#22C55E]/40 bg-[#09090B] p-3.5 text-sm text-[#FAFAFA]">
                    <Check
                      className="mt-0.5 h-4 w-4 shrink-0 text-[#22C55E]"
                      strokeWidth={1.5}
                      aria-hidden="true"
                    />
                    <span>{statusMessage}</span>
                  </div>
                )}

                {submitStatus === 'error' && statusMessage && (
                  <div className="flex items-start gap-2.5 rounded-md border border-red-500/40 bg-[#09090B] p-3.5 text-sm text-red-300">
                    <AlertCircle
                      className="mt-0.5 h-4 w-4 shrink-0 text-red-400"
                      strokeWidth={1.5}
                      aria-hidden="true"
                    />
                    <span>{statusMessage}</span>
                  </div>
                )}
              </div>

              {/* Submit Action */}
              <div className="mt-6 flex flex-wrap items-center justify-between gap-4">
                <p className="font-mono text-xs text-[#8E8E98]">
                  Stored via Cloud Firestore • Validation enforced
                </p>

                <motion.button
                  type="submit"
                  disabled={submitStatus === 'submitting'}
                  whileTap={{ scale: 0.98 }}
                  className="inline-flex min-h-[44px] min-w-[164px] items-center justify-center gap-2 rounded-md bg-[#FAFAFA] px-5 text-sm font-semibold text-[#09090B] transition-colors hover:bg-[#E4E4E7] disabled:cursor-not-allowed disabled:opacity-60"
                >
                  {submitStatus === 'submitting' ? (
                    <>
                      <Loader2
                        className="h-4 w-4 animate-spin"
                        strokeWidth={1.5}
                        aria-hidden="true"
                      />
                      <span>Sending...</span>
                    </>
                  ) : submitStatus === 'success' ? (
                    <>
                      <Check className="h-4 w-4" strokeWidth={1.5} aria-hidden="true" />
                      <span>Message Sent ✓</span>
                    </>
                  ) : submitStatus === 'error' ? (
                    <>
                      <Send className="h-4 w-4" strokeWidth={1.5} aria-hidden="true" />
                      <span>Retry Submission</span>
                    </>
                  ) : (
                    <>
                      <Send className="h-4 w-4" strokeWidth={1.5} aria-hidden="true" />
                      <span>Send Message</span>
                    </>
                  )}
                </motion.button>
              </div>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
