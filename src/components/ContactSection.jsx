import { useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import {
  AlertCircle,
  Briefcase,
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
import { useToast } from '../context/ToastContext';
import { PROFILE, extractGithubHandle } from '../data/profile';
import {
  ALLOWED_INQUIRY_TYPES,
  submitContactMessage,
  validateContactPayload,
} from '../lib/firebase';
import { createRevealProps } from '../lib/motion';

export default function ContactSection({
  preselectedInquiryType,
  preselectedService = '',
  preselectSeq = 0,
}) {
  const { profile } = useProfile();
  const { showToast } = useToast();
  const githubHandle = extractGithubHandle(profile.githubUrl);
  const telHref = `tel:${profile.phone.replace(/\s+/g, '')}`;

  const [copied, setCopied] = useState(false);
  const [highlightForm, setHighlightForm] = useState(false);
  const copyTimerRef = useRef(null);
  const highlightTimerRef = useRef(null);
  const nameInputRef = useRef(null);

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
      if (copyTimerRef.current) clearTimeout(copyTimerRef.current);
      if (highlightTimerRef.current) clearTimeout(highlightTimerRef.current);
    };
  }, []);

  // Sync inquiry type and briefly highlight the form when triggered from Services
  useEffect(() => {
    if (
      preselectSeq > 0 &&
      preselectedInquiryType &&
      ALLOWED_INQUIRY_TYPES.includes(preselectedInquiryType)
    ) {
      setFormState((prev) => ({
        ...prev,
        inquiryType: preselectedInquiryType,
        message:
          !prev.message && preselectedService
            ? `Hi Deshan, I would like a custom quote for: ${preselectedService}.`
            : prev.message,
      }));

      setHighlightForm(true);
      if (highlightTimerRef.current) clearTimeout(highlightTimerRef.current);
      highlightTimerRef.current = setTimeout(() => {
        setHighlightForm(false);
        highlightTimerRef.current = null;
      }, 1500);

      const focusTimer = setTimeout(() => {
        nameInputRef.current?.focus({ preventScroll: true });
      }, 350);

      return () => clearTimeout(focusTimer);
    }
  }, [preselectedInquiryType, preselectedService, preselectSeq]);

  const scheduleCopiedReset = () => {
    if (copyTimerRef.current) {
      clearTimeout(copyTimerRef.current);
    }
    setCopied(true);
    showToast('Email copied!', 'success');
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
      showToast('Message sent to Deshan!', 'success');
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
      className="py-20 md:py-28"
    >
      <div className="mx-auto max-w-[1160px] px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-10">
          {/* Left Column: Direct Details & Copy Email */}
          <motion.div {...createRevealProps(0)} className="lg:col-span-5">
            <p className="font-mono text-xs font-semibold tracking-wider text-[#2563EB] uppercase dark:text-[#38BDF8]">
              Direct Inquiry
            </p>
            <h2
              id="contact-heading"
              className="mt-3 text-3xl font-bold tracking-tight text-[#0F172A] sm:text-4xl dark:text-[#F8FAFC]"
            >
              Let&apos;s engineer reliable systems together.
            </h2>

            <p className="mt-4 text-base leading-[1.65] text-[#475569] dark:text-[#CBD5E1]">
              Whether you are hiring for a DevOps or Software Engineering role, or need a reliable Flutter &amp; Firebase product shipped, reach out directly.
            </p>

            {/* Copy Email Box */}
            <div className="mt-8 rounded-2xl border border-[#E2E8F0] bg-white p-5 shadow-[0_2px_10px_rgba(15,23,42,0.04)] dark:border-[#334155] dark:bg-[#1E293B]">
              <span className="font-mono text-xs font-semibold text-[#64748B] dark:text-[#94A3B8]">
                DIRECT EMAIL
              </span>
              <div className="mt-2 flex flex-wrap items-center justify-between gap-3">
                <a
                  href={`mailto:${profile.email}`}
                  className="font-mono text-sm font-medium text-[#0F172A] break-all transition-colors hover:text-[#2563EB] dark:text-[#F8FAFC] dark:hover:text-[#38BDF8]"
                >
                  {profile.email}
                </a>

                <motion.button
                  type="button"
                  onClick={handleCopyEmail}
                  whileTap={{ scale: 0.98 }}
                  aria-label="Copy email address to clipboard"
                  className="inline-flex min-h-[44px] items-center gap-2 rounded-lg border border-[#E2E8F0] bg-[#F8FAFC] px-3.5 text-xs font-semibold text-[#0F172A] transition-colors hover:border-[#CBD5E1] hover:bg-white dark:border-[#334155] dark:bg-[#0F172A] dark:text-[#F8FAFC] dark:hover:border-[#475569]"
                >
                  {copied ? (
                    <>
                      <Check
                        className="h-4 w-4 text-[#059669] dark:text-[#34D399]"
                        strokeWidth={2}
                        aria-hidden="true"
                      />
                      <span className="text-[#059669] dark:text-[#34D399]">Copied!</span>
                    </>
                  ) : (
                    <>
                      <Copy
                        className="h-4 w-4 text-[#475569] dark:text-[#94A3B8]"
                        strokeWidth={1.75}
                        aria-hidden="true"
                      />
                      <span>Copy Email</span>
                    </>
                  )}
                </motion.button>
              </div>

              <div aria-live="polite" className="min-h-[20px] pt-2">
                {copied && (
                  <p className="font-mono text-xs text-[#059669] dark:text-[#34D399]">
                    Copied to clipboard: {profile.email}
                  </p>
                )}
              </div>
            </div>

            {/* Clickable Phone Box */}
            <div className="mt-4 flex items-center justify-between gap-3 rounded-2xl border border-[#E2E8F0] bg-white p-5 shadow-[0_2px_10px_rgba(15,23,42,0.04)] dark:border-[#334155] dark:bg-[#1E293B]">
              <div>
                <span className="font-mono text-xs font-semibold text-[#64748B] dark:text-[#94A3B8]">
                  DIRECT PHONE
                </span>
                <div className="mt-1.5">
                  <a
                    href={telHref}
                    className="inline-flex items-center gap-2 font-mono text-sm font-medium text-[#0F172A] transition-colors hover:text-[#2563EB] dark:text-[#F8FAFC] dark:hover:text-[#38BDF8]"
                  >
                    <Phone className="h-4 w-4 text-[#2563EB] dark:text-[#38BDF8]" strokeWidth={1.75} aria-hidden="true" />
                    <span>{profile.phone}</span>
                  </a>
                </div>
              </div>
              <a
                href={telHref}
                aria-label={`Call ${profile.phone}`}
                className="inline-flex min-h-[44px] items-center rounded-lg border border-[#E2E8F0] bg-[#F8FAFC] px-3.5 text-xs font-semibold text-[#0F172A] transition-colors hover:border-[#CBD5E1] hover:bg-white dark:border-[#334155] dark:bg-[#0F172A] dark:text-[#F8FAFC] dark:hover:border-[#475569]"
              >
                Call Now
              </a>
            </div>

            <div className="mt-4 flex items-center gap-2 text-sm text-[#475569] dark:text-[#CBD5E1]">
              <Clock
                className="h-4 w-4 text-[#2563EB] dark:text-[#38BDF8]"
                strokeWidth={1.75}
                aria-hidden="true"
              />
              <span>{PROFILE.responseExpectation}</span>
            </div>

            {/* External Profiles */}
            <div className="mt-8 flex flex-wrap gap-2 border-t border-[#E2E8F0] pt-6 dark:border-[#334155]">
              <a
                href={profile.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[44px] items-center gap-2 rounded-lg border border-[#E2E8F0] bg-white px-4 text-sm font-medium text-[#475569] shadow-[0_1px_3px_rgba(15,23,42,0.04)] transition-colors hover:border-[#CBD5E1] hover:text-[#0F172A] dark:border-[#334155] dark:bg-[#1E293B] dark:text-[#CBD5E1] dark:hover:border-[#475569] dark:hover:text-[#F8FAFC]"
              >
                <Github className="h-4 w-4" strokeWidth={1.75} aria-hidden="true" />
                <span>GitHub ({githubHandle})</span>
              </a>
              <a
                href={profile.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[44px] items-center gap-2 rounded-lg border border-[#E2E8F0] bg-white px-4 text-sm font-medium text-[#475569] shadow-[0_1px_3px_rgba(15,23,42,0.04)] transition-colors hover:border-[#CBD5E1] hover:text-[#0F172A] dark:border-[#334155] dark:bg-[#1E293B] dark:text-[#CBD5E1] dark:hover:border-[#475569] dark:hover:text-[#F8FAFC]"
              >
                <Linkedin className="h-4 w-4" strokeWidth={1.75} aria-hidden="true" />
                <span>LinkedIn</span>
              </a>
              {profile.fiverrUrl && (
                <a
                  href={profile.fiverrUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[44px] items-center gap-2 rounded-lg border border-[#E2E8F0] bg-white px-4 text-sm font-medium text-[#475569] shadow-[0_1px_3px_rgba(15,23,42,0.04)] transition-colors hover:border-[#059669] hover:text-[#059669] dark:border-[#334155] dark:bg-[#1E293B] dark:text-[#CBD5E1] dark:hover:border-[#34D399] dark:hover:text-[#34D399]"
                >
                  <Briefcase className="h-4 w-4" strokeWidth={1.75} aria-hidden="true" />
                  <span>Fiverr</span>
                </a>
              )}
            </div>
          </motion.div>

          {/* Right Column: Firestore Contact Form */}
          <motion.div {...createRevealProps(1)} className="lg:col-span-7">
            <form
              onSubmit={handleSubmit}
              noValidate
              className={`rounded-2xl border bg-white p-6 shadow-[0_2px_10px_rgba(15,23,42,0.04)] transition-all duration-300 md:p-8 dark:bg-[#1E293B] dark:shadow-none ${
                highlightForm
                  ? 'border-[#2563EB] ring-2 ring-[#2563EB]/30 dark:border-[#38BDF8] dark:ring-[#38BDF8]/30'
                  : 'border-[#E2E8F0] dark:border-[#334155]'
              }`}
            >
              {/* Hidden Honeypot Input */}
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
                    className="block text-sm font-semibold text-[#0F172A] dark:text-[#F8FAFC]"
                  >
                    Full Name <span className="text-[#2563EB] dark:text-[#38BDF8]">*</span>
                  </label>
                  <input
                    ref={nameInputRef}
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
                    className={`mt-2 min-h-[44px] w-full rounded-lg border bg-[#F8FAFC] px-3.5 text-sm text-[#0F172A] placeholder-[#64748B] transition-colors focus:outline-none dark:bg-[#0F172A] dark:text-[#F8FAFC] dark:placeholder-[#64748B] ${
                      fieldErrors.name
                        ? 'border-red-500 focus:border-red-500'
                        : 'border-[#E2E8F0] focus:border-[#2563EB] dark:border-[#334155] dark:focus:border-[#38BDF8]'
                    }`}
                  />
                  {fieldErrors.name && (
                    <p
                      id="contact-name-error"
                      role="alert"
                      className="mt-1.5 text-xs text-red-600 dark:text-red-400"
                    >
                      {fieldErrors.name}
                    </p>
                  )}
                </div>

                {/* Email Address */}
                <div>
                  <label
                    htmlFor="contact-email"
                    className="block text-sm font-semibold text-[#0F172A] dark:text-[#F8FAFC]"
                  >
                    Email Address <span className="text-[#2563EB] dark:text-[#38BDF8]">*</span>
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
                    className={`mt-2 min-h-[44px] w-full rounded-lg border bg-[#F8FAFC] px-3.5 text-sm text-[#0F172A] placeholder-[#64748B] transition-colors focus:outline-none dark:bg-[#0F172A] dark:text-[#F8FAFC] dark:placeholder-[#64748B] ${
                      fieldErrors.email
                        ? 'border-red-500 focus:border-red-500'
                        : 'border-[#E2E8F0] focus:border-[#2563EB] dark:border-[#334155] dark:focus:border-[#38BDF8]'
                    }`}
                  />
                  {fieldErrors.email && (
                    <p
                      id="contact-email-error"
                      role="alert"
                      className="mt-1.5 text-xs text-red-600 dark:text-red-400"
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
                  className="block text-sm font-semibold text-[#0F172A] dark:text-[#F8FAFC]"
                >
                  Inquiry Type <span className="text-[#2563EB] dark:text-[#38BDF8]">*</span>
                </label>
                <select
                  id="contact-inquiry-type"
                  name="inquiryType"
                  value={formState.inquiryType}
                  onChange={handleChange}
                  onBlur={handleBlur}
                  className="mt-2 min-h-[44px] w-full rounded-lg border border-[#E2E8F0] bg-[#F8FAFC] px-3.5 text-sm text-[#0F172A] transition-colors focus:border-[#2563EB] focus:outline-none dark:border-[#334155] dark:bg-[#0F172A] dark:text-[#F8FAFC] dark:focus:border-[#38BDF8]"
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
                    className="block text-sm font-semibold text-[#0F172A] dark:text-[#F8FAFC]"
                  >
                    Message <span className="text-[#2563EB] dark:text-[#38BDF8]">*</span>
                  </label>
                  <span className="font-mono text-xs text-[#64748B] dark:text-[#94A3B8]">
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
                  className={`mt-2 w-full rounded-lg border bg-[#F8FAFC] p-3.5 text-sm leading-[1.65] text-[#0F172A] placeholder-[#64748B] transition-colors focus:outline-none dark:bg-[#0F172A] dark:text-[#F8FAFC] dark:placeholder-[#64748B] ${
                    fieldErrors.message
                      ? 'border-red-500 focus:border-red-500'
                      : 'border-[#E2E8F0] focus:border-[#2563EB] dark:border-[#334155] dark:focus:border-[#38BDF8]'
                  }`}
                />
                {fieldErrors.message && (
                  <p
                    id="contact-message-error"
                    role="alert"
                    className="mt-1.5 text-xs text-red-600 dark:text-red-400"
                  >
                    {fieldErrors.message}
                  </p>
                )}
              </div>

              {/* Status Feedback Banner */}
              <div aria-live="polite" className="mt-5">
                {submitStatus === 'success' && (
                  <div className="flex items-start gap-2.5 rounded-lg border border-[#059669]/35 bg-[#ECFDF5] p-3.5 text-sm text-[#065F46] dark:border-[#34D399]/35 dark:bg-[#064E3B]/40 dark:text-[#D1FAE5]">
                    <Check
                      className="mt-0.5 h-4 w-4 shrink-0 text-[#059669] dark:text-[#34D399]"
                      strokeWidth={2}
                      aria-hidden="true"
                    />
                    <span>{statusMessage}</span>
                  </div>
                )}

                {submitStatus === 'error' && statusMessage && (
                  <div className="flex items-start gap-2.5 rounded-lg border border-red-500/40 bg-red-50 p-3.5 text-sm text-red-700 dark:bg-red-950/40 dark:text-red-300">
                    <AlertCircle
                      className="mt-0.5 h-4 w-4 shrink-0 text-red-600 dark:text-red-400"
                      strokeWidth={1.75}
                      aria-hidden="true"
                    />
                    <span>{statusMessage}</span>
                  </div>
                )}
              </div>

              {/* Submit Action */}
              <div className="mt-6 flex flex-wrap items-center justify-between gap-4">
                <p className="font-mono text-xs text-[#64748B] dark:text-[#94A3B8]">
                  Stored via Cloud Firestore • Validation enforced
                </p>

                <motion.button
                  type="submit"
                  disabled={submitStatus === 'submitting'}
                  whileTap={{ scale: 0.98 }}
                  className="inline-flex min-h-[44px] min-w-[168px] items-center justify-center gap-2 rounded-lg bg-[#2563EB] px-5 text-sm font-semibold text-white shadow-[0_4px_14px_rgba(37,99,235,0.24)] transition-colors hover:bg-[#1D4ED8] disabled:cursor-not-allowed disabled:opacity-60 dark:bg-[#38BDF8] dark:text-[#0F172A] dark:shadow-none dark:hover:bg-[#7DD3FC]"
                >
                  {submitStatus === 'submitting' ? (
                    <>
                      <Loader2
                        className="h-4 w-4 animate-spin"
                        strokeWidth={1.75}
                        aria-hidden="true"
                      />
                      <span>Sending...</span>
                    </>
                  ) : submitStatus === 'success' ? (
                    <>
                      <Check className="h-4 w-4" strokeWidth={2} aria-hidden="true" />
                      <span>Message Sent ✓</span>
                    </>
                  ) : submitStatus === 'error' ? (
                    <>
                      <Send className="h-4 w-4" strokeWidth={1.75} aria-hidden="true" />
                      <span>Retry Submission</span>
                    </>
                  ) : (
                    <>
                      <Send className="h-4 w-4" strokeWidth={1.75} aria-hidden="true" />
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
