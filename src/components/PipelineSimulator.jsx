import { useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import {
  ArrowRight,
  CheckCircle2,
  GitBranch,
  Loader2,
  Play,
  RotateCcw,
} from 'lucide-react';
import { EASE_OUT } from '../lib/motion';

const PIPELINE_STAGES = [
  {
    id: 'git-push',
    step: '01',
    label: 'Git Push',
    detail: 'origin/main',
    duration: '0.4s',
    log: '[00:00.4] ✓ git push origin main — commit 8f42c1a verified',
  },
  {
    id: 'lint-test',
    step: '02',
    label: 'Lint & Test',
    detail: 'Flake8 + Nose',
    duration: '0.6s',
    log: '[00:01.0] ✓ Flake8 passed (0 warnings) • Nose unit tests 14/14 passed',
  },
  {
    id: 'container-build',
    step: '03',
    label: 'Container Build',
    detail: 'Buildah OCI',
    duration: '0.8s',
    log: '[00:01.8] ✓ OCI container image built & pushed to registry',
  },
  {
    id: 'deploy',
    step: '04',
    label: 'OpenShift / Firebase Deploy',
    detail: 'Zero-Downtime',
    duration: '0.6s',
    log: '[00:02.4] ✓ Live at deshan-wimalasooriya.web.app & rollout healthy',
  },
];

export default function PipelineSimulator() {
  const [status, setStatus] = useState('idle'); // 'idle' | 'running' | 'success'
  const [activeStageIndex, setActiveStageIndex] = useState(-1);
  const [logs, setLogs] = useState([
    '[idle] Ready. Click "Run Pipeline" to simulate CI/CD execution.',
  ]);
  const timersRef = useRef([]);

  const clearTimers = () => {
    timersRef.current.forEach((id) => clearTimeout(id));
    timersRef.current = [];
  };

  useEffect(() => {
    return () => clearTimers();
  }, []);

  const handleRunPipeline = () => {
    if (status === 'running') return;
    clearTimers();

    setStatus('running');
    setActiveStageIndex(0);
    setLogs(['[00:00.0] ▶ Triggering Tekton + GitHub Actions pipeline on main...']);

    PIPELINE_STAGES.forEach((stage, idx) => {
      const timerId = setTimeout(() => {
        setLogs((prev) => [...prev, stage.log]);
        if (idx < PIPELINE_STAGES.length - 1) {
          setActiveStageIndex(idx + 1);
        } else {
          setActiveStageIndex(PIPELINE_STAGES.length);
          setStatus('success');
        }
      }, (idx + 1) * 600);

      timersRef.current.push(timerId);
    });
  };

  return (
    <div className="rounded-2xl border border-[#E2E8F0] bg-white p-6 shadow-[0_2px_10px_rgba(15,23,42,0.04)] transition-all hover:border-[#CBD5E1] hover:shadow-[0_12px_30px_rgba(15,23,42,0.08)] md:p-8 dark:border-[#334155] dark:bg-[#1E293B] dark:shadow-none dark:hover:border-[#475569]">
      {/* Header Row */}
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2">
            <GitBranch className="h-4 w-4 text-[#D97706] dark:text-[#FBBF24]" strokeWidth={1.75} aria-hidden="true" />
            <span className="font-mono text-xs font-semibold tracking-wider text-[#D97706] uppercase dark:text-[#FBBF24]">
              Interactive DevOps Lab
            </span>
          </div>
          <h3 className="mt-1.5 text-xl font-bold tracking-tight text-[#0F172A] sm:text-2xl dark:text-[#F8FAFC]">
            Automated CI/CD Delivery Pipeline
          </h3>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          {status === 'success' && (
            <motion.span
              initial={{ opacity: 0, scale: 0.92 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.2, ease: EASE_OUT }}
              className="inline-flex items-center gap-1.5 rounded-full border border-[#059669]/30 bg-[#059669]/10 px-3 py-1 font-mono text-xs font-semibold text-[#059669] dark:border-[#34D399]/30 dark:bg-[#34D399]/10 dark:text-[#34D399]"
            >
              <CheckCircle2 className="h-3.5 w-3.5" aria-hidden="true" />
              Deployed in 2.4s
            </motion.span>
          )}

          <motion.button
            type="button"
            onClick={handleRunPipeline}
            disabled={status === 'running'}
            whileTap={{ scale: 0.98 }}
            className="inline-flex min-h-[44px] items-center gap-2 rounded-xl bg-[#0F172A] px-4.5 text-sm font-semibold text-white shadow-[0_2px_10px_rgba(15,23,42,0.16)] transition-colors hover:bg-[#1E293B] disabled:cursor-not-allowed disabled:opacity-65 dark:bg-[#38BDF8] dark:text-[#0B1120] dark:shadow-none dark:hover:bg-[#7DD3FC]"
          >
            {status === 'running' ? (
              <>
                <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
                <span>Running...</span>
              </>
            ) : status === 'success' ? (
              <>
                <RotateCcw className="h-4 w-4" aria-hidden="true" />
                <span>Re-run Pipeline</span>
              </>
            ) : (
              <>
                <Play className="h-3.5 w-3.5 fill-current" aria-hidden="true" />
                <span>Run Pipeline</span>
              </>
            )}
          </motion.button>
        </div>
      </div>

      {/* 4-Stage Connected Horizontal Pipeline Flow */}
      <div className="mt-6 grid grid-cols-1 items-stretch gap-3 sm:grid-cols-2 lg:grid-cols-4 lg:gap-4">
        {PIPELINE_STAGES.map((stage, idx) => {
          const isComplete =
            status === 'success' || (status === 'running' && idx < activeStageIndex);
          const isActive = status === 'running' && idx === activeStageIndex;

          return (
            <div key={stage.id} className="relative flex items-stretch">
              <div
                className={`flex w-full flex-col justify-between rounded-xl border p-4 transition-all ${
                  isComplete
                    ? 'border-[#059669]/40 bg-[#059669]/5 dark:border-[#34D399]/40 dark:bg-[#34D399]/10'
                    : isActive
                    ? 'border-[#D97706] bg-[#D97706]/5 dark:border-[#FBBF24] dark:bg-[#FBBF24]/10'
                    : 'border-[#E2E8F0] bg-[#F8FAFC] dark:border-[#334155] dark:bg-[#0B1120]'
                }`}
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="font-mono text-xs font-semibold text-[#64748B] dark:text-[#94A3B8]">
                    {stage.step}
                  </span>
                  <div className="flex items-center gap-2">
                    <span className="font-mono text-[11px] text-[#64748B] dark:text-[#94A3B8]">
                      {stage.duration}
                    </span>
                    {isComplete ? (
                      <CheckCircle2
                        className="h-4 w-4 text-[#059669] dark:text-[#34D399]"
                        strokeWidth={2}
                        aria-hidden="true"
                      />
                    ) : isActive ? (
                      <Loader2
                        className="h-4 w-4 animate-spin text-[#D97706] dark:text-[#FBBF24]"
                        aria-hidden="true"
                      />
                    ) : (
                      <span
                        className="h-2.5 w-2.5 rounded-full border border-[#CBD5E1] dark:border-[#475569]"
                        aria-hidden="true"
                      />
                    )}
                  </div>
                </div>

                <div className="mt-3">
                  <p className="text-sm font-bold text-[#0F172A] dark:text-[#F8FAFC]">
                    {stage.label}
                  </p>
                  <p className="mt-0.5 font-mono text-[11px] text-[#64748B] dark:text-[#94A3B8]">
                    {stage.detail}
                  </p>
                </div>
              </div>

              {idx < PIPELINE_STAGES.length - 1 && (
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute top-1/2 -right-3 z-10 hidden -translate-y-1/2 rounded-full border border-[#E2E8F0] bg-white p-0.5 text-[#64748B] lg:flex dark:border-[#334155] dark:bg-[#1E293B] dark:text-[#94A3B8]"
                >
                  <ArrowRight className="h-3 w-3" />
                </div>
              )}
            </div>
          );
        })}
      </div>

      {/* Mini Terminal Logs */}
      <div
        aria-live="polite"
        className="mt-4 rounded-xl border border-[#1E293B] bg-[#0B1120] p-4 font-mono text-xs leading-6 text-[#CBD5E1]"
      >
        {logs.map((line, i) => (
          <p
            key={`${i}-${line}`}
            className={
              line.includes('✓')
                ? 'text-[#34D399]'
                : line.includes('▶')
                ? 'text-[#FBBF24]'
                : 'text-[#94A3B8]'
            }
          >
            {line}
          </p>
        ))}
      </div>
    </div>
  );
}
