import { fireEvent, render, screen, waitFor } from "@testing-library/react";
import { beforeEach, describe, expect, it, vi } from "vitest";
import { betaFeedbackStorageKey } from "./lib/betaFeedback";
import { reflectionStorageKey } from "./lib/localReflection";
import { App } from "./App";
import { profileStorageKey } from "./lib/profileStorage";
import type { UserProfile } from "./types";

const profile: UserProfile = {
  displayName: "Aura",
  birthDate: "1990-01-15",
  birthTime: "06:30",
  birthPlace: "Lisbon, Portugal",
  themePreference: "light"
};

describe("App", () => {
  beforeEach(() => {
    window.localStorage.clear();
  });

  it("shows onboarding when no local profile exists", () => {
    render(<App />);

    expect(
      screen.getByRole("heading", {
        name: /tell us what you want us to remember/i
      })
    ).toBeInTheDocument();
  });

  it("shows the Today shell when a local profile exists", () => {
    window.localStorage.setItem(profileStorageKey, JSON.stringify(profile));

    render(<App />);

    expect(screen.getByRole("heading", { name: "Today" })).toBeInTheDocument();
    expect(screen.getByRole("navigation", { name: "Primary" })).toBeInTheDocument();
  });

  it("validates the three-step onboarding flow and saves a local profile", () => {
    render(<App />);

    fireEvent.click(screen.getByRole("button", { name: /next/i }));

    expect(
      screen.getByText(
        "Please add your birth date so Astral Clock can set your daily rhythm."
      )
    ).toBeInTheDocument();
    expect(
      screen.queryByRole("heading", { name: /add your birth context/i })
    ).not.toBeInTheDocument();

    fireEvent.change(document.querySelector('input[type="date"]') as Element, {
      target: { value: "1990-01-15" }
    });
    fireEvent.click(screen.getByRole("button", { name: /next/i }));

    expect(
      screen.getByRole("heading", { name: /add your birth context/i })
    ).toBeInTheDocument();

    fireEvent.click(screen.getByRole("button", { name: /next/i }));

    expect(
      screen.getByText(
        "Please add a birth time so we can keep your context consistent."
      )
    ).toBeInTheDocument();
    expect(
      screen.getByText("Please add your birthplace (city and country are enough).")
    ).toBeInTheDocument();

    fireEvent.change(document.querySelector('input[type="time"]') as Element, {
      target: { value: "06:30" }
    });
    fireEvent.change(screen.getByLabelText(/birthplace/i), {
      target: { value: "Lisbon, Portugal" }
    });
    fireEvent.click(screen.getByRole("button", { name: /next/i }));

    expect(
      screen.getByRole("heading", { name: /choose your light/i })
    ).toBeInTheDocument();

    fireEvent.click(screen.getByRole("radio", { name: "Light" }));
    fireEvent.click(screen.getByRole("button", { name: /enter/i }));

    expect(screen.getByRole("heading", { name: "Today" })).toBeInTheDocument();

    const savedProfile = JSON.parse(
      window.localStorage.getItem(profileStorageKey) ?? "{}"
    ) as UserProfile;

    expect(savedProfile).toEqual({
      displayName: "",
      birthDate: "1990-01-15",
      birthTime: "06:30",
      birthPlace: "Lisbon, Portugal",
      themePreference: "light"
    });
  });

  it("persists theme changes from Profile", () => {
    window.localStorage.setItem(profileStorageKey, JSON.stringify(profile));

    render(<App />);

    fireEvent.click(screen.getByRole("button", { name: "Profile" }));
    fireEvent.click(screen.getByRole("radio", { name: "Dark" }));

    const savedProfile = JSON.parse(
      window.localStorage.getItem(profileStorageKey) ?? "{}"
    ) as UserProfile;

    expect(savedProfile.themePreference).toBe("dark");
  });

  it("edits local profile fields with validation", () => {
    window.localStorage.setItem(profileStorageKey, JSON.stringify(profile));

    render(<App />);

    fireEvent.click(screen.getByRole("button", { name: "Profile" }));
    fireEvent.click(screen.getByRole("button", { name: /edit/i }));
    fireEvent.change(screen.getByLabelText(/birthplace/i), {
      target: { value: "" }
    });
    fireEvent.click(screen.getByRole("button", { name: /save/i }));

    expect(
      screen.getByText("Please add your birthplace (city and country are enough).")
    ).toBeInTheDocument();

    fireEvent.change(screen.getByLabelText(/display name/i), {
      target: { value: "  Nova  " }
    });
    fireEvent.change(screen.getByLabelText(/birthplace/i), {
      target: { value: "  Porto, Portugal  " }
    });
    fireEvent.click(screen.getByRole("button", { name: /save/i }));

    expect(screen.getByText("Nova")).toBeInTheDocument();
    expect(screen.getByText("Porto, Portugal")).toBeInTheDocument();

    const savedProfile = JSON.parse(
      window.localStorage.getItem(profileStorageKey) ?? "{}"
    ) as UserProfile;

    expect(savedProfile.displayName).toBe("Nova");
    expect(savedProfile.birthPlace).toBe("Porto, Portugal");
  });

  it("disables save when profile edit has no changes", () => {
    window.localStorage.setItem(profileStorageKey, JSON.stringify(profile));

    render(<App />);

    fireEvent.click(screen.getByRole("button", { name: "Profile" }));
    fireEvent.click(screen.getByRole("button", { name: /edit/i }));

    expect(screen.getByRole("button", { name: /save/i })).toBeDisabled();
  });

  it("confirms reset before clearing local profile and returning to onboarding", () => {
    window.localStorage.setItem(profileStorageKey, JSON.stringify(profile));
    window.localStorage.setItem(
      betaFeedbackStorageKey,
      JSON.stringify([
        {
          useful: "high",
          notes: "Looks calm",
          recordedAt: "2026-06-03T02:40:00.000Z"
        }
      ])
    );
    window.localStorage.setItem(
      reflectionStorageKey,
      JSON.stringify([
        {
          text: "Quiet first step.",
          recordedAt: "2026-06-03T08:10:00.000Z"
        }
      ])
    );

    render(<App />);

    fireEvent.click(screen.getByRole("button", { name: "Profile" }));
    fireEvent.click(screen.getByRole("button", { name: /reset local profile/i }));

    expect(screen.getByText(/return to onboarding/i)).toBeInTheDocument();
    expect(window.localStorage.getItem(profileStorageKey)).not.toBeNull();

    fireEvent.click(screen.getByRole("button", { name: /keep profile data/i }));
    expect(screen.queryByText(/return to onboarding/i)).toBeNull();

    fireEvent.click(screen.getByRole("button", { name: /reset local profile/i }));
    fireEvent.click(screen.getByRole("button", { name: /remove local profile/i }));

    expect(window.localStorage.getItem(profileStorageKey)).toBeNull();
    expect(window.localStorage.getItem(betaFeedbackStorageKey)).toBeNull();
    expect(window.localStorage.getItem(reflectionStorageKey)).toBeNull();
    expect(
      screen.getByRole("heading", {
        name: /tell us what you want us to remember/i
      })
    ).toBeInTheDocument();
  });

  it("supports optional local beta feedback copy from Today", async () => {
    const writeText = vi.fn().mockResolvedValue(undefined);
    Object.defineProperty(navigator, "clipboard", {
      configurable: true,
      value: { writeText }
    });

    window.localStorage.setItem(profileStorageKey, JSON.stringify(profile));
    render(<App />);

    const copyButton = screen.getByRole("button", {
      name: /copy feedback summary/i
    });
    const statusHint = screen.getByText(
      /no data yet: choose at least one rating or add a note/i
    );
    expect(copyButton).toBeDisabled();
    expect(statusHint).toBeInTheDocument();

    fireEvent.click(screen.getByRole("button", { name: /very useful/i }));
    fireEvent.change(screen.getByLabelText(/feedback notes/i), {
      target: { value: "Clear and useful for mornings." }
    });
    fireEvent.click(copyButton);

    await waitFor(() => {
      expect(writeText).toHaveBeenCalledTimes(1);
    });

    const copiedSummary = writeText.mock.calls[0]?.[0] as string | undefined;
    expect(copiedSummary).toContain("Astral Clock beta-feedback snapshot");
    expect(copiedSummary).toContain("Useful: Very useful");
    expect(copiedSummary).toContain("Notes: Clear and useful for mornings.");
    expect(copiedSummary).toContain("Phase 2 note:");

    const rawDrafts = window.localStorage.getItem(betaFeedbackStorageKey);
    expect(rawDrafts).not.toBeNull();

    const parsedDrafts = JSON.parse(rawDrafts ?? "[]") as Array<{
      notes: string;
      useful?: string;
      clarity?: string;
      visual?: string;
    }>;

    expect(parsedDrafts).toHaveLength(1);
    expect(parsedDrafts[0].notes).toBe("Clear and useful for mornings.");
  });

  it("supports optional local reflection notes on Today", () => {
    window.localStorage.setItem(profileStorageKey, JSON.stringify(profile));

    const { unmount } = render(<App />);

    fireEvent.change(screen.getByLabelText(/reflection notes/i), {
      target: { value: "One short breath before the first action." }
    });
    fireEvent.click(screen.getByRole("button", { name: /save reflection/i }));

    const rawReflections = window.localStorage.getItem(reflectionStorageKey);
    expect(rawReflections).not.toBeNull();

    const parsedReflections = JSON.parse(rawReflections ?? "[]") as Array<{
      text: string;
      recordedAt: string;
    }>;

    expect(parsedReflections).toHaveLength(1);
    expect(parsedReflections[0].text).toBe(
      "One short breath before the first action."
    );

    unmount();
    render(<App />);

    expect(
      screen.getAllByText(/one short breath before the first action/i)[0]
    ).toBeInTheDocument();
    expect(screen.getByText(/latest local reflection:/i)).toBeInTheDocument();

    fireEvent.click(screen.getByRole("button", { name: /clear local reflections/i }));
    expect(screen.getByText(/local reflections cleared/i)).toBeInTheDocument();
    expect(window.localStorage.getItem(reflectionStorageKey)).toBeNull();
    expect(screen.getByText(/no local reflection notes yet/i)).toBeInTheDocument();
  });

  it("keeps local profile data when edit mode is canceled", () => {
    window.localStorage.setItem(profileStorageKey, JSON.stringify(profile));

    render(<App />);

    fireEvent.click(screen.getByRole("button", { name: "Profile" }));
    fireEvent.click(screen.getByRole("button", { name: /edit/i }));
    fireEvent.change(screen.getByLabelText(/display name/i), {
      target: { value: "Should not save" }
    });
    fireEvent.click(screen.getByRole("button", { name: /cancel/i }));

    expect(screen.getByText("Aura")).toBeInTheDocument();

    const savedProfile = JSON.parse(
      window.localStorage.getItem(profileStorageKey) ?? "{}"
    ) as UserProfile;

    expect(savedProfile.displayName).toBe("Aura");
  });
});
