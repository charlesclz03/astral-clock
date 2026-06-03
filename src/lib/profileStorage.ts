import type { ThemePreference, UserProfile } from "../types";

export const profileStorageKey = "astral-clock:profile:v1";

const themePreferences: ThemePreference[] = ["auto", "light", "dark"];

export type ProfileValidationErrors = Partial<
  Record<"birthDate" | "birthTime" | "birthPlace" | "themePreference", string>
>;

export type ProfileValidationInput = {
  birthDate?: string;
  birthTime?: string;
  birthPlace?: string;
  themePreference?: string;
};

export function isThemePreference(value: unknown): value is ThemePreference {
  return (
    typeof value === "string" &&
    themePreferences.includes(value as ThemePreference)
  );
}

export function isValidBirthDate(value: string) {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(value)) {
    return false;
  }

  const [year, month, day] = value.split("-").map(Number);
  const date = new Date(Date.UTC(year, month - 1, day));

  return (
    date.getUTCFullYear() === year &&
    date.getUTCMonth() === month - 1 &&
    date.getUTCDate() === day
  );
}

export function isValidBirthTime(value: string) {
  const match = /^(\d{2}):(\d{2})$/.exec(value);

  if (!match) {
    return false;
  }

  const [, hourValue, minuteValue] = match;
  const hour = Number(hourValue);
  const minute = Number(minuteValue);

  return hour >= 0 && hour <= 23 && minute >= 0 && minute <= 59;
}

export function validateRequiredProfileFields(
  input: ProfileValidationInput
): ProfileValidationErrors {
  const errors: ProfileValidationErrors = {};

  if (!input.birthDate || input.birthDate.trim().length === 0) {
    errors.birthDate = "Please add your birth date so Astral Clock can set your daily rhythm.";
  } else if (!isValidBirthDate(input.birthDate)) {
    errors.birthDate = "That date is not valid. Use a real date like 1990-01-15.";
  }

  if (!input.birthTime || input.birthTime.trim().length === 0) {
    errors.birthTime = "Please add a birth time so we can keep your context consistent.";
  } else if (!isValidBirthTime(input.birthTime)) {
    errors.birthTime = "Use a valid time in HH:MM (for example, 06:30).";
  }

  if (!input.birthPlace || input.birthPlace.trim().length === 0) {
    errors.birthPlace = "Please add your birthplace (city and country are enough).";
  }

  if (
    input.themePreference !== undefined &&
    !isThemePreference(input.themePreference)
  ) {
    errors.themePreference = "Choose Auto, Light, or Dark.";
  }

  return errors;
}

export function normalizeUserProfile(profile: UserProfile): UserProfile {
  return {
    displayName: profile.displayName.trim(),
    birthDate: profile.birthDate,
    birthTime: profile.birthTime,
    birthPlace: profile.birthPlace.trim(),
    themePreference: profile.themePreference
  };
}

export function isUserProfile(value: unknown): value is UserProfile {
  if (!value || typeof value !== "object") {
    return false;
  }

  const candidate = value as Partial<UserProfile>;

  if (
    typeof candidate.displayName !== "string" ||
    typeof candidate.birthDate !== "string" ||
    typeof candidate.birthTime !== "string" ||
    typeof candidate.birthPlace !== "string" ||
    typeof candidate.themePreference !== "string"
  ) {
    return false;
  }

  const validationErrors = validateRequiredProfileFields({
    birthDate: candidate.birthDate,
    birthTime: candidate.birthTime,
    birthPlace: candidate.birthPlace,
    themePreference: candidate.themePreference
  });

  return Object.keys(validationErrors).length === 0;
}

export function loadStoredProfile(storage: Storage = window.localStorage) {
  try {
    const rawProfile = storage.getItem(profileStorageKey);
    if (!rawProfile) {
      return null;
    }

    const parsedProfile: unknown = JSON.parse(rawProfile);
    return isUserProfile(parsedProfile) ? parsedProfile : null;
  } catch {
    return null;
  }
}

export function saveStoredProfile(
  profile: UserProfile,
  storage: Storage = window.localStorage
) {
  const normalizedProfile = normalizeUserProfile(profile);

  if (!isUserProfile(normalizedProfile)) {
    throw new Error("Cannot save an incomplete Astral Clock profile.");
  }

  storage.setItem(profileStorageKey, JSON.stringify(normalizedProfile));
  return normalizedProfile;
}

export function clearStoredProfile(storage: Storage = window.localStorage) {
  storage.removeItem(profileStorageKey);
}
