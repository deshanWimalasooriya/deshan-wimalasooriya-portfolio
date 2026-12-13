import { useId, useRef, useState } from 'react';
import {
  AlertCircle,
  ArrowLeft,
  ArrowRight,
  ImagePlus,
  Link2,
  Loader2,
  Plus,
  Star,
  Trash2,
  UploadCloud,
} from 'lucide-react';
import {
  isCloudinaryConfigured,
  uploadImageToCloudinary,
} from '../lib/cloudinary';

export default function MultiImageUploader({
  images = [],
  onChange,
  label = 'Project Photos & Screenshots',
}) {
  const inputId = useId();
  const urlInputId = useId();
  const fileInputRef = useRef(null);

  const [dragging, setDragging] = useState(false);
  const [uploadingState, setUploadingState] = useState({
    active: false,
    current: 0,
    total: 0,
    percent: 0,
  });
  const [urlInput, setUrlInput] = useState('');
  const [error, setError] = useState('');

  const handleFiles = async (fileList) => {
    const files = Array.from(fileList || []).filter((f) =>
      f.type.startsWith('image/')
    );
    if (files.length === 0) {
      setError('Please select one or more image files (JPG, PNG, WebP, GIF).');
      return;
    }

    setError('');
    const uploadedUrls = [];

    for (let i = 0; i < files.length; i += 1) {
      setUploadingState({
        active: true,
        current: i + 1,
        total: files.length,
        percent: 0,
      });

      try {
        const secureUrl = await uploadImageToCloudinary(files[i], (pct) => {
          setUploadingState((prev) => ({ ...prev, percent: pct }));
        });
        if (secureUrl) {
          uploadedUrls.push(String(secureUrl).trim());
        }
      } catch (err) {
        setError(
          err?.message || `Failed to upload ${files[i].name}.`
        );
      }
    }

    if (uploadedUrls.length > 0) {
      onChange([...images, ...uploadedUrls]);
    }

    setUploadingState({ active: false, current: 0, total: 0, percent: 0 });
    if (fileInputRef.current) {
      fileInputRef.current.value = '';
    }
  };

  const handleDrop = (e) => {
    e.preventDefault();
    setDragging(false);
    if (!isCloudinaryConfigured || uploadingState.active) return;
    if (e.dataTransfer?.files?.length) {
      handleFiles(e.dataTransfer.files);
    }
  };

  const handleAddUrl = () => {
    const trimmed = urlInput.trim();
    if (!trimmed) return;
    try {
      const parsed = new URL(trimmed);
      if (parsed.protocol !== 'https:' && parsed.protocol !== 'http:') {
        setError('Please enter a valid http:// or https:// image URL.');
        return;
      }
    } catch {
      setError('Please enter a valid image URL.');
      return;
    }

    setError('');
    onChange([...images, trimmed]);
    setUrlInput('');
  };

  const handleMove = (index, direction) => {
    const target = index + direction;
    if (target < 0 || target >= images.length) return;
    const next = [...images];
    const [moved] = next.splice(index, 1);
    next.splice(target, 0, moved);
    onChange(next);
  };

  const handleSetCover = (index) => {
    if (index <= 0 || index >= images.length) return;
    const next = [...images];
    const [picked] = next.splice(index, 1);
    next.unshift(picked);
    onChange(next);
  };

  const handleRemove = (index) => {
    onChange(images.filter((_, idx) => idx !== index));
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
        <span className="font-mono text-xs text-[#64748B] dark:text-[#94A3B8]">
          {images.length} {images.length === 1 ? 'photo' : 'photos'}
        </span>
      </div>

      {/* Drag & Drop / Multi-File Picker */}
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
            multiple
            accept="image/*"
            onChange={(e) => handleFiles(e.target.files)}
            className="sr-only"
          />

          {uploadingState.active ? (
            <div className="space-y-2 py-2">
              <div className="flex items-center justify-center gap-2 font-mono text-xs font-medium text-[#2563EB] dark:text-[#38BDF8]">
                <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
                <span>
                  Uploading {uploadingState.current} of {uploadingState.total}... (
                  {uploadingState.percent}%)
                </span>
              </div>
              <div className="mx-auto h-1.5 w-full max-w-xs overflow-hidden rounded-full bg-[#E2E8F0] dark:bg-[#334155]">
                <div
                  className="h-full bg-[#2563EB] transition-all dark:bg-[#38BDF8]"
                  style={{ width: `${uploadingState.percent}%` }}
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
                Drag &amp; drop multiple screenshots (JPG, PNG, WebP, GIF • max 5 MB each)
              </p>
              <button
                type="button"
                onClick={() => fileInputRef.current?.click()}
                className="inline-flex min-h-[44px] items-center gap-2 rounded-lg border border-[#E2E8F0] bg-white px-4 text-xs font-semibold text-[#0F172A] shadow-[0_1px_2px_rgba(15,23,42,0.04)] transition-colors hover:border-[#2563EB] hover:text-[#2563EB] dark:border-[#334155] dark:bg-[#1E293B] dark:text-[#F8FAFC] dark:hover:border-[#38BDF8] dark:hover:text-[#38BDF8]"
              >
                <ImagePlus className="h-4 w-4" strokeWidth={1.75} aria-hidden="true" />
                <span>Select Multiple Images</span>
              </button>
            </div>
          )}
        </div>
      ) : (
        <p className="font-mono text-[11px] text-[#64748B] dark:text-[#94A3B8]">
          Cloudinary upload unavailable (missing VITE_CLOUDINARY_* env vars). Add image URLs manually below.
        </p>
      )}

      {/* Manual URL Append Input */}
      <div className="flex flex-col gap-2 sm:flex-row">
        <div className="relative flex-1">
          <Link2
            className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-[#64748B] dark:text-[#94A3B8]"
            aria-hidden="true"
          />
          <input
            id={urlInputId}
            type="url"
            value={urlInput}
            onChange={(e) => {
              setError('');
              setUrlInput(e.target.value);
            }}
            onKeyDown={(e) => {
              if (e.key === 'Enter') {
                e.preventDefault();
                handleAddUrl();
              }
            }}
            placeholder="Paste HTTPS image URL to append..."
            className="min-h-[44px] w-full rounded-lg border border-[#E2E8F0] bg-[#F8FAFC] pr-3.5 pl-10 text-sm text-[#0F172A] placeholder-[#64748B] transition-colors focus:border-[#2563EB] focus:outline-none dark:border-[#334155] dark:bg-[#0F172A] dark:text-[#F8FAFC] dark:focus:border-[#38BDF8]"
          />
        </div>
        <button
          type="button"
          onClick={handleAddUrl}
          className="inline-flex min-h-[44px] shrink-0 items-center justify-center gap-1.5 rounded-lg border border-[#E2E8F0] bg-[#F8FAFC] px-4 text-xs font-semibold text-[#0F172A] transition-colors hover:border-[#2563EB] hover:text-[#2563EB] dark:border-[#334155] dark:bg-[#0F172A] dark:text-[#F8FAFC] dark:hover:border-[#38BDF8]"
        >
          <Plus className="h-4 w-4" aria-hidden="true" />
          <span>Add URL</span>
        </button>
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

      {/* Visual Thumbnail Grid */}
      {images.length > 0 && (
        <div className="grid grid-cols-2 gap-3 pt-1 sm:grid-cols-3">
          {images.map((url, idx) => (
            <div
              key={`${idx}-${url}`}
              className="group overflow-hidden rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] p-2 dark:border-[#334155] dark:bg-[#0F172A]"
            >
              <div className="relative aspect-[16/10] overflow-hidden rounded-lg bg-slate-200 dark:bg-slate-800">
                <img
                  src={url}
                  alt={`Project photo ${idx + 1}`}
                  className="h-full w-full object-cover"
                />
                {idx === 0 && (
                  <span className="absolute top-1.5 left-1.5 rounded bg-[#2563EB] px-2 py-0.5 font-mono text-[10px] font-semibold text-white shadow-sm dark:bg-[#38BDF8] dark:text-[#0F172A]">
                    Cover
                  </span>
                )}
              </div>

              <div className="mt-2 flex flex-wrap items-center justify-between gap-1">
                <div className="flex items-center gap-1">
                  <button
                    type="button"
                    disabled={idx === 0}
                    onClick={() => handleMove(idx, -1)}
                    aria-label={`Move photo ${idx + 1} left`}
                    title="Move left"
                    className="inline-flex h-8 w-8 items-center justify-center rounded-md border border-[#E2E8F0] bg-white text-[#475569] transition-colors hover:border-[#2563EB] hover:text-[#2563EB] disabled:opacity-35 dark:border-[#334155] dark:bg-[#1E293B] dark:text-[#CBD5E1]"
                  >
                    <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
                  </button>
                  <button
                    type="button"
                    disabled={idx === images.length - 1}
                    onClick={() => handleMove(idx, 1)}
                    aria-label={`Move photo ${idx + 1} right`}
                    title="Move right"
                    className="inline-flex h-8 w-8 items-center justify-center rounded-md border border-[#E2E8F0] bg-white text-[#475569] transition-colors hover:border-[#2563EB] hover:text-[#2563EB] disabled:opacity-35 dark:border-[#334155] dark:bg-[#1E293B] dark:text-[#CBD5E1]"
                  >
                    <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </button>
                </div>

                <div className="flex items-center gap-1">
                  {idx > 0 && (
                    <button
                      type="button"
                      onClick={() => handleSetCover(idx)}
                      title="Set as Cover photo"
                      className="inline-flex h-8 items-center gap-1 rounded-md border border-[#E2E8F0] bg-white px-2 font-mono text-[10px] font-semibold text-[#0F172A] transition-colors hover:border-[#2563EB] hover:text-[#2563EB] dark:border-[#334155] dark:bg-[#1E293B] dark:text-[#F8FAFC]"
                    >
                      <Star className="h-3 w-3" aria-hidden="true" />
                      <span>Set Cover</span>
                    </button>
                  )}
                  <button
                    type="button"
                    onClick={() => handleRemove(idx)}
                    aria-label={`Remove photo ${idx + 1}`}
                    title="Remove photo"
                    className="inline-flex h-8 w-8 items-center justify-center rounded-md border border-red-200 bg-red-50 text-red-600 transition-colors hover:bg-red-100 dark:border-red-500/35 dark:bg-red-950/30 dark:text-red-300"
                  >
                    <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
