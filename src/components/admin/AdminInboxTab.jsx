import { useState } from 'react';
import { AlertCircle, Check, Inbox, Loader2, Mail, Trash2 } from 'lucide-react';
import { useToast } from '../../context/ToastContext';
import { deleteContactMessage, toggleMessageStatus } from '../../lib/firebase';
import { ConfirmDeleteModal } from './AdminFormPrimitives';

function formatTimestamp(ts) {
  if (!ts) return 'Pending timestamp';
  try {
    const date = typeof ts.toDate === 'function' ? ts.toDate() : new Date(ts);
    return new Intl.DateTimeFormat('en-US', {
      dateStyle: 'medium',
      timeStyle: 'short',
    }).format(date);
  } catch {
    return 'Unknown date';
  }
}

export default function AdminInboxTab({
  messages,
  loading,
  error,
  fullName,
  onError,
}) {
  const { showToast } = useToast();
  const [busyId, setBusyId] = useState(null);
  const [deleteTarget, setDeleteTarget] = useState(null);
  const [deleting, setDeleting] = useState(false);

  const handleToggleStatus = async (msg) => {
    setBusyId(msg.id);
    const res = await toggleMessageStatus(msg.id, msg.status || 'unread');
    setBusyId(null);
    if (!res.ok) {
      onError(res.error);
    }
  };

  const handleConfirmDelete = async () => {
    if (!deleteTarget) return;
    setDeleting(true);
    const res = await deleteContactMessage(deleteTarget.id);
    setDeleting(false);
    if (res.ok) {
      setDeleteTarget(null);
      showToast('Message deleted', 'info');
    } else {
      onError(res.error);
      setDeleteTarget(null);
    }
  };

  return (
    <div>
      {error && (
        <div
          role="alert"
          className="mb-6 flex items-start gap-2.5 rounded-xl border border-red-500/40 bg-red-50 p-4 text-sm text-red-700 dark:bg-red-950/40 dark:text-red-300"
        >
          <AlertCircle
            className="mt-0.5 h-4 w-4 shrink-0 text-red-600 dark:text-red-400"
            aria-hidden="true"
          />
          <span>{error}</span>
        </div>
      )}

      {loading ? (
        <div className="flex items-center justify-center rounded-2xl border border-[#E2E8F0] bg-white py-16 dark:border-[#334155] dark:bg-[#1E293B]">
          <div className="flex items-center gap-2.5 font-mono text-sm text-[#475569] dark:text-[#CBD5E1]">
            <Loader2
              className="h-4 w-4 animate-spin text-[#2563EB] dark:text-[#38BDF8]"
              aria-hidden="true"
            />
            <span>Loading contact messages...</span>
          </div>
        </div>
      ) : messages.length === 0 ? (
        <div className="rounded-2xl border border-[#E2E8F0] bg-white p-12 text-center shadow-[0_2px_10px_rgba(15,23,42,0.04)] dark:border-[#334155] dark:bg-[#1E293B]">
          <Inbox
            className="mx-auto h-8 w-8 text-[#64748B] dark:text-[#94A3B8]"
            aria-hidden="true"
          />
          <h2 className="mt-4 text-base font-bold text-[#0F172A] dark:text-[#F8FAFC]">
            No contact submissions yet
          </h2>
          <p className="mt-1 text-sm text-[#475569] dark:text-[#CBD5E1]">
            Messages submitted from the contact form will appear here in real time.
          </p>
        </div>
      ) : (
        <div className="space-y-4">
          {messages.map((msg) => {
            const status = msg.status || 'unread';
            const isUnread = status === 'unread';
            const isBusy = busyId === msg.id;

            return (
              <article
                key={msg.id}
                className={`rounded-2xl border bg-white p-6 shadow-[0_2px_10px_rgba(15,23,42,0.04)] transition-colors dark:bg-[#1E293B] ${
                  isUnread
                    ? 'border-[#2563EB]/45 dark:border-[#38BDF8]/45'
                    : 'border-[#E2E8F0] dark:border-[#334155]'
                }`}
              >
                <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-start">
                  <div>
                    <div className="flex flex-wrap items-center gap-2.5">
                      <h2 className="text-base font-bold text-[#0F172A] dark:text-[#F8FAFC]">
                        {msg.name}
                      </h2>
                      <span
                        className={`rounded-md border px-2 py-0.5 font-mono text-[11px] font-semibold ${
                          isUnread
                            ? 'border-[#2563EB]/30 bg-[#2563EB]/10 text-[#2563EB] dark:border-[#38BDF8]/30 dark:bg-[#38BDF8]/15 dark:text-[#38BDF8]'
                            : 'border-[#E2E8F0] bg-[#F8FAFC] text-[#64748B] dark:border-[#334155] dark:bg-[#0F172A] dark:text-[#94A3B8]'
                        }`}
                      >
                        {status}
                      </span>
                      <span className="rounded-md border border-[#E2E8F0] bg-[#F8FAFC] px-2.5 py-0.5 font-mono text-[11px] text-[#475569] dark:border-[#334155] dark:bg-[#0F172A] dark:text-[#CBD5E1]">
                        {msg.inquiryType}
                      </span>
                    </div>

                    <div className="mt-1.5 flex flex-wrap items-center gap-x-4 gap-y-1 font-mono text-xs text-[#475569] dark:text-[#CBD5E1]">
                      <a
                        href={`mailto:${msg.email}?subject=${encodeURIComponent(
                          `Re: ${msg.inquiryType} — ${fullName}`
                        )}`}
                        className="inline-flex items-center gap-1.5 text-[#2563EB] underline decoration-[#2563EB]/35 underline-offset-4 hover:decoration-[#2563EB] dark:text-[#38BDF8] dark:decoration-[#38BDF8]/40 dark:hover:decoration-[#38BDF8]"
                      >
                        <Mail className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>{msg.email}</span>
                      </a>
                      <span className="text-[#64748B] dark:text-[#94A3B8]">
                        {formatTimestamp(msg.createdAt)}
                      </span>
                    </div>
                  </div>

                  <div className="flex flex-wrap items-center gap-2">
                    <button
                      type="button"
                      disabled={isBusy}
                      onClick={() => handleToggleStatus(msg)}
                      className="inline-flex min-h-[44px] items-center gap-1.5 rounded-lg border border-[#E2E8F0] bg-[#F8FAFC] px-3.5 text-xs font-semibold text-[#0F172A] transition-colors hover:border-[#CBD5E1] hover:bg-white disabled:opacity-60 dark:border-[#334155] dark:bg-[#0F172A] dark:text-[#F8FAFC]"
                    >
                      {isBusy ? (
                        <Loader2 className="h-3.5 w-3.5 animate-spin" aria-hidden="true" />
                      ) : (
                        <Check
                          className="h-3.5 w-3.5 text-[#2563EB] dark:text-[#38BDF8]"
                          aria-hidden="true"
                        />
                      )}
                      <span>{isUnread ? 'Mark as Read' : 'Mark as Unread'}</span>
                    </button>

                    <button
                      type="button"
                      onClick={() => setDeleteTarget(msg)}
                      aria-label={`Delete message from ${msg.name}`}
                      className="inline-flex min-h-[44px] items-center gap-1.5 rounded-lg border border-red-200 bg-red-50 px-3.5 text-xs font-semibold text-red-700 transition-colors hover:bg-red-100 dark:border-red-500/35 dark:bg-red-950/30 dark:text-red-300"
                    >
                      <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>Delete</span>
                    </button>
                  </div>
                </div>

                <p className="mt-4 whitespace-pre-line rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] p-4 text-sm leading-[1.65] text-[#475569] dark:border-[#334155] dark:bg-[#0F172A] dark:text-[#CBD5E1]">
                  {msg.message}
                </p>
              </article>
            );
          })}
        </div>
      )}

      <ConfirmDeleteModal
        target={deleteTarget}
        title="Delete Contact Message?"
        description={
          deleteTarget
            ? `Permanently delete the inquiry from ${deleteTarget.name} (${deleteTarget.email})?`
            : ''
        }
        deleting={deleting}
        onCancel={() => setDeleteTarget(null)}
        onConfirm={handleConfirmDelete}
      />
    </div>
  );
}
