import { useEffect, useState } from 'react';
import { AlertTriangle, ImageOff } from 'lucide-react';

export default function MediaPreview({
  src = '',
  alt = 'Preview image',
  fit = 'cover',
  emptyLabel = 'No image uploaded',
  className = '',
}) {
  const [failed, setFailed] = useState(false);
  const cleanSrc = typeof src === 'string' ? src.trim() : '';

  useEffect(() => {
    setFailed(false);
  }, [cleanSrc]);

  if (!cleanSrc) {
    return (
      <div
        className={`flex flex-col items-center justify-center gap-1.5 border border-dashed border-[#CBD5E1] bg-[#F8FAFC] p-4 text-center dark:border-[#334155] dark:bg-[#0F172A] ${className}`}
      >
        <ImageOff
          className="h-5 w-5 text-[#94A3B8] dark:text-[#64748B]"
          strokeWidth={1.75}
          aria-hidden="true"
        />
        <span className="font-mono text-[11px] text-[#64748B] dark:text-[#94A3B8]">
          {emptyLabel}
        </span>
      </div>
    );
  }

  if (failed) {
    return (
      <div
        role="alert"
        className={`flex flex-col items-center justify-center gap-1.5 border border-amber-500/40 bg-amber-50 p-4 text-center dark:bg-amber-950/30 ${className}`}
      >
        <AlertTriangle
          className="h-5 w-5 text-amber-600 dark:text-amber-400"
          strokeWidth={1.75}
          aria-hidden="true"
        />
        <span className="font-mono text-[11px] font-semibold text-amber-800 dark:text-amber-200">
          Image failed to load
        </span>
      </div>
    );
  }

  return (
    <div
      className={`overflow-hidden bg-[#F8FAFC] dark:bg-[#0F172A] ${className}`}
    >
      <img
        src={cleanSrc}
        alt={alt}
        loading="lazy"
        referrerPolicy="no-referrer"
        onError={() => setFailed(true)}
        className={`h-full w-full ${
          fit === 'contain' ? 'object-contain p-2' : 'object-cover'
        }`}
      />
    </div>
  );
}
