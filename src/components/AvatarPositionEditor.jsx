import { useRef, useState } from 'react';
import { Crosshair, Move, RotateCcw, ZoomIn } from 'lucide-react';
import { clampNumber } from '../lib/firebase';

export default function AvatarPositionEditor({
  avatarUrl,
  positionX = 50,
  positionY = 50,
  zoom = 1,
  fullName = 'Deshan Wimalasooriya',
  onChange,
}) {
  const frameRef = useRef(null);
  const dragStartRef = useRef(null);
  const [isDragging, setIsDragging] = useState(false);
  const [isAdjusting, setIsAdjusting] = useState(false);
  const [imgFailed, setImgFailed] = useState(false);

  const safeX = clampNumber(positionX, 0, 100, 50);
  const safeY = clampNumber(positionY, 0, 100, 50);
  const safeZoom = clampNumber(zoom, 1, 2.5, 1);

  const updateFraming = (next) => {
    onChange({
      avatarPositionX: Math.round(clampNumber(next.x ?? safeX, 0, 100, 50)),
      avatarPositionY: Math.round(clampNumber(next.y ?? safeY, 0, 100, 50)),
      avatarZoom: Number(clampNumber(next.zoom ?? safeZoom, 1, 2.5, 1).toFixed(2)),
    });
  };

  const handlePointerDown = (e) => {
    if (!avatarUrl || imgFailed) return;
    e.preventDefault();
    frameRef.current?.setPointerCapture?.(e.pointerId);
    dragStartRef.current = {
      clientX: e.clientX,
      clientY: e.clientY,
      startX: safeX,
      startY: safeY,
    };
    setIsDragging(true);
    setIsAdjusting(true);
  };

  const handlePointerMove = (e) => {
    if (!isDragging || !dragStartRef.current || !frameRef.current) return;
    const rect = frameRef.current.getBoundingClientRect();
    if (!rect.width || !rect.height) return;

    const dx = e.clientX - dragStartRef.current.clientX;
    const dy = e.clientY - dragStartRef.current.clientY;

    // Dragging right shifts focal point left so image follows pointer naturally
    const sensitivity = 100 / Math.max(rect.width * 0.85, 80);
    const nextX = dragStartRef.current.startX - dx * sensitivity;
    const nextY = dragStartRef.current.startY - dy * sensitivity;

    updateFraming({ x: nextX, y: nextY });
  };

  const handlePointerUp = (e) => {
    if (!isDragging) return;
    frameRef.current?.releasePointerCapture?.(e.pointerId);
    dragStartRef.current = null;
    setIsDragging(false);
    setIsAdjusting(false);
  };

  if (!avatarUrl) {
    return (
      <div className="rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] p-4 text-xs text-[#64748B] dark:border-[#334155] dark:bg-[#0F172A] dark:text-[#94A3B8]">
        Upload or paste a Profile Avatar URL above to unlock interactive drag-to-center and zoom framing controls.
      </div>
    );
  }

  return (
    <div className="rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] p-4 sm:p-5 dark:border-[#334155] dark:bg-[#0F172A]">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-2">
          <Crosshair
            className="h-4 w-4 text-[#2563EB] dark:text-[#38BDF8]"
            aria-hidden="true"
          />
          <span className="font-mono text-xs font-semibold text-[#0F172A] uppercase dark:text-[#F8FAFC]">
            Avatar Framing Studio
          </span>
        </div>
        <span className="inline-flex items-center gap-1 font-mono text-[11px] text-[#64748B] dark:text-[#94A3B8]">
          <Move className="h-3 w-3" aria-hidden="true" />
          Drag photo or use sliders
        </span>
      </div>

      <div className="mt-4 grid grid-cols-1 items-center gap-6 sm:grid-cols-12">
        {/* Live Hero-Matched Preview Frame */}
        <div className="flex flex-col items-center gap-2 sm:col-span-4">
          <div
            ref={frameRef}
            onPointerDown={handlePointerDown}
            onPointerMove={handlePointerMove}
            onPointerUp={handlePointerUp}
            onPointerCancel={handlePointerUp}
            role="application"
            aria-label="Drag profile photo to adjust horizontal and vertical framing"
            className={`relative h-32 w-32 touch-none overflow-hidden rounded-2xl border-2 bg-slate-100 shadow-sm dark:bg-slate-900 ${
              isDragging
                ? 'cursor-grabbing border-[#2563EB] dark:border-[#38BDF8]'
                : 'cursor-grab border-[#CBD5E1] dark:border-[#475569]'
            }`}
          >
            {!imgFailed ? (
              <img
                src={avatarUrl}
                alt={fullName}
                draggable={false}
                onLoad={() => setImgFailed(false)}
                onError={() => setImgFailed(true)}
                className="h-full w-full select-none object-cover"
                style={{
                  objectPosition: `${safeX}% ${safeY}%`,
                  transform: `scale(${safeZoom})`,
                  transformOrigin: `${safeX}% ${safeY}%`,
                }}
              />
            ) : (
              <div className="flex h-full w-full items-center justify-center font-mono text-xs text-red-500">
                Load failed
              </div>
            )}

            {/* Subtle Crosshair Center Guides while dragging/adjusting */}
            <div
              aria-hidden="true"
              className={`pointer-events-none absolute inset-0 transition-opacity duration-150 ${
                isAdjusting ? 'opacity-100' : 'opacity-25'
              }`}
            >
              <div className="absolute top-0 bottom-0 left-1/2 w-px -translate-x-1/2 bg-white/80 shadow-[0_0_2px_rgba(0,0,0,0.6)]" />
              <div className="absolute top-1/2 right-0 left-0 h-px -translate-y-1/2 bg-white/80 shadow-[0_0_2px_rgba(0,0,0,0.6)]" />
              <div className="absolute top-1/2 left-1/2 h-3 w-3 -translate-x-1/2 -translate-y-1/2 rounded-full border border-white/90" />
            </div>
          </div>

          <span className="font-mono text-[11px] text-[#64748B] dark:text-[#94A3B8]">
            X: {safeX}% • Y: {safeY}% • {safeZoom.toFixed(2)}x
          </span>
        </div>

        {/* Precision Sliders & Presets */}
        <div className="space-y-3.5 sm:col-span-8">
          <div>
            <div className="flex items-center justify-between text-xs font-medium text-[#0F172A] dark:text-[#F8FAFC]">
              <label htmlFor="avatar-pos-x">Horizontal Position (X)</label>
              <span className="font-mono text-[#2563EB] dark:text-[#38BDF8]">
                {safeX}%
              </span>
            </div>
            <input
              id="avatar-pos-x"
              type="range"
              min={0}
              max={100}
              step={1}
              value={safeX}
              onPointerDown={() => setIsAdjusting(true)}
              onPointerUp={() => setIsAdjusting(false)}
              onChange={(e) => updateFraming({ x: Number(e.target.value) })}
              className="mt-1.5 h-2 w-full cursor-pointer accent-[#2563EB] dark:accent-[#38BDF8]"
            />
          </div>

          <div>
            <div className="flex items-center justify-between text-xs font-medium text-[#0F172A] dark:text-[#F8FAFC]">
              <label htmlFor="avatar-pos-y">Vertical Position (Y)</label>
              <span className="font-mono text-[#2563EB] dark:text-[#38BDF8]">
                {safeY}%
              </span>
            </div>
            <input
              id="avatar-pos-y"
              type="range"
              min={0}
              max={100}
              step={1}
              value={safeY}
              onPointerDown={() => setIsAdjusting(true)}
              onPointerUp={() => setIsAdjusting(false)}
              onChange={(e) => updateFraming({ y: Number(e.target.value) })}
              className="mt-1.5 h-2 w-full cursor-pointer accent-[#2563EB] dark:accent-[#38BDF8]"
            />
          </div>

          <div>
            <div className="flex items-center justify-between text-xs font-medium text-[#0F172A] dark:text-[#F8FAFC]">
              <label htmlFor="avatar-zoom" className="inline-flex items-center gap-1.5">
                <ZoomIn className="h-3.5 w-3.5 text-[#2563EB] dark:text-[#38BDF8]" aria-hidden="true" />
                <span>Zoom</span>
              </label>
              <span className="font-mono text-[#2563EB] dark:text-[#38BDF8]">
                {safeZoom.toFixed(2)}x
              </span>
            </div>
            <input
              id="avatar-zoom"
              type="range"
              min={1}
              max={2.5}
              step={0.05}
              value={safeZoom}
              onPointerDown={() => setIsAdjusting(true)}
              onPointerUp={() => setIsAdjusting(false)}
              onChange={(e) => updateFraming({ zoom: Number(e.target.value) })}
              className="mt-1.5 h-2 w-full cursor-pointer accent-[#2563EB] dark:accent-[#38BDF8]"
            />
          </div>

          {/* Quick Presets */}
          <div className="flex flex-wrap gap-2 pt-1">
            <button
              type="button"
              onClick={() => updateFraming({ x: 50, y: 50 })}
              className="inline-flex min-h-[36px] items-center rounded-lg border border-[#E2E8F0] bg-white px-2.5 font-mono text-[11px] font-semibold text-[#0F172A] transition-colors hover:border-[#2563EB] hover:text-[#2563EB] dark:border-[#334155] dark:bg-[#1E293B] dark:text-[#F8FAFC] dark:hover:border-[#38BDF8]"
            >
              Center (50% / 50%)
            </button>
            <button
              type="button"
              onClick={() => updateFraming({ x: 50, y: 25 })}
              className="inline-flex min-h-[36px] items-center rounded-lg border border-[#E2E8F0] bg-white px-2.5 font-mono text-[11px] font-semibold text-[#0F172A] transition-colors hover:border-[#2563EB] hover:text-[#2563EB] dark:border-[#334155] dark:bg-[#1E293B] dark:text-[#F8FAFC] dark:hover:border-[#38BDF8]"
            >
              Top-Center (Faces: 50% / 25%)
            </button>
            <button
              type="button"
              onClick={() => updateFraming({ zoom: 1 })}
              className="inline-flex min-h-[36px] items-center gap-1 rounded-lg border border-[#E2E8F0] bg-white px-2.5 font-mono text-[11px] font-semibold text-[#475569] transition-colors hover:border-[#CBD5E1] hover:text-[#0F172A] dark:border-[#334155] dark:bg-[#1E293B] dark:text-[#CBD5E1]"
            >
              <RotateCcw className="h-3 w-3" aria-hidden="true" />
              <span>Reset Zoom</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
