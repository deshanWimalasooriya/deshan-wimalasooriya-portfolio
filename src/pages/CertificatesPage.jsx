import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Award, Calendar, ExternalLink, Eye, ShieldCheck, X } from 'lucide-react';
import PageSEO from '../components/PageSEO';
import { usePortfolioData } from '../context/PortfolioDataContext';
import { getPrimaryImage } from '../lib/media';
import { EASE_OUT, PAGE_TRANSITION } from '../lib/motion';

function CertificateThumbnail({ cert, onInspect }) {
  const [imgFailed, setImgFailed] = useState(false);
  const imageUrl = getPrimaryImage(cert);

  useEffect(() => {
    setImgFailed(false);
  }, [imageUrl]);

  return (
    <button
      type="button"
      onClick={() => onInspect(cert)}
      aria-label={`Preview certificate: ${cert.title}`}
      className="group relative block aspect-[16/11] w-full overflow-hidden border-b border-[#E2E8F0] bg-[#F8FAFC] text-left dark:border-[#334155] dark:bg-[#0B1120]"
    >
      {imageUrl && !imgFailed ? (
        <div className="flex h-full w-full items-center justify-center p-3">
          <img
            src={imageUrl}
            alt={cert.title}
            loading="lazy"
            referrerPolicy="no-referrer"
            onError={() => setImgFailed(true)}
            className="h-full w-full object-contain transition-transform duration-300 group-hover:scale-[1.02]"
          />
        </div>
      ) : (
        <div className="flex h-full flex-col justify-between bg-gradient-to-br from-[#FFFBEB] via-[#F8FAFC] to-[#EFF6FF] p-5 dark:from-[#78350F]/25 dark:via-[#0F172A] dark:to-[#1E3A8A]/25">
          <div className="flex items-center justify-between">
            <span className="rounded-md border border-[#D97706]/30 bg-white/90 px-2.5 py-0.5 font-mono text-[11px] font-semibold text-[#D97706] dark:bg-[#0F172A] dark:text-[#FBBF24]">
              {cert.issuer}
            </span>
            <Award
              className="h-5 w-5 text-[#D97706] dark:text-[#FBBF24]"
              aria-hidden="true"
            />
          </div>
          <div className="rounded-xl border border-[#E2E8F0] bg-white/90 p-3 dark:border-[#334155] dark:bg-[#1E293B]/90">
            <p className="font-mono text-[10px] font-semibold text-[#64748B] dark:text-[#94A3B8]">
              VERIFIED CREDENTIAL
            </p>
            <p className="mt-0.5 truncate font-mono text-xs font-semibold text-[#0F172A] dark:text-[#F8FAFC]">
              {cert.credentialId || cert.category || 'Certified'}
            </p>
          </div>
        </div>
      )}

      <span className="absolute right-3 bottom-3 inline-flex items-center gap-1.5 rounded-lg border border-[#E2E8F0] bg-white/95 px-2.5 py-1 font-mono text-[11px] font-semibold text-[#0F172A] shadow-sm transition-transform group-hover:scale-105 dark:border-[#334155] dark:bg-[#0F172A]/95 dark:text-[#F8FAFC]">
        <Eye className="h-3.5 w-3.5 text-[#2563EB] dark:text-[#38BDF8]" aria-hidden="true" />
        Inspect
      </span>
    </button>
  );
}

