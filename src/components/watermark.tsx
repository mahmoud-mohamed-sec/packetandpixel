"use client";

import { Maximize } from "lucide-react";
import { useRef } from "react";

/**
 * Wraps a video or PDF viewer and tiles the viewer's identity over it, so a screenshot or recording can be traced.
 * Fullscreen is taken by this wrapper (not the video), which keeps the watermark visible.
 */
export function Watermark({
  text,
  fullscreenLabel,
  fullscreen = false,
  className = "",
  children,
}: {
  text: string;
  fullscreenLabel?: string;
  fullscreen?: boolean;
  className?: string;
  children: React.ReactNode;
}) {
  const box = useRef<HTMLDivElement>(null);
  const safe = text.replace(/[<>&"']/g, "");
  const svg = `<svg xmlns='http://www.w3.org/2000/svg' width='300' height='170'><text x='50%' y='50%' text-anchor='middle' transform='rotate(-22 150 85)' font-family='Arial,sans-serif' font-size='15' font-weight='600' fill='%23ffffff' fill-opacity='0.16' stroke='%23000000' stroke-opacity='0.12' stroke-width='0.6'>${safe}</text></svg>`;
  return (
    <div ref={box} className={`relative overflow-hidden bg-black ${className}`}>
      {children}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 z-10 select-none"
        style={{ backgroundImage: `url("data:image/svg+xml;utf8,${svg}")` }}
      />
      {fullscreen && (
        <button
          type="button"
          aria-label={fullscreenLabel}
          title={fullscreenLabel}
          onClick={() => {
            const el = box.current;
            if (!el) return;
            if (document.fullscreenElement) void document.exitFullscreen();
            else void el.requestFullscreen?.();
          }}
          className="absolute end-3 top-3 z-20 grid size-9 place-items-center rounded-lg bg-black/60 text-white opacity-70 hover:opacity-100"
        >
          <Maximize size={16} aria-hidden />
        </button>
      )}
    </div>
  );
}
