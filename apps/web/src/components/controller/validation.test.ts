import { describe, expect, it } from "vitest";
import {
  PLAYER_COLOR_OPTIONS,
  canJoinRoom,
  isValidPlayerName,
  isValidRoomCode,
  sanitizeRoomCode,
} from "./types";

describe("controller setup validation", () => {
  it("sanitizes room codes to uppercase, strips I/O/non-letters, and caps at 4 chars", () => {
    expect(sanitizeRoomCode("abio12cd")).toBe("ABCD");
    expect(sanitizeRoomCode("wkyz99")).toBe("WKYZ");
    expect(sanitizeRoomCode("iIoO")).toBe("");
    expect(sanitizeRoomCode("ab cd ef")).toBe("ABCD");
  });

  it("validates 4-letter room codes excluding I and O", () => {
    expect(isValidRoomCode("WKYZ")).toBe(true);
    expect(isValidRoomCode("WKY")).toBe(false);
    expect(isValidRoomCode("WKIY")).toBe(false);
    expect(isValidRoomCode("WKOY")).toBe(false);
    expect(isValidRoomCode("wkyz")).toBe(false);
  });

  it("validates trimmed player names between 1 and 12 characters", () => {
    expect(isValidPlayerName("")).toBe(false);
    expect(isValidPlayerName("   ")).toBe(false);
    expect(isValidPlayerName("A")).toBe(true);
    expect(isValidPlayerName("PlayerTwelve")).toBe(true);
    expect(isValidPlayerName("PlayerThirteen")).toBe(false);
  });

  it("blocks join until code, name, and available colour are valid", () => {
    expect(canJoinRoom("WKYZ", "Alex", "sky", [])).toBe(true);
    expect(canJoinRoom("WKYZ", "Alex", "orange", ["orange"])).toBe(false);
    expect(canJoinRoom("WKYZ", "Alex", null, [])).toBe(false);
    expect(canJoinRoom("WKY", "Alex", "sky", [])).toBe(false);
    expect(canJoinRoom("WKYZ", "   ", "sky", [])).toBe(false);
  });

  it("exposes all four colorblind-safe player options with unique shapes", () => {
    expect(PLAYER_COLOR_OPTIONS).toHaveLength(4);
    const shapes = new Set(PLAYER_COLOR_OPTIONS.map((option) => option.shape));
    expect(shapes.size).toBe(4);
  });
});