export default function CertificatesPage() {
  const { certificates } = usePortfolioData();
  const [previewCert, setPreviewCert] = useState(null);
  const [modalImgFailed, setModalImgFailed] = useState(false);

  useEffect(() => {
    setModalImgFailed(false);
    if (!previewCert) return;
    const onKeyDown = (e) => {
      if (e.key === 'Escape') {
        setPreviewCert(null);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [previewCert]);

  const previewUrl = getPrimaryImage(previewCert);

  return (
    <motion.div
      {...PAGE_TRANSITION}
      className="mx-auto max-w-[1200px] px-4 py-14 sm:px-6 md:py-18 lg:px-8"
    >
      <PageSEO
        title="Certificates & Credentials | Deshan Wimalasooriya"
        description="Verified DevOps, Continuous Integration & Continuous Delivery (CI/CD), cloud, and software engineering certifications earned by Deshan Wimalasooriya."
        path="/certificates"
      />
      {/* Header */}
      <header className="border-b border-[#E2E8F0] pb-10 dark:border-[#334155]">
        <p className="font-mono text-xs font-semibold tracking-wider text-[#2563EB] uppercase dark:text-[#38BDF8]">
          Verified Credentials
        </p>
        <h1 className="mt-3 text-3xl font-extrabold tracking-tight text-[#0F172A] sm:text-5xl dark:text-[#F8FAFC]">
          Certificates &amp; Licenses
        </h1>
        <p className="mt-4 max-w-2xl text-base leading-[1.65] text-[#475569] dark:text-[#CBD5E1]">
          Industry-recognized DevOps, CI/CD, and Application Security credentials. Click any card to inspect the full certificate preview.
        </p>
      </header>

      {/* Certificates Grid */}
      <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
        {certificates.map((cert, index) => (
          <motion.article
            key={cert.id || cert.title}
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
              <CertificateThumbnail cert={cert} onInspect={setPreviewCert} />

              <div className="p-6">
                <div className="flex flex-wrap items-center justify-between gap-2 font-mono text-xs">
                  <span className="font-semibold text-[#2563EB] dark:text-[#38BDF8]">
                    {cert.issuer}
                  </span>
                  <span className="inline-flex items-center gap-1 text-[#64748B] dark:text-[#94A3B8]">
                    <Calendar className="h-3.5 w-3.5" aria-hidden="true" />
                    {cert.issueDate}
                  </span>
                </div>

                <h2 className="mt-3 text-lg font-bold tracking-tight text-[#0F172A] dark:text-[#F8FAFC]">
                  {cert.title}
                </h2>

                {cert.credentialId && (
                  <p className="mt-2 font-mono text-xs text-[#64748B] dark:text-[#94A3B8]">
                    ID: {cert.credentialId}
                  </p>
                )}

                <div className="mt-4 flex flex-wrap gap-1.5">
                  {(cert.skills || []).map((skill) => (
                    <span
                      key={skill}
                      className="rounded-md border border-[#E2E8F0] bg-[#F8FAFC] px-2.5 py-1 font-mono text-[11px] font-medium text-[#475569] dark:border-[#334155] dark:bg-[#0F172A] dark:text-[#CBD5E1]"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            <div className="flex items-center gap-2 border-t border-[#E2E8F0] p-6 pt-4 dark:border-[#334155]">
              <button
                type="button"
                onClick={() => setPreviewCert(cert)}
                className="inline-flex min-h-[44px] flex-1 items-center justify-center gap-1.5 rounded-lg border border-[#E2E8F0] bg-[#F8FAFC] px-3 text-xs font-semibold text-[#0F172A] transition-colors hover:border-[#CBD5E1] hover:bg-white dark:border-[#334155] dark:bg-[#0B1120] dark:text-[#F8FAFC]"
              >
                <Eye className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Preview</span>
              </button>

              {cert.credentialUrl && (
                <a
                  href={cert.credentialUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[44px] flex-1 items-center justify-center gap-1.5 rounded-lg bg-[#2563EB] px-3 text-xs font-semibold text-white transition-colors hover:bg-[#1D4ED8] dark:bg-[#38BDF8] dark:text-[#0B1120]"
                >
                  <span>Verify</span>
                  <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
              )}
            </div>
          </motion.article>
        ))}
      </div>

      {/* Accessible Lightbox Preview Modal */}
      <AnimatePresence>
        {previewCert && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setPreviewCert(null)}
            className="fixed inset-0 z-50 flex items-center justify-center bg-[#0F172A]/75 p-4 backdrop-blur-xs dark:bg-black/85"
          >
            <motion.div
              role="dialog"
              aria-modal="true"
              aria-labelledby="cert-modal-title"
              initial={{ opacity: 0, scale: 0.96, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 12 }}
              transition={{ duration: 0.2, ease: EASE_OUT }}
              onClick={(e) => e.stopPropagation()}
              className="flex max-h-[92vh] w-full max-w-4xl flex-col overflow-hidden rounded-2xl border border-[#E2E8F0] bg-white shadow-[0_24px_60px_rgba(15,23,42,0.25)] dark:border-[#334155] dark:bg-[#1E293B]"
            >
              <div className="flex items-center justify-between gap-4 border-b border-[#E2E8F0] px-6 py-4 dark:border-[#334155]">
                <div className="min-w-0">
                  <p className="font-mono text-xs font-semibold text-[#2563EB] dark:text-[#38BDF8]">
                    {previewCert.issuer} • {previewCert.issueDate}
                  </p>
                  <h2
                    id="cert-modal-title"
                    className="truncate text-lg font-bold text-[#0F172A] dark:text-[#F8FAFC]"
                  >
                    {previewCert.title}
                  </h2>
                </div>
                <button
                  type="button"
                  onClick={() => setPreviewCert(null)}
                  aria-label="Close certificate preview"
                  className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-lg border border-[#E2E8F0] bg-[#F8FAFC] text-[#475569] hover:text-[#0F172A] dark:border-[#334155] dark:bg-[#0F172A] dark:text-[#CBD5E1]"
                >
                  <X className="h-5 w-5" aria-hidden="true" />
                </button>
              </div>

              <div className="overflow-y-auto p-6">
                {previewUrl && !modalImgFailed ? (
                  <div className="overflow-hidden rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] p-2 dark:border-[#334155] dark:bg-[#0F172A]">
                    <img
                      src={previewUrl}
                      alt={previewCert.title}
                      referrerPolicy="no-referrer"
                      onError={() => setModalImgFailed(true)}
                      className="mx-auto max-h-[65vh] w-full object-contain"
                    />
                  </div>
                ) : (
                  <div className="flex flex-col items-center justify-center rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] p-10 text-center dark:border-[#334155] dark:bg-[#0F172A]">
                    <ShieldCheck className="h-12 w-12 text-[#059669] dark:text-[#34D399]" aria-hidden="true" />
                    <p className="mt-3 text-base font-bold text-[#0F172A] dark:text-[#F8FAFC]">
                      {previewCert.title}
                    </p>
                    <p className="mt-1 font-mono text-xs text-[#64748B] dark:text-[#94A3B8]">
                      Issued by {previewCert.issuer} • {previewCert.issueDate}
                    </p>
                    {previewCert.credentialId && (
                      <p className="mt-2 rounded-md border border-[#E2E8F0] bg-white px-3 py-1 font-mono text-xs text-[#475569] dark:border-[#334155] dark:bg-[#1E293B] dark:text-[#CBD5E1]">
                        Credential ID: {previewCert.credentialId}
                      </p>
                    )}
                  </div>
                )}

                <div className="mt-5 flex flex-wrap items-center justify-between gap-4">
                  <div className="flex flex-wrap gap-1.5">
                    {(previewCert.skills || []).map((skill) => (
                      <span
                        key={skill}
                        className="rounded-md border border-[#E2E8F0] bg-[#F8FAFC] px-2.5 py-1 font-mono text-xs text-[#475569] dark:border-[#334155] dark:bg-[#0F172A] dark:text-[#CBD5E1]"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>

                  {previewCert.credentialUrl && (
                    <a
                      href={previewCert.credentialUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex min-h-[44px] items-center gap-2 rounded-lg bg-[#2563EB] px-4 text-sm font-semibold text-white hover:bg-[#1D4ED8] dark:bg-[#38BDF8] dark:text-[#0F172A]"
                    >
                      <span>Verify Credential</span>
                      <ExternalLink className="h-4 w-4" aria-hidden="true" />
                    </a>
                  )}
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}
