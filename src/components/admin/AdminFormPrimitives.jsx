import { useEffect } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Loader2, X } from 'lucide-react';
import { EASE_OUT } from '../../lib/motion';

export function AdminInput({
  id,
  name,
  label,
  type = 'text',
  value,
  placeholder,
  error,
  required = false,
  onChange,
  onBlur,
}) {
  return (
    <div>
      <label
        htmlFor={id}
        className="block text-sm font-semibold text-[#0F172A] dark:text-[#F8FAFC]"
      >
        {label} {required && <span className="text-[#2563EB] dark:text-[#38BDF8]">*</span>}
      </label>
      <input
        id={id}
        name={name}
        type={type}
        required={required}
        value={value ?? ''}
        placeholder={placeholder}
        onChange={onChange}
        onBlur={onBlur}
        aria-invalid={Boolean(error)}
        aria-describedby={error ? `${id}-error` : undefined}
        className={`mt-1.5 min-h-[44px] w-full rounded-lg border bg-[#F8FAFC] px-3.5 text-sm text-[#0F172A] placeholder-[#64748B] transition-colors focus:outline-none dark:bg-[#0F172A] dark:text-[#F8FAFC] ${
          error
            ? 'border-red-500 focus:border-red-500'
            : 'border-[#E2E8F0] focus:border-[#2563EB] dark:border-[#334155] dark:focus:border-[#38BDF8]'
        }`}
      />
      {error && (
        <p id={`${id}-error`} role="alert" className="mt-1 text-xs text-red-600 dark:text-red-400">
          {error}
        </p>
      )}
    </div>
  );
}

export function AdminTextarea({
  id,
  name,
  label,
  rows = 3,
  value,
  placeholder,
  required = false,
  onChange,
}) {
  return (
    <div>
      <label
        htmlFor={id}
        className="block text-sm font-semibold text-[#0F172A] dark:text-[#F8FAFC]"
      >
        {label} {required && <span className="text-[#2563EB] dark:text-[#38BDF8]">*</span>}
      </label>
      <textarea
        id={id}
        name={name}
        rows={rows}
        required={required}
        value={value ?? ''}
        placeholder={placeholder}
        onChange={onChange}
        className="mt-1.5 w-full rounded-lg border border-[#E2E8F0] bg-[#F8FAFC] p-3.5 text-sm leading-relaxed text-[#0F172A] placeholder-[#64748B] transition-colors focus:border-[#2563EB] focus:outline-none dark:border-[#334155] dark:bg-[#0F172A] dark:text-[#F8FAFC] dark:focus:border-[#38BDF8]"
      />
    </div>
  );
}

export function AdminSelect({ id, name, label, value, options, onChange }) {
  return (
    <div>
      <label
        htmlFor={id}
        className="block text-sm font-semibold text-[#0F172A] dark:text-[#F8FAFC]"
      >
        {label}
      </label>
      <select
        id={id}
        name={name}
        value={value ?? ''}
        onChange={onChange}
        className="mt-1.5 min-h-[44px] w-full rounded-lg border border-[#E2E8F0] bg-[#F8FAFC] px-3.5 text-sm text-[#0F172A] transition-colors focus:border-[#2563EB] focus:outline-none dark:border-[#334155] dark:bg-[#0F172A] dark:text-[#F8FAFC] dark:focus:border-[#38BDF8]"
      >
        {options.map((opt) => (
          <option key={opt} value={opt}>
            {opt}
          </option>
        ))}
      </select>
    </div>
  );
}

export function AdminFormModal({ open, title, onClose, children }) {
  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [onClose, open]);

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#0F172A]/60 p-4 backdrop-blur-xs dark:bg-black/75"
        >
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label={title}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 12 }}
            transition={{ duration: 0.2, ease: EASE_OUT }}
            onClick={(e) => e.stopPropagation()}
            className="flex max-h-[90vh] w-full max-w-2xl flex-col overflow-hidden rounded-2xl border border-[#E2E8F0] bg-white shadow-[0_24px_60px_rgba(15,23,42,0.22)] dark:border-[#334155] dark:bg-[#1E293B]"
          >
            <div className="flex items-center justify-between border-b border-[#E2E8F0] px-6 py-4 dark:border-[#334155]">
              <h2 className="text-lg font-bold text-[#0F172A] dark:text-[#F8FAFC]">
                {title}
              </h2>
              <button
                type="button"
                onClick={onClose}
                aria-label="Close modal"
                className="inline-flex h-11 w-11 items-center justify-center rounded-lg border border-[#E2E8F0] bg-[#F8FAFC] text-[#475569] hover:text-[#0F172A] dark:border-[#334155] dark:bg-[#0F172A] dark:text-[#CBD5E1]"
              >
                <X className="h-5 w-5" aria-hidden="true" />
              </button>
            </div>
            <div className="overflow-y-auto p-6">{children}</div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

export function ConfirmDeleteModal({
  target,
  title = 'Delete Item?',
  description,
  deleting,
  onCancel,
  onConfirm,
}) {
  useEffect(() => {
    if (!target) return;
    const onKeyDown = (e) => {
      if (e.key === 'Escape' && !deleting) onCancel();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [deleting, onCancel, target]);

  return (
    <AnimatePresence>
      {target && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-[60] flex items-center justify-center bg-[#0F172A]/60 p-4 backdrop-blur-xs dark:bg-black/75"
        >
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-labelledby="confirm-delete-title"
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 12 }}
            transition={{ duration: 0.2, ease: EASE_OUT }}
            className="w-full max-w-md rounded-2xl border border-[#E2E8F0] bg-white p-6 shadow-[0_24px_60px_rgba(15,23,42,0.2)] dark:border-[#334155] dark:bg-[#1E293B]"
          >
            <h2
              id="confirm-delete-title"
              className="text-lg font-bold text-[#0F172A] dark:text-[#F8FAFC]"
            >
              {title}
            </h2>
            <p className="mt-2 text-sm text-[#475569] dark:text-[#CBD5E1]">
              {description}
            </p>

            <div className="mt-6 flex justify-end gap-3">
              <button
                type="button"
                disabled={deleting}
                onClick={onCancel}
                className="inline-flex min-h-[44px] items-center rounded-lg border border-[#E2E8F0] bg-[#F8FAFC] px-4 text-sm font-semibold text-[#0F172A] transition-colors hover:border-[#CBD5E1] dark:border-[#334155] dark:bg-[#0F172A] dark:text-[#F8FAFC]"
              >
                Cancel
              </button>
              <button
                type="button"
                disabled={deleting}
                onClick={onConfirm}
                className="inline-flex min-h-[44px] items-center gap-2 rounded-lg bg-red-600 px-4 text-sm font-semibold text-white transition-colors hover:bg-red-700 disabled:opacity-60"
              >
                {deleting ? (
                  <>
                    <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
                    <span>Deleting...</span>
                  </>
                ) : (
                  <span>Confirm Delete</span>
                )}
              </button>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
