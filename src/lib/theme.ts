import type { ResolvedTheme, ThemePreference } from "../types";

export function resolveTheme(
  preference: ThemePreference,
  date = new Date()
): ResolvedTheme {
  if (preference === "light" || preference === "dark") {
    return preference;
  }

  const hour = date.getHours();
  return hour >= 6 && hour < 18 ? "light" : "dark";
}
