export interface RotateOverlayProps {
  forceShow?: boolean;
  autoPortrait?: boolean;
}

export function RotateOverlay({
  forceShow = false,
  autoPortrait = true,
}: RotateOverlayProps) {
  const visibilityClass = forceShow
    ? "flex"
    : autoPortrait
      ? "hidden portrait:flex"
      : "hidden";

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="rotate-overlay-title"
      className={`${visibilityClass} fixed inset-0 z-40 flex-col items-center justify-center overflow-hidden bg-bg/98 p-6 text-center backdrop-blur-md`}
    >
      <div className="flex w-full max-w-xs flex-col items-center gap-5 rounded-3xl border border-[#232842] bg-surface/95 px-6 py-8 shadow-[0_24px_60px_rgba(0,0,0,0.65)]">
        <span className="font-pixel text-xs tracking-wider text-ink">wiiwooh</span>

        <div className="flex h-32 w-32 items-center justify-center rounded-2xl border border-[#14D9B5]/40 bg-recess">
          <svg viewBox="0 0 96 96" className="h-24 w-24" aria-hidden="true">
            {/* Portrait outline (dashed) */}
            <rect
              x="22"
              y="18"
              width="24"
              height="40"
              rx="4"
              fill="none"
              stroke="#8A94A8"
              strokeWidth="2"
              strokeDasharray="4 3"
              opacity="0.65"
            />
            {/* Rotation curved arrow */}
            <path
              d="M52 24a20 20 0 0 1 18 18"
              fill="none"
              stroke="#14D9B5"
              strokeWidth="3"
              strokeLinecap="round"
            />
            <polygon points="70,46 64,37 75,38" fill="#14D9B5" />
            {/* Landscape target outline (solid) */}
            <rect
              x="34"
              y="52"
              width="42"
              height="24"
              rx="5"
              fill="#161B2B"
              stroke="#F2F4F8"
              strokeWidth="2.5"
            />
            <circle cx="70" cy="64" r="2" fill="#14D9B5" />
          </svg>
        </div>

        <div>
          <h1 id="rotate-overlay-title" className="text-xl font-bold text-ink">
            Rotate your phone
          </h1>
          <p className="mt-2 text-sm leading-relaxed text-muted">
            Turn your device sideways into landscape mode to hold it like a controller.
          </p>
        </div>

        <div className="flex items-center gap-2 rounded-full border border-[#232842] bg-pill px-4 py-1.5">
          <span className="h-2 w-2 rounded-full bg-[#14D9B5]" aria-hidden="true" />
          <span className="font-mono text-xs font-bold tracking-wider text-ink">
            LANDSCAPE REQUIRED
          </span>
        </div>
      </div>
    </div>
  );
}
