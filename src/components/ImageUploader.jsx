import { useEffect, useId, useRef, useState } from 'react';
import {
  AlertCircle,
  ImagePlus,
  Link2,
  Loader2,
  Trash2,
  UploadCloud,
} from 'lucide-react';
import {
  isCloudinaryConfigured,
  uploadImageToCloudinary,
} from '../lib/cloudinary';

export default function ImageUploader({
  value = '',
  onChange,
  label = 'Cover Image',
  placeholder = 'https://res.cloudinary.com/... or any image URL',
}) {
  const inputId = useId();
  const urlInputId = useId();
  const fileInputRef = useRef(null);

  const [dragging, setDragging] = useState(false);
  const [uploading, setUploading] = useState(false);
  const [progress, setProgress] = useState(0);
  const [error, setError] = useState('');
  const [previewFailed, setPreviewFailed] = useState(false);

  const trimmedValue = (value || '').trim();

  useEffect(() => {
    setPreviewFailed(false);
  }, [trimmedValue]);

  const handleFile = async (file) => {
    if (!file) return;
    setError('');
    setPreviewFailed(false);
    setUploading(true);
    setProgress(0);

    try {
      const secureUrl = await uploadImageToCloudinary(file, (pct) =>
        setProgress(pct)
      );
      onChange(String(secureUrl).trim());
    } catch (err) {
      setError(err?.message || 'Failed to upload image.');
    } finally {
      setUploading(false);
      setProgress(0);
      if (fileInputRef.current) {
        fileInputRef.current.value = '';
      }
    }
  };

  const handleDrop = (e) => {
    e.preventDefault();
    setDragging(false);
    if (!isCloudinaryConfigured || uploading) return;
    const file = e.dataTransfer?.files?.[0];
    if (file) handleFile(file);
  };

  return (
    <div className="space-y-3">
      <div className="flex items-center justify-between gap-2">
        <label
          htmlFor={urlInputId}
          className="block text-sm font-semibold text-[#0F172A] dark:text-[#F8FAFC]"
        >
          {label}
        </label>
        {trimmedValue && (
          <button
            type="button"
            onClick={() => {
              setError('');
              setPreviewFailed(false);
              onChange('');
            }}
            className="inline-flex min-h-[36px] items-center gap-1.5 rounded-md px-2.5 text-xs font-semibold text-red-600 transition-colors hover:bg-red-50 dark:text-red-400 dark:hover:bg-red-950/30"
          >
            <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Remove</span>
          </button>
        )}
      </div>

      {/* Preview Thumbnail (full aspect-preserving contain view) */}
      {trimmedValue && !previewFailed && (
        <div className="overflow-hidden rounded-lg border border-[#E2E8F0] bg-slate-100 p-2 dark:border-[#334155] dark:bg-slate-900">
          <img
            src={trimmedValue}
            alt={`${label} preview`}
            onError={() => setPreviewFailed(true)}
            className="mx-auto max-h-60 w-full rounded-lg object-contain"
          />
        </div>
      )}

      {trimmedValue && previewFailed && (
        <div
          role="alert"
          className="flex items-center gap-2 rounded-lg border border-amber-500/40 bg-amber-50 px-3 py-2 text-xs text-amber-800 dark:bg-amber-950/30 dark:text-amber-200"
        >
          <AlertCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
          <span>Unable to preview this URL. Verify it is a direct HTTPS image link.</span>
        </div>
      )}

      {/* Drag & Drop / File Picker */}
      {isCloudinaryConfigured ? (
        <div
          onDragOver={(e) => {
            e.preventDefault();
            setDragging(true);
          }}
          onDragLeave={() => setDragging(false)}
          onDrop={handleDrop}
          className={`rounded-xl border border-dashed p-4 text-center transition-colors ${
            dragging
              ? 'border-[#2563EB] bg-[#2563EB]/5 dark:border-[#38BDF8] dark:bg-[#38BDF8]/10'
              : 'border-[#CBD5E1] bg-[#F8FAFC] dark:border-[#475569] dark:bg-[#0F172A]'
          }`}
        >
          <input
            ref={fileInputRef}
            id={inputId}
            type="file"
            accept="image/jpeg,image/png,image/webp,image/gif"
            onChange={(e) => handleFile(e.target.files?.[0])}
            className="sr-only"
          />

          {uploading ? (
            <div className="space-y-2 py-2">
              <div className="flex items-center justify-center gap-2 font-mono text-xs font-medium text-[#2563EB] dark:text-[#38BDF8]">
                <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
                <span>Uploading to Cloudinary... {progress}%</span>
              </div>
              <div className="mx-auto h-1.5 w-full max-w-xs overflow-hidden rounded-full bg-[#E2E8F0] dark:bg-[#334155]">
                <div
                  className="h-full bg-[#2563EB] transition-all dark:bg-[#38BDF8]"
                  style={{ width: `${progress}%` }}
                />
              </div>
            </div>
          ) : (
            <div className="flex flex-col items-center justify-center gap-2 py-1">
              <UploadCloud
                className="h-5 w-5 text-[#2563EB] dark:text-[#38BDF8]"
                strokeWidth={1.75}
                aria-hidden="true"
              />
              <p className="text-xs text-[#475569] dark:text-[#CBD5E1]">
                Drag &amp; drop an image (JPG, PNG, WebP, GIF • max 5 MB) or
              </p>
              <button
                type="button"
                onClick={() => fileInputRef.current?.click()}
                className="inline-flex min-h-[44px] items-center gap-2 rounded-lg border border-[#E2E8F0] bg-white px-4 text-xs font-semibold text-[#0F172A] shadow-[0_1px_2px_rgba(15,23,42,0.04)] transition-colors hover:border-[#2563EB] hover:text-[#2563EB] dark:border-[#334155] dark:bg-[#1E293B] dark:text-[#F8FAFC] dark:hover:border-[#38BDF8] dark:hover:text-[#38BDF8]"
              >
                <ImagePlus className="h-4 w-4" strokeWidth={1.75} aria-hidden="true" />
                <span>Choose Image File</span>
              </button>
            </div>
          )}
        </div>
      ) : (
        <p className="font-mono text-[11px] text-[#64748B] dark:text-[#94A3B8]">
          Cloudinary upload button unavailable (missing VITE_CLOUDINARY_* env vars). Paste an image URL below.
        </p>
      )}

      {/* Direct URL Fallback */}
      <div className="relative">
        <Link2
          className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-[#64748B] dark:text-[#94A3B8]"
          aria-hidden="true"
        />
        <input
          id={urlInputId}
          type="url"
          value={value}
          onChange={(e) => {
            setError('');
            setPreviewFailed(false);
            onChange(e.target.value);
          }}
          placeholder={
            isCloudinaryConfigured
              ? `Or paste image URL (${placeholder})`
              : placeholder
          }
          className="min-h-[44px] w-full rounded-lg border border-[#E2E8F0] bg-[#F8FAFC] pr-3.5 pl-10 text-sm text-[#0F172A] placeholder-[#64748B] transition-colors focus:border-[#2563EB] focus:outline-none dark:border-[#334155] dark:bg-[#0F172A] dark:text-[#F8FAFC] dark:focus:border-[#38BDF8]"
        />
      </div>

      {error && (
        <p
          role="alert"
          className="flex items-center gap-1.5 text-xs text-red-600 dark:text-red-400"
        >
          <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
          <span>{error}</span>
        </p>
      )}
    </div>
  );
}
