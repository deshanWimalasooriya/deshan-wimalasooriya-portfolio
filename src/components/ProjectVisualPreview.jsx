import { useEffect, useState } from 'react';
import { CheckCircle2, Code2, Lock, MapPin } from 'lucide-react';

export function ProjectVisualPreview({ project }) {
  const [imgFailed, setImgFailed] = useState(false);
  const imageUrl = (
    project?.imageUrl ||
    project?.image ||
    project?.coverImage ||
    ''
  ).trim();

  useEffect(() => {
    setImgFailed(false);
  }, [imageUrl]);

  if (imageUrl && !imgFailed) {
    return (
      <div className="relative aspect-[16/10] w-full overflow-hidden border-b border-[#E2E8F0] bg-[#F8FAFC] dark:border-[#334155] dark:bg-[#0F172A]">
        <img
          src={imageUrl}
          alt={`${project.title} preview`}
          loading="lazy"
          onError={() => setImgFailed(true)}
          className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.02]"
        />
      </div>
    );
  }

  if (project.slug === 'wimalasooriya-farms') {
    return (
      <div className="relative flex aspect-[16/10] flex-col justify-between overflow-hidden border-b border-[#E2E8F0] bg-gradient-to-br from-[#ECFDF5] via-[#F8FAFC] to-[#D1FAE5]/60 p-5 dark:border-[#334155] dark:from-[#064E3B]/40 dark:via-[#0F172A] dark:to-[#065F46]/30">
        <div className="flex items-center justify-between gap-2">
          <span className="font-mono text-[11px] font-semibold text-[#059669] dark:text-[#34D399]">
            wimalasooriya-farms.web.app
          </span>
          <span className="inline-flex items-center gap-1.5 rounded-full border border-[#059669]/30 bg-white/90 px-2.5 py-0.5 font-mono text-[11px] font-semibold text-[#059669] dark:bg-[#0F172A] dark:text-[#34D399]">
            <span className="h-1.5 w-1.5 rounded-full bg-[#059669] dark:bg-[#34D399]" />
            200 OK
          </span>
        </div>

        <div className="rounded-xl border border-[#059669]/20 bg-white/95 p-3.5 shadow-[0_4px_12px_rgba(5,150,105,0.08)] dark:border-[#34D399]/20 dark:bg-[#1E293B]">
          <p className="text-xs font-semibold text-[#0F172A] dark:text-[#F8FAFC]">
            Live Web Portal + 3 Flutter Apps
          </p>
          <div className="mt-2.5 flex flex-wrap gap-1.5">
            {['Bronze', 'Silver', 'Gold', 'Platinum'].map((tier) => (
              <span
                key={tier}
                className="rounded border border-[#059669]/25 bg-[#ECFDF5] px-2 py-0.5 font-mono text-[10px] font-medium text-[#047857] dark:border-[#34D399]/30 dark:bg-[#064E3B]/50 dark:text-[#34D399]"
              >
                {tier}
              </span>
            ))}
          </div>
        </div>
      </div>
    );
  }

  if (project.slug === 'openshift-tekton-cicd') {
    return (
      <div className="relative flex aspect-[16/10] flex-col justify-between overflow-hidden border-b border-[#E2E8F0] bg-gradient-to-br from-[#FFFBEB] via-[#F8FAFC] to-[#FEF3C7]/60 p-5 dark:border-[#334155] dark:from-[#78350F]/30 dark:via-[#0F172A] dark:to-[#92400E]/20">
        <div className="flex items-center justify-between gap-2">
          <span className="font-mono text-[11px] font-semibold text-[#D97706] dark:text-[#FBBF24]">
            TEKTON PIPELINERUN
          </span>
          <span className="rounded-full border border-[#D97706]/30 bg-white/90 px-2.5 py-0.5 font-mono text-[11px] font-semibold text-[#D97706] dark:bg-[#0F172A] dark:text-[#FBBF24]">
            5 / 5 GATES
          </span>
        </div>

        <div className="grid grid-cols-4 gap-2">
          {['Clone', 'Flake8', 'Nose', 'Deploy'].map((step) => (
            <div
              key={step}
              className="flex flex-col items-center justify-center rounded-lg border border-[#D97706]/25 bg-white/95 px-2 py-2.5 shadow-[0_2px_8px_rgba(217,119,6,0.08)] dark:border-[#FBBF24]/25 dark:bg-[#1E293B]"
            >
              <CheckCircle2
                className="h-3.5 w-3.5 text-[#059669] dark:text-[#34D399]"
                strokeWidth={2}
              />
              <span className="mt-1 font-mono text-[10px] font-semibold text-[#0F172A] dark:text-[#F8FAFC]">
                {step}
              </span>
            </div>
          ))}
        </div>
      </div>
    );
  }

  if (project.slug === 'bookgrid-library-system') {
    return (
      <div className="relative flex aspect-[16/10] flex-col justify-between overflow-hidden border-b border-[#E2E8F0] bg-gradient-to-br from-[#EEF2FF] via-[#F8FAFC] to-[#E0E7FF]/60 p-5 dark:border-[#334155] dark:from-[#312E81]/35 dark:via-[#0F172A] dark:to-[#3730A3]/25">
        <div className="flex items-center justify-between gap-2">
          <span className="font-mono text-[11px] font-semibold text-[#4F46E5] dark:text-[#818CF8]">
            EC6060 • CONCURRENT ENGINE
          </span>
          <span className="inline-flex items-center gap-1 rounded-full border border-[#4F46E5]/30 bg-white/90 px-2.5 py-0.5 font-mono text-[10px] font-semibold text-[#4F46E5] dark:bg-[#0F172A] dark:text-[#818CF8]">
            <Lock className="h-3 w-3" />
            Lock: Active
          </span>
        </div>

        <div className="rounded-xl border border-[#4F46E5]/20 bg-white/95 p-3.5 shadow-[0_4px_12px_rgba(79,70,229,0.08)] dark:border-[#818CF8]/20 dark:bg-[#1E293B]">
          <p className="font-mono text-[10px] font-semibold text-[#64748B] dark:text-[#94A3B8]">
            ROLE-BASED ACCESS CONTROL
          </p>
          <div className="mt-2 flex flex-wrap gap-1.5">
            {['Student', 'Staff', 'Librarian', 'Admin'].map((role) => (
              <span
                key={role}
                className="rounded border border-[#4F46E5]/25 bg-[#EEF2FF] px-2 py-0.5 font-mono text-[10px] font-semibold text-[#4338CA] dark:border-[#818CF8]/30 dark:bg-[#312E81]/50 dark:text-[#A5B4FC]"
              >
                {role}
              </span>
            ))}
          </div>
        </div>
      </div>
    );
  }

  if (project.slug === 'sri-lanka-travel-planner') {
    return (
      <div className="relative flex aspect-[16/10] flex-col justify-between overflow-hidden border-b border-[#E2E8F0] bg-gradient-to-br from-[#F0FDFA] via-[#F8FAFC] to-[#CCFBF1]/60 p-5 dark:border-[#334155] dark:from-[#134E4A]/35 dark:via-[#0F172A] dark:to-[#115E59]/25">
        <div className="flex items-center justify-between gap-2">
          <span className="font-mono text-[11px] font-semibold text-[#0D9488] dark:text-[#2DD4BF]">
            SURPRISE ITINERARY FLOW
          </span>
          <span className="rounded-full border border-[#0D9488]/30 bg-white/90 px-2.5 py-0.5 font-mono text-[10px] font-semibold text-[#0D9488] dark:bg-[#0F172A] dark:text-[#2DD4BF]">
            MySQL ML
          </span>
        </div>

        <div className="flex items-center justify-between gap-1.5 rounded-xl border border-[#0D9488]/20 bg-white/95 px-3.5 py-3 shadow-[0_4px_12px_rgba(13,148,136,0.08)] dark:border-[#2DD4BF]/20 dark:bg-[#1E293B]">
          {['Colombo', 'Matale', 'Ella'].map((stop, i) => (
            <div key={stop} className="flex items-center gap-1.5">
              <span className="inline-flex items-center gap-1 rounded bg-[#F0FDFA] px-2 py-1 font-mono text-[11px] font-semibold text-[#0F766E] dark:bg-[#134E4A]/50 dark:text-[#5EEAD4]">
                <MapPin className="h-3 w-3" />
                {stop}
              </span>
              {i < 2 && (
                <span className="font-mono text-xs text-[#64748B] dark:text-[#94A3B8]">
                  →
                </span>
              )}
            </div>
          ))}
        </div>
      </div>
    );
  }

  return (
    <div className="relative flex aspect-[16/10] flex-col justify-between overflow-hidden border-b border-[#E2E8F0] bg-gradient-to-br from-[#EFF6FF] via-[#F8FAFC] to-[#DBEAFE]/60 p-5 dark:border-[#334155] dark:from-[#1E3A8A]/30 dark:via-[#0F172A] dark:to-[#1E40AF]/20">
      <div className="flex items-center justify-between gap-2">
        <span className="font-mono text-[11px] font-semibold uppercase text-[#2563EB] dark:text-[#38BDF8]">
          {project.category || 'Engineering System'}
        </span>
        <Code2 className="h-4 w-4 text-[#2563EB] dark:text-[#38BDF8]" />
      </div>
      <div className="rounded-xl border border-[#2563EB]/20 bg-white/95 p-3.5 dark:border-[#38BDF8]/20 dark:bg-[#1E293B]">
        <p className="truncate font-mono text-xs font-semibold text-[#0F172A] dark:text-[#F8FAFC]">
          /{project.slug}
        </p>
        <p className="mt-1 truncate font-mono text-[11px] text-[#64748B] dark:text-[#94A3B8]">
          {(project.techStack || []).slice(0, 4).join(' • ') || 'Production Architecture'}
        </p>
      </div>
    </div>
  );
}
