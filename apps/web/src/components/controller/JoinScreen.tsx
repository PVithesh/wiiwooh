import { useState, type FormEvent } from "react";
import type { PlayerColor } from "../../theme/playerColors";
import { ControllerShell } from "./ControllerShell";
import {
  MAX_NAME_LENGTH,
  PLAYER_COLOR_OPTIONS,
  canJoinRoom,
  isValidPlayerName,
  isValidRoomCode,
  sanitizeRoomCode,
  type ColorShape,
  type JoinPayload,
} from "./types";

export interface JoinScreenProps {
  initialRoomCode?: string;
  takenColors?: readonly PlayerColor[];
  onJoin: (payload: JoinPayload) => void;
  error?: string;
  disabled?: boolean;
}

function ShapeIcon({ shape }: { shape: ColorShape }) {
  switch (shape) {
    case "circle":
      return (
        <svg viewBox="0 0 20 20" className="h-4 w-4" aria-hidden="true">
          <circle cx="10" cy="10" r="6.5" fill="currentColor" />
        </svg>
      );
    case "triangle":
      return (
        <svg viewBox="0 0 20 20" className="h-4 w-4" aria-hidden="true">
          <polygon points="10,3 17,16.5 3,16.5" fill="currentColor" />
        </svg>
      );
    case "diamond":
      return (
        <svg viewBox="0 0 20 20" className="h-4 w-4" aria-hidden="true">
          <polygon points="10,2.5 17.5,10 10,17.5 2.5,10" fill="currentColor" />
        </svg>
      );
    case "square":
      return (
        <svg viewBox="0 0 20 20" className="h-4 w-4" aria-hidden="true">
          <rect x="4" y="4" width="12" height="12" rx="2" fill="currentColor" />
        </svg>
      );
  }
}

