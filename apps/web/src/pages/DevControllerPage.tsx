import { useState } from "react";
import { useSearchParams } from "react-router-dom";
import {
  CalibrateScreen,
  JoinScreen,
  MotionPermissionScreen,
  PLAYER_COLOR_OPTIONS,
  RotateOverlay,
  type ControllerDevState,
  type JoinPayload,
} from "../components/controller";
import type { PlayerColor } from "../theme/playerColors";

const DEV_STATES: readonly { id: ControllerDevState; label: string }[] = [
  { id: "join", label: "Join" },
  { id: "motion-not-asked", label: "Motion: Not Asked" },
  { id: "motion-granted", label: "Motion: Granted" },
  { id: "motion-denied", label: "Motion: Denied" },
  { id: "motion-unsupported", label: "Motion: Unsupported" },
  { id: "motion-unavailable", label: "Motion: Unavailable" },
  { id: "calibrate-waiting", label: "Calibrate: Waiting" },
  { id: "calibrate-success", label: "Calibrate: Success" },
  { id: "rotate", label: "Rotate Phone" },
];

const VALID_STATES = new Set<string>(DEV_STATES.map((item) => item.id));

function parseInitialState(raw: string | null): ControllerDevState {
  if (raw && VALID_STATES.has(raw)) return raw as ControllerDevState;
  return "join";
}

