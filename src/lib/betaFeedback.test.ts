import { beforeEach, describe, expect, it } from "vitest";
import {
  betaFeedbackStorageKey,
  createEmptyBetaFeedbackDraft,
  formatBetaFeedbackSummary,
  getBetaFeedbackAnswerLines,
  getBetaFeedbackHistoryLine,
  hasBetaFeedbackContent,
  loadFeedbackDrafts,
  saveFeedbackDraft
} from "./betaFeedback";

describe("beta feedback storage", () => {
  beforeEach(() => {
    window.localStorage.clear();
  });

  it("formats summary text with answers and manual-upload note", () => {
    const summary = formatBetaFeedbackSummary({
      useful: "high",
      clarity: "low",
      visual: "medium",
      notes: "  Calm language helps.  "
    });

    expect(summary).toContain("Useful: Very useful");
    expect(summary).toContain("Clarity: Confusing");
    expect(summary).toContain("Visual: Pleasant");
    expect(summary).toContain("Notes: Calm language helps.");
    expect(summary).toContain("Phase 2 note:");
  });

  it("detects empty beta feedback correctly", () => {
    expect(
      hasBetaFeedbackContent({ notes: "", recordedAt: new Date().toISOString() })
    ).toBe(false);
    expect(
      hasBetaFeedbackContent({ useful: "medium", recordedAt: new Date().toISOString() })
    ).toBe(true);
  });

  it("loads, normalizes, and stores feedback history with a size cap", () => {
    const keepNewest = saveFeedbackDraft({
      useful: "high",
      notes: "First"
    });
    const keepSecond = saveFeedbackDraft({
      useful: "low",
      notes: "Second"
    });
    const keepThird = saveFeedbackDraft({
      clarity: "medium",
      notes: "Third"
    });

    expect(keepNewest.length).toBe(1);
    expect(keepSecond.length).toBe(2);
    expect(keepThird.length).toBe(3);

    expect(loadFeedbackDrafts()).toEqual(keepThird);
    expect(loadFeedbackDrafts()[0].notes).toBe("Third");
  });

  it("summarizes local draft history and answer lines", () => {
    const draft = createEmptyBetaFeedbackDraft();
    draft.visual = "high";
    draft.notes = "Good mood";

    expect(getBetaFeedbackHistoryLine(draft)).toContain("Visual: Beautiful");
    expect(getBetaFeedbackAnswerLines(draft)).toHaveLength(2);
  });

  it("ignores truncated local data and keeps storage empty when malformed", () => {
    window.localStorage.setItem(
      betaFeedbackStorageKey,
      JSON.stringify([{ recordedAt: 123, useful: "nope", notes: 123 }])
    );

    expect(loadFeedbackDrafts()).toEqual([]);
  });
});