export function JoinScreen({
  initialRoomCode = "",
  takenColors = [],
  onJoin,
  error,
  disabled = false,
}: JoinScreenProps) {
  const [roomCode, setRoomCode] = useState(() => sanitizeRoomCode(initialRoomCode));
  const [name, setName] = useState("");
  const [selectedColor, setSelectedColor] = useState<PlayerColor | null>(null);

  const effectiveColor =
    selectedColor && !takenColors.includes(selectedColor) ? selectedColor : null;

  const codeValid = isValidRoomCode(roomCode);
  const nameValid = isValidPlayerName(name);
  const joinReady = !disabled && canJoinRoom(roomCode, name, effectiveColor, takenColors);

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!joinReady || !effectiveColor) return;
    onJoin({
      roomCode,
      name: name.trim(),
      color: effectiveColor,
    });
  };

  let hintText = "Ready to connect";
  if (!codeValid) hintText = "Enter a 4-letter room code (no I or O)";
  else if (!nameValid) hintText = "Enter a player name (1–12 characters)";
  else if (!effectiveColor) hintText = "Pick an available player colour";

  return (
    <ControllerShell stepLabel="STEP 1/3 · JOIN" ledColor={joinReady ? "#14D9B5" : "#7C8CFF"}>
      <form
        onSubmit={handleSubmit}
        noValidate
        className="grid h-full grid-cols-[1.08fr_1fr] items-center gap-3.5 sm:gap-5"
      >
        {/* Left recessed input bay */}
        <div className="flex flex-col justify-center gap-2.5 rounded-xl border border-[#232842] bg-recess/85 p-3 sm:p-4">
          <div>
            <div className="mb-1 flex items-center justify-between">
              <label
                htmlFor="controller-room-code"
                className="text-xs font-semibold uppercase tracking-wider text-muted"
              >
                Room Code
              </label>
              <span className="font-mono text-[11px] text-muted">4 letters · no I/O</span>
            </div>
            <input
              id="controller-room-code"
              type="text"
              inputMode="text"
              autoCapitalize="characters"
              autoComplete="off"
              autoCorrect="off"
              spellCheck={false}
              maxLength={4}
              value={roomCode}
              onChange={(event) => setRoomCode(sanitizeRoomCode(event.target.value))}
              placeholder="WKYZ"
              aria-describedby="join-validation-hint"
              className="h-12 w-full rounded-lg border border-[#2b3252] bg-bg px-3 font-mono text-xl font-bold uppercase tracking-[0.38em] text-ink placeholder:text-muted/40 focus:border-accent focus:outline-none focus:ring-2 focus:ring-accent/40"
            />
          </div>

          <div>
            <div className="mb-1 flex items-center justify-between">
              <label
                htmlFor="controller-player-name"
                className="text-xs font-semibold uppercase tracking-wider text-muted"
              >
                Player Name
              </label>
              <span className="font-mono text-[11px] text-muted">
                {name.trim().length}/{MAX_NAME_LENGTH}
              </span>
            </div>
            <input
              id="controller-player-name"
              type="text"
              autoComplete="nickname"
              maxLength={MAX_NAME_LENGTH}
              value={name}
              onChange={(event) => setName(event.target.value.slice(0, MAX_NAME_LENGTH))}
              placeholder="Player 1"
              aria-describedby="join-validation-hint"
              className="h-12 w-full rounded-lg border border-[#2b3252] bg-bg px-3 text-base font-semibold text-ink placeholder:text-muted/40 focus:border-accent focus:outline-none focus:ring-2 focus:ring-accent/40"
            />
          </div>
        </div>

        {/* Right colour picker & join trigger */}
        <div className="flex flex-col justify-center gap-2.5 sm:gap-3">
          <div>
            <div className="mb-1.5 flex items-center justify-between">
              <span className="text-xs font-semibold uppercase tracking-wider text-muted">
                Player Colour
              </span>
              {takenColors.length > 0 && (
                <span className="text-[11px] text-muted">Dimmed = taken</span>
              )}
            </div>

            <div role="radiogroup" aria-label="Player colour" className="grid grid-cols-4 gap-2">
              {PLAYER_COLOR_OPTIONS.map((option) => {
                const isTaken = takenColors.includes(option.id);
                const isSelected = effectiveColor === option.id;

                return (
                  <button
                    key={option.id}
                    type="button"
                    role="radio"
                    aria-checked={isSelected}
                    aria-disabled={isTaken}
                    disabled={isTaken}
                    title={isTaken ? `${option.label} (Taken)` : option.label}
                    onClick={() => {
                      if (!isTaken) setSelectedColor(option.id);
                    }}
                    className={`relative flex min-h-12 min-w-12 flex-col items-center justify-center gap-0.5 rounded-xl border px-1 py-1.5 transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ink ${
                      isTaken
                        ? "cursor-not-allowed border-[#232842] bg-recess/50 opacity-35"
                        : isSelected
                          ? "cursor-pointer border-ink bg-pill shadow-[0_0_0_2px_rgba(242,244,248,0.35)]"
                          : "cursor-pointer border-[#2b3252] bg-recess hover:border-muted"
                    }`}
                  >
                    <span
                      className="flex h-6 w-6 items-center justify-center rounded-md text-[#0e111b]"
                      style={{ backgroundColor: option.hex }}
                    >
                      <ShapeIcon shape={option.shape} />
                    </span>
                    <span className="text-[10px] font-bold tracking-wide text-ink">
                      {isTaken ? "Taken" : option.label}
                    </span>
                    {isTaken && (
                      <span
                        aria-hidden="true"
                        className="pointer-events-none absolute inset-x-2 top-1/2 h-0.5 -rotate-12 bg-muted/80"
                      />
                    )}
                  </button>
                );
              })}
            </div>
          </div>

          <p
            id="join-validation-hint"
            role={error ? "alert" : "status"}
            className={`truncate text-xs font-medium ${
              error ? "text-[#EF4444]" : joinReady ? "text-[#14D9B5]" : "text-muted"
            }`}
          >
            {error || hintText}
          </p>

          <button
            type="submit"
            disabled={!joinReady}
            className={`min-h-12 min-w-12 w-full rounded-xl px-4 py-3 text-sm font-bold uppercase tracking-wider transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ink ${
              joinReady
                ? "cursor-pointer bg-gradient-to-b from-[#6657FF] to-[#4B3BEB] text-white shadow-[0_6px_20px_rgba(91,75,255,0.4)] active:translate-y-0.5"
                : "cursor-not-allowed border border-[#232842] bg-pill text-muted opacity-50"
            }`}
          >
            Join Room
          </button>
        </div>
      </form>
    </ControllerShell>
  );
}
