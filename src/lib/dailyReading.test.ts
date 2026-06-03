import { describe, expect, it } from "vitest";
import {
  getDailyReading,
  getTodayDashboardReading
} from "./dailyReading";
import type { UserProfile } from "../types";

const profile: UserProfile = {
  displayName: "Aura",
  birthDate: "1990-01-15",
  birthTime: "06:30",
  birthPlace: "Lisbon, Portugal",
  themePreference: "auto"
};

describe("daily reading composition", () => {
  it("keeps the legacy daily reading deterministic", () => {
    const date = new Date(2026, 5, 2, 12, 0);

    expect(getDailyReading(profile, date)).toMatchObject({
      personalDay: 7,
      personalDayLabel: "7"
    });
  });

  it("builds a personalized daylight dashboard reading from local data", () => {
    const date = new Date(2026, 5, 2, 12, 12);
    const reading = getTodayDashboardReading(profile, date);

    expect(reading.greeting).toBe("Good afternoon, Aura.");
    expect(reading.timeLabel).toBe("12:12");
    expect(reading.dayNightState).toBe("day");
    expect(reading.dayNightLabel).toBe("Daylight mode");
    expect(reading.timePatternLabel).toBe("Mirror hour");
    expect(reading.personalDayLabel).toBe("7");
    expect(reading.mainReading).toContain("Personal day 7 favors quiet focus.");
    expect(reading.mainReading).toContain("The mirrored time points to");
    expect(reading.reflection).toMatch(/stop trying to force/i);
    expect(reading.action).toMatch(/quiet minutes/i);
  });

  it("builds a calm night reading without requiring a display name", () => {
    const date = new Date(2026, 5, 2, 21, 12);
    const reading = getTodayDashboardReading(
      { ...profile, displayName: "   " },
      date
    );

    expect(reading.greeting).toBe("Good night.");
    expect(reading.dayNightState).toBe("night");
    expect(reading.dayNightLabel).toBe("Night mode");
    expect(reading.timePatternLabel).toBe("Reversed mirror");
    expect(reading.mainReading).toContain("bring one inward cue");
  });

  it("uses safe fallback copy when the birth date cannot produce a personal day", () => {
    const date = new Date(2026, 5, 2, 9, 7);
    const reading = getTodayDashboardReading(
      { ...profile, birthDate: "not-a-date" },
      date
    );

    expect(reading.personalDay).toBeNull();
    expect(reading.personalDayLabel).toBe("Not available");
    expect(reading.personalDayMeaning).toMatch(/valid birth date/i);
    expect(reading.mainReading).toContain("one small, steady step");
    expect(reading.action).toContain("under ten minutes");
  });
});
