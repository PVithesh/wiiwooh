import { ControllerShell } from "./ControllerShell";
import type { MotionPermissionState } from "./types";

export interface MotionPermissionScreenProps {
  status: MotionPermissionState;
  onEnableMotion: () => void;
  onRetry: () => void;
  onContinue?: () => void;
}

interface StateConfig {
  badge: string;
  led: string;
  accentText: string;
  ringBorder: string;
  title: string;
  description: string;
  extraTip?: string;
}

const STATE_CONFIG: Record<MotionPermissionState, StateConfig> = {
  "not-asked": {
    badge: "MOTION ACCESS",
    led: "#7C8CFF",
    accentText: "text-accent",
    ringBorder: "border-accent/50",
    title: "Enable motion controls",
    description:
      "Allow access to your phone's motion sensors so you can swing, aim, and tilt directly in real time.",
  },
  granted: {
    badge: "MOTION READY",
    led: "#14D9B5",
    accentText: "text-[#14D9B5]",
    ringBorder: "border-[#14D9B5]/60",
    title: "Motion access granted",
    description:
      "Your gyroscope and accelerometer are active. Continue to center your controller before playing.",
  },
  denied: {
    badge: "ACCESS DENIED",
    led: "#EF4444",
    accentText: "text-[#EF4444]",
    ringBorder: "border-[#EF4444]/60",
    title: "Motion permission was denied",
    description:
      "We need motion sensor permission to track your swings and aim. Check browser site permissions, then try again.",
  },
  unavailable: {
    badge: "UNAVAILABLE",
    led: "#F59E0B",
    accentText: "text-[#F59E0B]",
    ringBorder: "border-[#F59E0B]/60",
    title: "Motion sensors unavailable",
    description:
      "Sensors could not be reached right now. Make sure the page is opened over HTTPS and motion access is enabled in device settings.",
  },
  unsupported: {
    badge: "UNSUPPORTED",
    led: "#F59E0B",
    accentText: "text-[#F59E0B]",
    ringBorder: "border-[#F59E0B]/50",
    title: "Motion isn't supported here",
    description:
      "This device or browser does not provide motion sensors required for controller play.",
    extraTip:
      "What to do instead: Open this room link on an Android phone (Chrome) or iPhone (Safari), or scan the QR code on the host screen.",
  },
};

function MotionGraphic({ status, ringBorder }: { status: MotionPermissionState; ringBorder: string }) {
  const stroke =
    status === "granted"
      ? "#14D9B5"
      : status === "denied"
        ? "#EF4444"
        : status === "not-asked"
          ? "#7C8CFF"
          : "#F59E0B";

  return (
    <div
      className={`flex h-36 w-36 shrink-0 flex-col items-center justify-center rounded-2xl border bg-recess sm:h-44 sm:w-44 ${ringBorder}`}
    >
      <svg viewBox="0 0 96 96" className="h-24 w-24 sm:h-28 sm:w-28" aria-hidden="true">
        {/* Motion arcs */}
        <path
          d="M16 48a32 32 0 0 1 12-25"
          fill="none"
          stroke={stroke}
          strokeWidth="3"
          strokeLinecap="round"
          opacity={status === "denied" || status === "unsupported" ? 0.25 : 0.9}
        />
        <path
          d="M80 48a32 32 0 0 1-12 25"
          fill="none"
          stroke={stroke}
          strokeWidth="3"
          strokeLinecap="round"
          opacity={status === "denied" || status === "unsupported" ? 0.25 : 0.9}
        />
        {/* Landscape phone silhouette */}
        <rect
          x="26"
          y="33"
          width="44"
          height="30"
          rx="6"
          fill="#161B2B"
          stroke="#F2F4F8"
          strokeWidth="2.5"
        />
        <circle cx="64" cy="48" r="2" fill="#8A94A8" />
        {/* State badge inside screen */}
        {status === "granted" && (
          <path
            d="M41 48l4.5 4.5L55 43"
            fill="none"
            stroke="#14D9B5"
            strokeWidth="3.2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        )}
        {status === "denied" && (
          <path
            d="M43 43l10 10M53 43L43 53"
            fill="none"
            stroke="#EF4444"
            strokeWidth="3.2"
            strokeLinecap="round"
          />
        )}
        {(status === "unavailable" || status === "unsupported") && (
          <g fill="#F59E0B">
            <rect x="46.5" y="40" width="3" height="10" rx="1.5" />
            <circle cx="48" cy="54" r="2" />
          </g>
        )}
        {status === "not-asked" && (
          <circle cx="48" cy="48" r="5" fill="#7C8CFF" />
        )}
      </svg>
    </div>
  );
}

export function MotionPermissionScreen({
  status,
  onEnableMotion,
  onRetry,
  onContinue,
}: MotionPermissionScreenProps) {
  const cfg = STATE_CONFIG[status];

  return (
    <ControllerShell stepLabel={`STEP 2/3 · ${cfg.badge}`} ledColor={cfg.led}>
      <div className="flex h-full items-center gap-4 sm:gap-6">
        <MotionGraphic status={status} ringBorder={cfg.ringBorder} />

        <div className="flex min-w-0 flex-1 flex-col justify-center gap-2.5">
          <div>
            <p className={`font-mono text-[11px] font-bold uppercase tracking-widest ${cfg.accentText}`}>
              {cfg.badge}
            </p>
            <h1 className="mt-0.5 text-lg font-bold text-ink sm:text-xl">{cfg.title}</h1>
            <p className="mt-1 text-xs leading-relaxed text-muted sm:text-sm">{cfg.description}</p>
          </div>

          {cfg.extraTip && (
            <div
              role="note"
              className="rounded-xl border border-[#F59E0B]/40 bg-recess px-3 py-2 text-xs leading-snug text-ink"
            >
              {cfg.extraTip}
            </div>
          )}

          <div className="flex flex-wrap items-center gap-2.5 pt-0.5">
            {status === "not-asked" && (
              <button
                type="button"
                onClick={onEnableMotion}
                className="min-h-12 min-w-12 cursor-pointer rounded-xl bg-gradient-to-b from-[#6657FF] to-[#4B3BEB] px-6 py-3 text-sm font-bold uppercase tracking-wider text-white shadow-[0_6px_20px_rgba(91,75,255,0.4)] active:translate-y-0.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ink"
              >
                Enable Motion
              </button>
            )}

            {status === "granted" && (
              <button
                type="button"
                onClick={onContinue ?? onEnableMotion}
                className="min-h-12 min-w-12 cursor-pointer rounded-xl bg-[#14D9B5] px-6 py-3 text-sm font-bold uppercase tracking-wider text-[#0e111b] shadow-[0_6px_20px_rgba(20,217,181,0.3)] active:translate-y-0.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ink"
              >
                Continue to Calibrate
              </button>
            )}

            {(status === "denied" || status === "unavailable") && (
              <button
                type="button"
                onClick={onRetry}
                className="min-h-12 min-w-12 cursor-pointer rounded-xl bg-gradient-to-b from-[#6657FF] to-[#4B3BEB] px-6 py-3 text-sm font-bold uppercase tracking-wider text-white shadow-[0_6px_20px_rgba(91,75,255,0.35)] active:translate-y-0.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ink"
              >
                Retry
              </button>
            )}
          </div>
        </div>
      </div>
    </ControllerShell>
  );
}
