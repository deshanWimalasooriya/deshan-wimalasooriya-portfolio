import { useEffect, useState } from 'react';
import { Sparkles } from 'lucide-react';
import { getPrimaryImage } from '../lib/media';

export default function GigVisualHeader({ gig }) {
  const [imgFailed, setImgFailed] = useState(false);
  const imageUrl = getPrimaryImage(gig);

  useEffect(() => {
    setImgFailed(false);
  }, [imageUrl]);

  if (imageUrl && !imgFailed) {
    return (
      <div className="relative aspect-[16/10] w-full overflow-hidden border-b border-[#E2E8F0] bg-[#F8FAFC] dark:border-[#334155] dark:bg-[#0F172A]">
        <img
          src={imageUrl}
          alt={gig.title}
          loading="lazy"
          referrerPolicy="no-referrer"
          onError={() => setImgFailed(true)}
          className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.02]"
        />
        <span className="absolute top-3 left-3 inline-flex items-center gap-1.5 rounded-full border border-[#059669]/30 bg-white/95 px-2.5 py-0.5 font-mono text-[11px] font-semibold text-[#059669] shadow-sm dark:border-[#34D399]/30 dark:bg-[#0F172A]/95 dark:text-[#34D399]">
          <span className="h-1.5 w-1.5 rounded-full bg-[#059669] dark:bg-[#34D399]" />
          Active on {gig.platform || 'Fiverr'}
        </span>
        {gig.featured && (
          <span className="absolute top-3 right-3 rounded bg-[#2563EB] px-2 py-0.5 font-mono text-[10px] font-semibold text-white shadow-sm dark:bg-[#38BDF8] dark:text-[#0F172A]">
            FEATURED
          </span>
        )}
      </div>
    );
  }

  return (
    <div className="flex aspect-[16/10] w-full flex-col justify-between border-b border-[#E2E8F0] bg-gradient-to-br from-[#ECFDF5] via-[#F8FAFC] to-[#EFF6FF] p-5 dark:border-[#334155] dark:from-[#064E3B]/35 dark:via-[#0F172A] dark:to-[#1E3A8A]/30">
      <div className="flex items-center justify-between">
        <span className="inline-flex items-center gap-1.5 rounded-full border border-[#059669]/30 bg-white/90 px-2.5 py-0.5 font-mono text-[11px] font-semibold text-[#059669] dark:bg-[#0F172A] dark:text-[#34D399]">
          <span className="h-1.5 w-1.5 rounded-full bg-[#059669] dark:bg-[#34D399]" />
          Active on {gig.platform || 'Fiverr'}
        </span>
        <Sparkles
          className="h-4 w-4 text-[#059669] dark:text-[#34D399]"
          aria-hidden="true"
        />
      </div>

      <div className="flex items-center justify-between gap-2">
        <span className="font-mono text-xs font-semibold text-[#2563EB] dark:text-[#38BDF8]">
          {gig.category}
        </span>
        {gig.featured && (
          <span className="rounded bg-[#2563EB] px-2 py-0.5 font-mono text-[10px] font-semibold text-white dark:bg-[#38BDF8] dark:text-[#0F172A]">
            FEATURED
          </span>
        )}
      </div>
    </div>
  );
}
