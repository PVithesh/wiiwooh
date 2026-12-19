import type { ReactNode } from "react";

interface ControllerShellProps {
  stepLabel: string;
  ledColor?: string;
  children: ReactNode;
}

export function ControllerShell({
  stepLabel,
  ledColor = "#14D9B5",
  children,
}: ControllerShellProps) {
  return (
    <div className="flex h-dvh w-screen items-center justify-center overflow-hidden bg-bg p-2 sm:p-3">
      <section
        aria-label="Controller setup"
        className="animate-join relative flex h-full max-h-[374px] w-full max-w-[820px] flex-col overflow-hidden rounded-2xl border border-[#232842] bg-surface/95 shadow-[0_20px_50px_rgba(0,0,0,0.55)]"
      >
        {/* Subtle left & right handheld grip accents */}
        <span
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-8 left-1.5 w-1 rounded-full bg-[#232842]/80"
        />
        <span
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-8 right-1.5 w-1 rounded-full bg-[#232842]/80"
        />

        {/* Compact top hardware bar */}
        <header className="flex shrink-0 items-center justify-between border-b border-[#232842] bg-recess/90 px-4 py-2 sm:px-6">
          <div className="flex items-center gap-2.5">
            <span className="font-pixel text-[11px] tracking-wider text-ink sm:text-xs">
              wiiwooh
            </span>
            <span className="hidden text-xs font-medium text-[#14D9B5] sm:inline">
              Swing. Tilt. Play.
            </span>
          </div>

          <div className="flex items-center gap-2 rounded-full border border-[#232842] bg-pill px-3 py-1">
            <span
              aria-hidden="true"
              className="h-2 w-2 rounded-full"
              style={{ backgroundColor: ledColor, boxShadow: `0 0 8px ${ledColor}` }}
            />
            <span className="font-mono text-[11px] font-bold tracking-wider text-ink">
              {stepLabel}
            </span>
          </div>
        </header>

        {/* Main recessed viewport */}
        <div className="min-h-0 flex-1 overflow-hidden px-4 py-2.5 sm:px-6 sm:py-3.5">
          {children}
        </div>
      </section>
    </div>
  );
}
