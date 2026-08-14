"use client";

import { useRef, useState } from "react";

export default function SeekBar({
  progress,
  onScrub,
}: {
  /** 0–1 */
  progress: number;
  onScrub: (fraction: number) => void;
}) {
  const trackRef = useRef<HTMLDivElement>(null);
  const [dragging, setDragging] = useState(false);
  const pct = Math.min(1, Math.max(0, progress)) * 100;

  const seekFromClientX = (clientX: number) => {
    const el = trackRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const fraction = (clientX - rect.left) / rect.width;
    onScrub(Math.min(1, Math.max(0, fraction)));
  };

  return (
    <div
      ref={trackRef}
      role="slider"
      tabIndex={0}
      aria-label="Seek"
      aria-valuemin={0}
      aria-valuemax={100}
      aria-valuenow={Math.round(pct)}
      className="group relative flex h-6 w-full cursor-pointer touch-none items-center focus:outline-none"
      onPointerDown={(e) => {
        setDragging(true);
        (e.currentTarget as HTMLDivElement).setPointerCapture(e.pointerId);
        seekFromClientX(e.clientX);
      }}
      onPointerMove={(e) => {
        if (dragging) seekFromClientX(e.clientX);
      }}
      onPointerUp={() => setDragging(false)}
      onKeyDown={(e) => {
        if (e.key === "ArrowRight" || e.key === "ArrowUp") {
          e.preventDefault();
          onScrub(Math.min(1, progress + 0.02));
        }
        if (e.key === "ArrowLeft" || e.key === "ArrowDown") {
          e.preventDefault();
          onScrub(Math.max(0, progress - 0.02));
        }
      }}
    >
      <div className="relative h-[3px] w-full rounded-full bg-white/15">
        <div
          className="absolute inset-y-0 left-0 rounded-full bg-gold shadow-[0_0_10px_2px_rgba(232,177,104,0.55)]"
          style={{ width: `${pct}%` }}
        />
        <div
          className="pointer-events-none absolute top-1/2 h-3 w-3 -translate-x-1/2 -translate-y-1/2 rounded-full bg-gold-soft opacity-0 shadow-[0_0_6px_rgba(232,177,104,0.85)] transition-opacity duration-150 group-hover:opacity-100 group-focus-visible:opacity-100"
          style={{ left: `${pct}%` }}
        />
      </div>
    </div>
  );
}
