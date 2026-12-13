import { useEffect, useRef, useState } from 'react';
import { Terminal } from 'lucide-react';
import { usePortfolioData } from '../context/PortfolioDataContext';
import { extractGithubHandle } from '../data/profile';

const QUICK_COMMANDS = ['whoami', 'projects', 'gigs', 'stack', 'status', 'contact', 'clear'];

function buildInitialHistory(profile) {
  return [
    {
      id: 'init',
      command: 'cat system-status.json',
      lines: [
        { type: 'brace', text: '{' },
        { type: 'kv', key: 'location', value: `"${profile.location}"` },
        { type: 'kv', key: 'focus', value: '["CI/CD", "Linux", "Cloud", "Flutter"]' },
        {
          type: 'kv',
          key: 'live_production',
          value: '"wimalasooriya-farms.web.app -> 200 OK"',
          highlight: 'emerald',
        },
        { type: 'kv', key: 'current_build', value: '"BookGrid Concurrent System"' },
        { type: 'brace', text: '}' },
      ],
    },
  ];
}

export default function InteractiveTerminal() {
  const { profile, projects, gigs } = usePortfolioData();
  const githubHandle = extractGithubHandle(profile.githubUrl);

  const [history, setHistory] = useState(() => buildInitialHistory(profile));
  const [input, setInput] = useState('');
  const outputRef = useRef(null);

  useEffect(() => {
    if (outputRef.current) {
      outputRef.current.scrollTop = outputRef.current.scrollHeight;
    }
  }, [history]);

  const executeCommand = (rawCmd) => {
    const cmd = rawCmd.trim().toLowerCase();
    if (!cmd) return;

    if (cmd === 'clear') {
      setHistory([]);
      setInput('');
      return;
    }

    let lines = [];

    if (cmd === 'whoami') {
      lines = [
        { type: 'accent', text: `${profile.fullName} — ${profile.headline}` },
        { type: 'text', text: `Status: ${profile.availability}` },
        { type: 'text', text: `Location: ${profile.location}` },
      ];
    } else if (cmd === 'projects') {
      lines = projects.slice(0, 6).map((p, idx) => ({
        type: idx % 4 === 0 ? 'emerald' : idx % 4 === 1 ? 'amber' : idx % 4 === 2 ? 'indigo' : 'teal',
        text: `${idx + 1}. ${p.title}  [${p.category}]`,
      }));
    } else if (cmd === 'gigs') {
      const activeGigs = gigs.filter((g) => g.active !== false);
      lines = activeGigs.slice(0, 5).map((g, idx) => ({
        type: idx % 2 === 0 ? 'emerald' : 'accent',
        text: `${idx + 1}. ${g.title}  (${g.startingPrice || '$25'} • ${g.deliveryTime || '3 Days'})`,
      }));
    } else if (cmd === 'stack') {
      lines = [
        { type: 'accent', text: 'DevOps & OS : Linux, OpenShift, Tekton, GitHub Actions, Docker' },
        { type: 'text', text: 'Mobile      : Flutter, Dart, BLoC, Provider, Firebase Auth/Firestore' },
        { type: 'text', text: 'Web & Data  : React, Vite, Tailwind CSS, Python, MySQL, REST APIs' },
      ];
    } else if (cmd === 'status') {
      lines = [
        { type: 'emerald', text: '✓ https://wimalasooriya-farms.web.app -> 200 OK (Firebase Hosting CDN)' },
        { type: 'accent', text: '● Active Build : BookGrid Concurrent System (EC6060)' },
        { type: 'text', text: `● Availability : ${profile.availability}` },
      ];
    } else if (cmd === 'contact') {
      lines = [
        { type: 'accent', text: `Email    : ${profile.email}` },
        { type: 'text', text: `Phone    : ${profile.phone}` },
        { type: 'text', text: `GitHub   : github.com/${githubHandle}` },
        { type: 'text', text: `LinkedIn : ${profile.linkedinUrl}` },
      ];
    } else if (cmd === 'help') {
      lines = [
        {
          type: 'text',
          text: 'Available commands: whoami, projects, gigs, stack, status, contact, clear',
        },
      ];
    } else {
      lines = [
        {
          type: 'error',
          text: `zsh: command not found: ${cmd}. Try: whoami, projects, gigs, stack, status, contact`,
        },
      ];
    }

    setHistory((prev) => [
      ...prev,
      { id: `${Date.now()}-${Math.random()}`, command: cmd, lines },
    ]);
    setInput('');
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    executeCommand(input);
  };

  return (
    <div className="overflow-hidden rounded-2xl border border-[#1E293B] bg-[#0B1120] shadow-[0_20px_50px_rgba(15,23,42,0.16)] dark:border-[#334155] dark:shadow-[0_20px_50px_rgba(0,0,0,0.45)]">
      {/* Window Title Bar */}
      <div className="flex items-center justify-between border-b border-[#1E293B] bg-[#1E293B]/80 px-4 py-3">
        <div className="flex items-center gap-3">
          <div className="flex items-center gap-1.5" aria-hidden="true">
            <span className="h-2.5 w-2.5 rounded-full bg-[#EF4444]/85" />
            <span className="h-2.5 w-2.5 rounded-full bg-[#F59E0B]/85" />
            <span className="h-2.5 w-2.5 rounded-full bg-[#10B981]/85" />
          </div>
          <div className="flex items-center gap-1.5 font-mono text-xs text-[#CBD5E1]">
            <Terminal className="h-3.5 w-3.5 text-[#38BDF8]" strokeWidth={1.75} aria-hidden="true" />
            <span>deshan@portfolio: ~</span>
          </div>
        </div>

        <span className="inline-flex items-center gap-1.5 rounded-full border border-[#334155] bg-[#0B1120] px-2.5 py-0.5 font-mono text-[11px] text-[#34D399]">
          <span className="h-1.5 w-1.5 rounded-full bg-[#34D399]" aria-hidden="true" />
          LIVE
        </span>
      </div>

      {/* Scrollable Output Body */}
      <div
        ref={outputRef}
        className="h-[250px] space-y-3 overflow-y-auto p-4 font-mono text-[12.5px] leading-6 text-[#CBD5E1] sm:p-5"
      >
        {history.length === 0 && (
          <p className="text-[#64748B]">
            Terminal cleared. Click a command below or type &ldquo;help&rdquo;.
          </p>
        )}

        {history.map((entry) => (
          <div key={entry.id} className="space-y-1">
            <div className="flex items-center gap-2 text-[#94A3B8]">
              <span className="text-[#38BDF8]">$</span>
              <span className="text-[#F8FAFC]">{entry.command}</span>
            </div>
            <div className="space-y-0.5 pl-3">
              {entry.lines.map((line, i) => {
                if (line.type === 'kv') {
                  return (
                    <div key={i} className="pl-2">
                      <span className="text-[#38BDF8]">&quot;{line.key}&quot;</span>
                      <span className="text-[#64748B]">: </span>
                      <span
                        className={
                          line.highlight === 'emerald'
                            ? 'text-[#34D399]'
                            : 'text-[#F8FAFC]'
                        }
                      >
                        {line.value}
                      </span>
                    </div>
                  );
                }

                const colorClass =
                  line.type === 'accent'
                    ? 'text-[#38BDF8]'
                    : line.type === 'emerald'
                    ? 'text-[#34D399]'
                    : line.type === 'amber'
                    ? 'text-[#FBBF24]'
                    : line.type === 'indigo'
                    ? 'text-[#A5B4FC]'
                    : line.type === 'teal'
                    ? 'text-[#5EEAD4]'
                    : line.type === 'error'
                    ? 'text-[#FCA5A5]'
                    : line.type === 'brace'
                    ? 'text-[#64748B]'
                    : 'text-[#CBD5E1]';

                return (
                  <p key={i} className={colorClass}>
                    {line.text}
                  </p>
                );
              })}
            </div>
          </div>
        ))}
      </div>

      {/* Interactive Command Input */}
      <form
        onSubmit={handleSubmit}
        className="flex items-center gap-2 border-t border-[#1E293B] bg-[#0B1120] px-4 py-2.5 font-mono text-xs"
      >
        <span className="text-[#38BDF8]" aria-hidden="true">
          $
        </span>
        <input
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="Type a command (whoami, status, projects) and press Enter..."
          aria-label="Interactive terminal command input"
          className="min-h-[32px] w-full bg-transparent text-[#F8FAFC] placeholder-[#64748B] focus:outline-none"
        />
      </form>

      {/* Quick Command Chips */}
      <div className="flex flex-wrap items-center gap-1.5 border-t border-[#1E293B] bg-[#1E293B]/40 px-3 py-2.5">
        {QUICK_COMMANDS.map((cmd) => (
          <button
            key={cmd}
            type="button"
            onClick={() => executeCommand(cmd)}
            className="inline-flex min-h-[44px] items-center rounded-lg border border-[#334155] bg-[#0F172A] px-3 font-mono text-xs text-[#CBD5E1] transition-colors hover:border-[#38BDF8] hover:text-[#38BDF8]"
          >
            {cmd}
          </button>
        ))}
      </div>
    </div>
  );
}
