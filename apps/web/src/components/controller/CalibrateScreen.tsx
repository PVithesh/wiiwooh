import { ControllerShell } from "./ControllerShell";
import type { CalibrateState } from "./types";

export interface CalibrateScreenProps {
  status: CalibrateState;
  onCalibrate: () => void;
  onContinue?: () => void;
}

export function CalibrateScreen({
  status,
  onCalibrate,
  onContinue,
}: CalibrateScreenProps) {
  const isSuccess = status === "success";
  const accentHex = isSuccess ? "#14D9B5" : "#F59E0B";

  return (
    <ControllerShell
      stepLabel={isSuccess ? "STEP 3/3 · CALIBRATED" : "STEP 3/3 · CALIBRATE"}
      ledColor={accentHex}
    >
      <div className="flex h-full items-center gap-4 sm:gap-6">
        {/* Recessed targeting reticle LCD */}
        <div
          className={`flex h-36 w-36 shrink-0 flex-col items-center justify-center rounded-2xl border bg-recess sm:h-44 sm:w-44 ${
            isSuccess ? "border-[#14D9B5]/60" : "border-[#F59E0B]/50"
          }`}
        >
          <svg viewBox="0 0 100 100" className="h-24 w-24 sm:h-28 sm:w-28" aria-hidden="true">
            <circle
              cx="50"
              cy="50"
              r="34"
              fill="none"
              stroke={accentHex}
              strokeWidth="2"
              strokeDasharray={isSuccess ? undefined : "6 5"}
              opacity="0.8"
            />
            <circle cx="50" cy="50" r="18" fill="none" stroke="#232842" strokeWidth="2" />
            <line x1="50" y1="10" x2="50" y2="24" stroke={accentHex} strokeWidth="2.5" strokeLinecap="round" />
            <line x1="50" y1="76" x2="50" y2="90" stroke={accentHex} strokeWidth="2.5" strokeLinecap="round" />
            <line x1="10" y1="50" x2="24" y2="50" stroke={accentHex} strokeWidth="2.5" strokeLinecap="round" />
            <line x1="76" y1="50" x2="90" y2="50" stroke={accentHex} strokeWidth="2.5" strokeLinecap="round" />
            {isSuccess ? (
              <path
                d="M40 50l7 7 14-14"
                fill="none"
                stroke="#14D9B5"
                strokeWidth="4"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            ) : (
              <circle cx="50" cy="50" r="5" fill="#F59E0B" />
            )}
          </svg>
          <span
            className="mt-1 font-mono text-[10px] font-bold tracking-widest"
            style={{ color: accentHex }}
          >
            {isSuccess ? "0.0° LOCKED" : "CENTER AIM"}
          </span>
        </div>

        {/* Instructions and action controls */}
        <div className="flex min-w-0 flex-1 flex-col justify-center gap-2.5">
          <div>
            <p
              className="font-mono text-[11px] font-bold uppercase tracking-widest"
              style={{ color: accentHex }}
            >
              {isSuccess ? "CALIBRATION COMPLETE" : "ALIGN CONTROLLER"}
            </p>
            <h1 className="mt-0.5 text-lg font-bold text-ink sm:text-xl">
              {isSuccess ? "Aim locked and ready!" : "Point your phone at the screen"}
            </h1>
            <p className="mt-1 text-xs leading-relaxed text-muted sm:text-sm">
              {isSuccess
                ? "Your center position is calibrated. You can jump straight into the lobby or recalibrate anytime."
                : "Hold your phone flat in landscape, point the top edge comfortably toward the host screen, then tap Calibrate."}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2.5 pt-0.5">
            {isSuccess ? (
              <>
                {onContinue && (
                  <button
                    type="button"
                    onClick={onContinue}
                    className="min-h-12 min-w-12 cursor-pointer rounded-xl bg-[#14D9B5] px-6 py-3 text-sm font-bold uppercase tracking-wider text-[#0e111b] shadow-[0_6px_20px_rgba(20,217,181,0.3)] active:translate-y-0.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ink"
                  >
                    Enter Lobby
                  </button>
                )}
                <button
                  type="button"
                  onClick={onCalibrate}
                  className="min-h-12 min-w-12 cursor-pointer rounded-xl border border-[#2b3252] bg-pill px-5 py-3 text-sm font-semibold text-ink hover:border-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ink"
                >
                  Recalibrate
                </button>
              </>
            ) : (
              <button
                type="button"
                onClick={onCalibrate}
                className="min-h-12 min-w-12 cursor-pointer rounded-xl bg-gradient-to-b from-[#6657FF] to-[#4B3BEB] px-6 py-3 text-sm font-bold uppercase tracking-wider text-white shadow-[0_6px_20px_rgba(91,75,255,0.4)] active:translate-y-0.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ink"
              >
                Calibrate
              </button>
            )}
          </div>
        </div>
      </div>
    </ControllerShell>
  );
}
