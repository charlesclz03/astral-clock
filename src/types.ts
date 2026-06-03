import type { LucideIcon } from "lucide-react";

export type ThemePreference = "auto" | "light" | "dark";
export type ResolvedTheme = "light" | "dark";
export type TabId = "today" | "decode" | "numbers" | "profile";

export type UserProfile = {
  displayName: string;
  birthDate: string;
  birthTime: string;
  birthPlace: string;
  themePreference: ThemePreference;
};

export type TabDefinition = {
  id: TabId;
  label: string;
  icon: LucideIcon;
};
