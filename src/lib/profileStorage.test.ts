import { beforeEach, describe, expect, it } from "vitest";
import {
  clearStoredProfile,
  isThemePreference,
  isUserProfile,
  isValidBirthDate,
  isValidBirthTime,
  loadStoredProfile,
  normalizeUserProfile,
  profileStorageKey,
  saveStoredProfile,
  validateRequiredProfileFields
} from "./profileStorage";
import type { UserProfile } from "../types";

const profile: UserProfile = {
  displayName: "Bidi",
  birthDate: "1990-01-15",
  birthTime: "06:30",
  birthPlace: "Lisbon, Portugal",
  themePreference: "auto"
};

describe("profile storage", () => {
  beforeEach(() => {
    window.localStorage.clear();
  });

  it("saves, loads, and clears a valid profile", () => {
    expect(saveStoredProfile(profile)).toEqual(profile);

    expect(loadStoredProfile()).toEqual(profile);

    clearStoredProfile();
    expect(loadStoredProfile()).toBeNull();
  });

  it("guards against invalid stored profile shapes", () => {
    window.localStorage.setItem(
      profileStorageKey,
      JSON.stringify({ ...profile, birthPlace: "" })
    );

    expect(loadStoredProfile()).toBeNull();
    expect(isUserProfile({ ...profile, themePreference: "system" })).toBe(false);
  });

  it("allows an empty display name because only birth context is required", () => {
    expect(isUserProfile({ ...profile, displayName: "" })).toBe(true);
  });

  it("validates required Phase 1 birth fields gently", () => {
    expect(validateRequiredProfileFields({})).toEqual({
      birthDate: "Please add your birth date so Astral Clock can set your daily rhythm.",
      birthTime: "Please add a birth time so we can keep your context consistent.",
      birthPlace: "Please add your birthplace (city and country are enough)."
    });

    expect(
      validateRequiredProfileFields({
        birthDate: "1990-02-31",
        birthTime: "27:10",
        birthPlace: "  ",
        themePreference: "system"
      })
    ).toEqual({
      birthDate: "That date is not valid. Use a real date like 1990-01-15.",
      birthTime: "Use a valid time in HH:MM (for example, 06:30).",
      birthPlace: "Please add your birthplace (city and country are enough).",
      themePreference: "Choose Auto, Light, or Dark."
    });
  });

  it("checks date, time, and theme helper boundaries", () => {
    expect(isValidBirthDate("2000-02-29")).toBe(true);
    expect(isValidBirthDate("2001-02-29")).toBe(false);
    expect(isValidBirthTime("00:00")).toBe(true);
    expect(isValidBirthTime("23:59")).toBe(true);
    expect(isValidBirthTime("24:00")).toBe(false);
    expect(isThemePreference("auto")).toBe(true);
    expect(isThemePreference("system")).toBe(false);
  });

  it("normalizes profile text before persistence", () => {
    const normalized = normalizeUserProfile({
      ...profile,
      displayName: "  Aura  ",
      birthPlace: "  Lisbon, Portugal  "
    });

    expect(normalized.displayName).toBe("Aura");
    expect(normalized.birthPlace).toBe("Lisbon, Portugal");
  });
});
