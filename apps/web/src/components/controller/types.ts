import { PLAYER_COLORS, ROOM_CODE_LEN } from "@wiiwooh/shared";
import { PLAYER_HEX, type PlayerColor } from "../../theme/playerColors";

export type MotionPermissionState =
  | "not-asked"
  | "granted"
  | "denied"
  | "unsupported"
  | "unavailable";

export type CalibrateState = "waiting" | "success";

export type ControllerDevState =
  | "join"
  | "motion-not-asked"
  | "motion-granted"
  | "motion-denied"
  | "motion-unsupported"
  | "motion-unavailable"
  | "calibrate-waiting"
  | "calibrate-success"
  | "rotate";

export type ColorShape = "circle" | "triangle" | "diamond" | "square";

export interface JoinPayload {
  roomCode: string;
  name: string;
  color: PlayerColor;
}

export interface PlayerColorOption {
  id: PlayerColor;
  label: string;
  slot: string;
  hex: string;
  shape: ColorShape;
}

const COLOR_DETAILS: Record<
  PlayerColor,
  { label: string; slot: string; shape: ColorShape }
> = {
  sky: { label: "Sky", slot: "P1", shape: "circle" },
  orange: { label: "Orange", slot: "P2", shape: "triangle" },
  green: { label: "Green", slot: "P3", shape: "diamond" },
  pink: { label: "Pink", slot: "P4", shape: "square" },
};

export const PLAYER_COLOR_OPTIONS: readonly PlayerColorOption[] = PLAYER_COLORS.map((id) => ({
  id,
  hex: PLAYER_HEX[id],
  ...COLOR_DETAILS[id],
}));

export const ROOM_CODE_REGEX = /^[A-HJ-NP-Z]{4}$/;
export const MAX_NAME_LENGTH = 12;

export function sanitizeRoomCode(raw: string): string {
  return raw
    .toUpperCase()
    .replace(/[^A-HJ-NP-Z]/g, "")
    .slice(0, ROOM_CODE_LEN);
}

export function isValidRoomCode(code: string): boolean {
  return ROOM_CODE_REGEX.test(code);
}

export function isValidPlayerName(name: string): boolean {
  const trimmed = name.trim();
  return trimmed.length >= 1 && trimmed.length <= MAX_NAME_LENGTH;
}

export function canJoinRoom(
  roomCode: string,
  name: string,
  color: PlayerColor | null,
  takenColors: readonly PlayerColor[] = [],
): boolean {
  if (!color || takenColors.includes(color)) return false;
  return isValidRoomCode(roomCode) && isValidPlayerName(name);
}
