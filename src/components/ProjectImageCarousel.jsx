import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  ChevronLeft,
  ChevronRight,
  Maximize2,
  Minimize2,
} from 'lucide-react';
import { EASE_OUT } from '../lib/motion';

export default function ProjectImageCarousel({
  images = [],
  title = 'Project screenshot',
  variant = 'card',
  onOpenLightbox,
  disableKeyboard = false,
}) {
  const [index, setIndex] = useState(0);
  const [direction, setDirection] = useState(1);
  const [fitMode, setFitMode] = useState('contain');
  const [failedUrls, setFailedUrls] = useState({});

  const total = images.length;
  const safeIndex = total > 0 ? Math.min(index, total - 1) : 0;

  useEffect(() => {
    setIndex(0);
    setDirection(1);
  }, [images.length, title]);

  const goTo = (nextIdx, dir, e) => {
    if (e) {
      e.preventDefault();
      e.stopPropagation();
    }
    if (total <= 1) return;
    setDirection(dir);
    setIndex((nextIdx + total) % total);
  };

  useEffect(() => {
    if (variant !== 'detail' || disableKeyboard || total <= 1) return;

    const onKeyDown = (e) => {
      const tag = document.activeElement?.tagName;
      if (tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT') return;

      if (e.key === 'ArrowLeft') {
        e.preventDefault();
        setDirection(-1);
        setIndex((prev) => (prev - 1 + total) % total);
      } else if (e.key === 'ArrowRight') {
        e.preventDefault();
        setDirection(1);
        setIndex((prev) => (prev + 1) % total);
      }
    };

    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [disableKeyboard, total, variant]);

  if (total === 0) return null;

  const currentUrl = images[safeIndex];
  const isDetail = variant === 'detail';

  return (
    <div className="w-full">
      {/* Main Frame */}
      <div
        className={`group/carousel relative overflow-hidden ${
          isDetail
            ? 'aspect-[16/9] rounded-2xl border border-[#E2E8F0] bg-[#F8FAFC] shadow-[0_8px_30px_rgba(15,23,42,0.06)] dark:border-[#334155] dark:bg-[#0F172A]'
            : 'aspect-[16/10] border-b border-[#E2E8F0] bg-[#F1F5F9] dark:border-[#334155] dark:bg-[#0F172A]'
        }`}
      >
        <AnimatePresence mode="wait" initial={false}>
          <motion.div
            key={`${safeIndex}-${currentUrl}`}
            initial={{ opacity: 0, x: direction * 24 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: direction * -24 }}
            transition={{ duration: 0.22, ease: EASE_OUT }}
            className="h-full w-full"
          >
            {failedUrls[currentUrl] ? (
              <div className="flex h-full w-full items-center justify-center font-mono text-xs text-[#64748B] dark:text-[#94A3B8]">
                Screenshot unavailable
              </div>
            ) : isDetail && onOpenLightbox ? (
              <button
                type="button"
                onClick={() => onOpenLightbox(safeIndex)}
                aria-label={`Open fullscreen view for ${title} image ${safeIndex + 1}`}
                className="h-full w-full cursor-zoom-in focus:outline-none"
              >
                <img
                  src={currentUrl}
                  alt={`${title} — screenshot ${safeIndex + 1} of ${total}`}
                  referrerPolicy="no-referrer"
                  onError={() =>
                    setFailedUrls((prev) => ({ ...prev, [currentUrl]: true }))
                  }
                  className={`h-full w-full ${
                    fitMode === 'contain' ? 'object-contain p-2 sm:p-4' : 'object-cover'
                  }`}
                />
              </button>
            ) : (
              <img
                src={currentUrl}
                alt={`${title} — screenshot ${safeIndex + 1} of ${total}`}
                loading="lazy"
                referrerPolicy="no-referrer"
                onError={() =>
                  setFailedUrls((prev) => ({ ...prev, [currentUrl]: true }))
                }
                className="h-full w-full object-cover"
              />
            )}
          </motion.div>
        </AnimatePresence>

        {/* Detail View Controls (Fit/Fill, Counter, Fullscreen) */}
        {isDetail && (
          <div className="pointer-events-none absolute top-3 right-3 z-10 flex items-center gap-1.5">
            <button
              type="button"
              onClick={(e) => {
                e.preventDefault();
                e.stopPropagation();
                setFitMode((prev) => (prev === 'contain' ? 'cover' : 'contain'));
              }}
              aria-label={fitMode === 'contain' ? 'Fill frame' : 'Fit full image'}
              title={fitMode === 'contain' ? 'Switch to cover crop' : 'Fit full screenshot'}
              className="pointer-events-auto inline-flex min-h-[36px] items-center gap-1 rounded-lg border border-[#E2E8F0] bg-white/90 px-2.5 font-mono text-[11px] font-semibold text-[#0F172A] shadow-sm backdrop-blur-xs transition-colors hover:bg-white dark:border-[#334155] dark:bg-[#0F172A]/85 dark:text-[#F8FAFC]"
            >
              {fitMode === 'contain' ? (
                <>
                  <Maximize2 className="h-3 w-3" aria-hidden="true" />
                  <span>Fill</span>
                </>
              ) : (
                <>
                  <Minimize2 className="h-3 w-3" aria-hidden="true" />
                  <span>Fit</span>
                </>
              )}
            </button>

            <span className="rounded-lg bg-[#0F172A]/80 px-2.5 py-1 font-mono text-[11px] font-semibold text-white backdrop-blur-xs">
              {safeIndex + 1} / {total}
            </span>

            {onOpenLightbox && (
              <button
                type="button"
                onClick={() => onOpenLightbox(safeIndex)}
                aria-label="Open fullscreen gallery lightbox"
                title="Fullscreen"
                className="pointer-events-auto inline-flex h-9 w-9 items-center justify-center rounded-lg border border-[#E2E8F0] bg-white/90 text-[#0F172A] shadow-sm backdrop-blur-xs transition-colors hover:bg-white dark:border-[#334155] dark:bg-[#0F172A]/85 dark:text-[#F8FAFC]"
              >
                <Maximize2 className="h-4 w-4" aria-hidden="true" />
              </button>
            )}
          </div>
        )}

        {/* Card View Sleek Bottom-Center Capsule < 1 / N > + Dots (matching web_Screens) */}
        {!isDetail && total > 1 && (
          <div
            onClick={(e) => {
              e.preventDefault();
              e.stopPropagation();
            }}
            className="absolute bottom-2.5 left-1/2 z-10 flex -translate-x-1/2 flex-col items-center gap-1.5"
          >
            {/* Dots */}
            <div className="flex items-center gap-1">
              {images.map((_, dotIdx) => {
                const isActive = dotIdx === safeIndex;
                return (
                  <button
                    key={dotIdx}
                    type="button"
                    onClick={(e) =>
                      goTo(dotIdx, dotIdx >= safeIndex ? 1 : -1, e)
                    }
                    aria-label={`View image ${dotIdx + 1} of ${total}`}
                    aria-current={isActive ? 'true' : undefined}
                    className={`h-1.5 rounded-full transition-all ${
                      isActive
                        ? 'w-4 bg-[#2563EB] dark:bg-[#38BDF8]'
                        : 'w-1.5 bg-[#0F172A]/35 hover:bg-[#0F172A]/60 dark:bg-white/40 dark:hover:bg-white/75'
                    }`}
                  />
                );
              })}
            </div>

            {/* < 1 / N > Capsule */}
            <div className="inline-flex items-center rounded-full border border-[#334155]/60 bg-[#0F172A]/85 px-1 py-0.5 text-white shadow-md backdrop-blur-xs">
              <button
                type="button"
                onClick={(e) => goTo(safeIndex - 1, -1, e)}
                aria-label="Previous image"
                className="inline-flex h-8 w-8 items-center justify-center rounded-full transition-colors hover:bg-white/15"
              >
                <ChevronLeft className="h-4 w-4" strokeWidth={2} aria-hidden="true" />
              </button>
              <span className="px-2 font-mono text-[11px] font-semibold tabular-nums">
                {safeIndex + 1} / {total}
              </span>
              <button
                type="button"
                onClick={(e) => goTo(safeIndex + 1, 1, e)}
                aria-label="Next image"
                className="inline-flex h-8 w-8 items-center justify-center rounded-full transition-colors hover:bg-white/15"
              >
                <ChevronRight className="h-4 w-4" strokeWidth={2} aria-hidden="true" />
              </button>
            </div>
          </div>
        )}

        {/* Detail View Edge Arrows */}
        {isDetail && total > 1 && (
          <>
            <button
              type="button"
              onClick={(e) => goTo(safeIndex - 1, -1, e)}
              aria-label="Previous image"
              className="absolute top-1/2 left-3 z-10 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full border border-[#E2E8F0] bg-white/90 text-[#0F172A] shadow-md backdrop-blur-xs transition-all hover:scale-105 hover:bg-white dark:border-[#334155] dark:bg-[#0F172A]/85 dark:text-[#F8FAFC] dark:hover:bg-[#1E293B]"
            >
              <ChevronLeft className="h-5 w-5" strokeWidth={2} aria-hidden="true" />
            </button>

            <button
              type="button"
              onClick={(e) => goTo(safeIndex + 1, 1, e)}
              aria-label="Next image"
              className="absolute top-1/2 right-3 z-10 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full border border-[#E2E8F0] bg-white/90 text-[#0F172A] shadow-md backdrop-blur-xs transition-all hover:scale-105 hover:bg-white dark:border-[#334155] dark:bg-[#0F172A]/85 dark:text-[#F8FAFC] dark:hover:bg-[#1E293B]"
            >
              <ChevronRight className="h-5 w-5" strokeWidth={2} aria-hidden="true" />
            </button>

            <div
              onClick={(e) => {
                e.preventDefault();
                e.stopPropagation();
              }}
              className="absolute bottom-3 left-1/2 z-10 flex -translate-x-1/2 items-center gap-1.5 rounded-full bg-[#0F172A]/70 px-2.5 py-1.5 backdrop-blur-xs"
            >
              {images.map((_, dotIdx) => {
                const isActive = dotIdx === safeIndex;
                return (
                  <button
                    key={dotIdx}
                    type="button"
                    onClick={(e) =>
                      goTo(dotIdx, dotIdx >= safeIndex ? 1 : -1, e)
                    }
                    aria-label={`View image ${dotIdx + 1} of ${total}`}
                    aria-current={isActive ? 'true' : undefined}
                    className={`h-2 rounded-full transition-all ${
                      isActive
                        ? 'w-5 bg-white'
                        : 'w-2 bg-white/50 hover:bg-white/80'
                    }`}
                  />
                );
              })}
            </div>
          </>
        )}
      </div>

      {/* Clickable Thumbnail Strip (Detail View Only, when multiple photos) */}
      {isDetail && total > 1 && (
        <div
          aria-label="Gallery thumbnails"
          className="mt-3 flex gap-2.5 overflow-x-auto pb-1"
        >
          {images.map((thumbUrl, thumbIdx) => {
            const isActive = thumbIdx === safeIndex;
            return (
              <button
                key={`${thumbIdx}-${thumbUrl}`}
                type="button"
                onClick={(e) =>
                  goTo(thumbIdx, thumbIdx >= safeIndex ? 1 : -1, e)
                }
                aria-label={`Select screenshot ${thumbIdx + 1}`}
                aria-current={isActive ? 'true' : undefined}
                className={`relative aspect-[16/10] w-24 shrink-0 overflow-hidden rounded-lg border bg-[#F8FAFC] transition-all sm:w-28 dark:bg-[#0F172A] ${
                  isActive
                    ? 'border-[#2563EB] ring-2 ring-[#2563EB] dark:border-[#38BDF8] dark:ring-[#38BDF8]'
                    : 'border-[#E2E8F0] opacity-70 hover:opacity-100 dark:border-[#334155]'
                }`}
              >
                <img
                  src={thumbUrl}
                  alt={`${title} thumbnail ${thumbIdx + 1}`}
                  referrerPolicy="no-referrer"
                  className="h-full w-full object-cover"
                />
              </button>
            );
          })}
        </div>
      )}
    </div>
  );
}