export default function DevControllerPage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const [activeState, setActiveState] = useState<ControllerDevState>(() =>
    parseInitialState(searchParams.get("state")),
  );
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [takenColors, setTakenColors] = useState<PlayerColor[]>(["orange"]);
  const [initialRoomCode, setInitialRoomCode] = useState("WKYZ");
  const [lastCallback, setLastCallback] = useState("Tap any action button to test callbacks");

  const hideToggle = searchParams.get("dev") === "0";

  const selectState = (next: ControllerDevState) => {
    setActiveState(next);
    setDrawerOpen(false);
    const nextParams = new URLSearchParams(searchParams);
    nextParams.set("state", next);
    setSearchParams(nextParams, { replace: true });
  };

  const toggleTakenColor = (color: PlayerColor) => {
    setTakenColors((prev) =>
      prev.includes(color) ? prev.filter((item) => item !== color) : [...prev, color],
    );
  };

  const handleJoin = (payload: JoinPayload) => {
    setLastCallback(
      `onJoin(${payload.roomCode}, "${payload.name}", ${payload.color})`,
    );
  };

  return (
    <div className="relative h-dvh w-screen overflow-hidden">
      {activeState === "join" && (
        <JoinScreen
          key={initialRoomCode}
          initialRoomCode={initialRoomCode}
          takenColors={takenColors}
          onJoin={handleJoin}
        />
      )}

      {activeState === "motion-not-asked" && (
        <MotionPermissionScreen
          status="not-asked"
          onEnableMotion={() => setLastCallback("onEnableMotion()")}
          onRetry={() => setLastCallback("onRetry()")}
        />
      )}

      {activeState === "motion-granted" && (
        <MotionPermissionScreen
          status="granted"
          onEnableMotion={() => setLastCallback("onEnableMotion()")}
          onRetry={() => setLastCallback("onRetry()")}
          onContinue={() => setLastCallback("onContinue() -> calibrate")}
        />
      )}

      {activeState === "motion-denied" && (
        <MotionPermissionScreen
          status="denied"
          onEnableMotion={() => setLastCallback("onEnableMotion()")}
          onRetry={() => setLastCallback("onRetry()")}
        />
      )}

      {activeState === "motion-unsupported" && (
        <MotionPermissionScreen
          status="unsupported"
          onEnableMotion={() => setLastCallback("onEnableMotion()")}
          onRetry={() => setLastCallback("onRetry()")}
        />
      )}

      {activeState === "motion-unavailable" && (
        <MotionPermissionScreen
          status="unavailable"
          onEnableMotion={() => setLastCallback("onEnableMotion()")}
          onRetry={() => setLastCallback("onRetry()")}
        />
      )}

      {activeState === "calibrate-waiting" && (
        <CalibrateScreen
          status="waiting"
          onCalibrate={() => setLastCallback("onCalibrate()")}
        />
      )}

      {activeState === "calibrate-success" && (
        <CalibrateScreen
          status="success"
          onCalibrate={() => setLastCallback("onCalibrate() [recalibrate]")}
          onContinue={() => setLastCallback("onContinue() -> lobby")}
        />
      )}

      <RotateOverlay forceShow={activeState === "rotate"} autoPortrait={activeState !== "rotate"} />

      {/* Floating Dev Switcher Trigger (>= 48x48 px, never causes layout overflow) */}
      {!hideToggle && (
        <button
          type="button"
          onClick={() => setDrawerOpen((open) => !open)}
          aria-expanded={drawerOpen}
          aria-label="Toggle dev controller switcher"
          className="fixed bottom-3 right-3 z-50 min-h-12 min-w-12 cursor-pointer rounded-xl border border-accent/60 bg-recess/95 px-3 font-mono text-xs font-bold text-ink shadow-lg backdrop-blur focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ink"
        >
          {drawerOpen ? "CLOSE" : "DEV"}
        </button>
      )}

      {/* Floating Dev State Drawer */}
      {drawerOpen && !hideToggle && (
        <aside
          aria-label="Dev controller state switcher"
          className="fixed inset-3 z-50 flex flex-col justify-between overflow-y-auto rounded-2xl border border-[#2b3252] bg-bg/96 p-4 shadow-2xl backdrop-blur-md"
        >
          <div>
            <div className="mb-3 flex items-center justify-between gap-2">
              <div>
                <p className="font-pixel text-[11px] text-accent">DEV CONTROLLER</p>
                <p className="mt-0.5 font-mono text-xs text-[#14D9B5]">{lastCallback}</p>
              </div>
              <button
                type="button"
                onClick={() => setDrawerOpen(false)}
                className="min-h-12 min-w-12 cursor-pointer rounded-xl border border-[#2b3252] bg-pill px-4 font-mono text-xs font-bold text-ink"
              >
                DONE
              </button>
            </div>

            <div className="grid grid-cols-2 gap-2 sm:grid-cols-3">
              {DEV_STATES.map((item) => {
                const selected = activeState === item.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => selectState(item.id)}
                    className={`min-h-12 min-w-12 cursor-pointer rounded-xl border px-3 py-2 text-left text-xs font-semibold transition ${
                      selected
                        ? "border-accent bg-accent/20 text-ink"
                        : "border-[#232842] bg-surface text-muted hover:text-ink"
                    }`}
                  >
                    {item.label}
                  </button>
                );
              })}
            </div>

            {activeState === "join" && (
              <div className="mt-3 flex flex-wrap items-center gap-2 border-t border-[#232842] pt-3">
                <span className="text-xs font-semibold text-muted">Taken colours:</span>
                {PLAYER_COLOR_OPTIONS.map((option) => {
                  const taken = takenColors.includes(option.id);
                  return (
                    <button
                      key={option.id}
                      type="button"
                      onClick={() => toggleTakenColor(option.id)}
                      className={`min-h-12 min-w-12 cursor-pointer rounded-xl border px-3 text-xs font-semibold ${
                        taken
                          ? "border-[#EF4444]/60 bg-[#EF4444]/15 text-ink"
                          : "border-[#232842] bg-surface text-muted"
                      }`}
                    >
                      {option.label}: {taken ? "Taken" : "Free"}
                    </button>
                  );
                })}
                <button
                  type="button"
                  onClick={() => setInitialRoomCode((prev) => (prev ? "" : "WKYZ"))}
                  className="min-h-12 min-w-12 cursor-pointer rounded-xl border border-[#232842] bg-surface px-3 font-mono text-xs text-ink"
                >
                  Pre-fill: {initialRoomCode || "None"}
                </button>
              </div>
            )}
          </div>
        </aside>
      )}
    </div>
  );
}
