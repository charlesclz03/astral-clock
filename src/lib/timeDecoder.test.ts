import { describe, expect, it } from "vitest";
import {
  decodeDateTime,
  decodeTime,
  getTimeInputFromDate,
  isMirrorHour,
  isReversedMirrorHour,
  isValidTimeInput,
  normalizeTimeInput,
  parseTimeInput,
  reduceTimeDigits
} from "./timeDecoder";

describe("time decoder utilities", () => {
  it("parses and normalizes valid 24-hour time input", () => {
    expect(parseTimeInput("9:07")).toEqual({
      hour: 9,
      minute: 7,
      hourText: "09",
      minuteText: "07",
      normalized: "09:07"
    });
    expect(normalizeTimeInput(" 22:22 ")).toBe("22:22");
    expect(isValidTimeInput("00:00")).toBe(true);
    expect(isValidTimeInput("23:59")).toBe(true);
  });

  it("rejects invalid time input gently", () => {
    expect(parseTimeInput("24:00")).toBeNull();
    expect(parseTimeInput("12:60")).toBeNull();
    expect(parseTimeInput("09:7")).toBeNull();
    expect(parseTimeInput("not time")).toBeNull();
    expect(isValidTimeInput("29:99")).toBe(false);
    expect(decodeTime("29:99")).toMatchObject({
      pattern: "invalid",
      error: "Enter a time between 00:00 and 23:59."
    });
    expect(decodeTime("").error).toBeNull();
  });

  it("reduces time digits to a deterministic digit root", () => {
    expect(reduceTimeDigits("11:11")).toBe(4);
    expect(reduceTimeDigits("23:59")).toBe(1);
    expect(reduceTimeDigits("00:00")).toBe(0);
    expect(reduceTimeDigits("not time")).toBeNull();
  });

  it("detects mirror hours", () => {
    expect(isMirrorHour("11:11")).toBe(true);
    expect(isMirrorHour("22:22")).toBe(true);
    expect(isMirrorHour("12:12")).toBe(true);
    expect(decodeTime("12:12")).toMatchObject({
      pattern: "mirror",
      patternLabel: "Mirror hour",
      normalizedTime: "12:12",
      digitRoot: 6
    });
  });

  it("detects reversed mirror hours where the reflected minute is valid", () => {
    expect(isReversedMirrorHour("12:21")).toBe(true);
    expect(isReversedMirrorHour("13:31")).toBe(true);
    expect(isReversedMirrorHour("21:12")).toBe(true);
    expect(isReversedMirrorHour("11:11")).toBe(false);
    expect(decodeTime("13:31")).toMatchObject({
      pattern: "reversed-mirror",
      patternLabel: "Reversed mirror",
      normalizedTime: "13:31",
      digitRoot: 8
    });
  });

  it("returns a steady reading for normal times", () => {
    const reading = decodeTime("10:42");

    expect(reading.pattern).toBe("steady");
    expect(reading.title).toBe("10:42 is a steady time");
    expect(reading.message).toContain("quiet checkpoint");
    expect(reading.digitMeaning).toBe("reflection and focus");
  });

  it("formats and decodes local Date instances without timezone parsing", () => {
    const date = new Date(2026, 5, 2, 21, 12);

    expect(getTimeInputFromDate(date)).toBe("21:12");
    expect(decodeDateTime(date)).toMatchObject({
      pattern: "reversed-mirror",
      normalizedTime: "21:12"
    });
    expect(getTimeInputFromDate(new Date("not a date"))).toBeNull();
  });
});
