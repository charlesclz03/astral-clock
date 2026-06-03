export const betaFeedbackStorageKey = "astral-clock:beta-feedback-drafts:v1";

export type BetaFeedbackRating = "high" | "medium" | "low";
export type BetaFeedbackQuestion = "useful" | "clarity" | "visual";

export type BetaFeedbackDraft = {
  useful?: BetaFeedbackRating;
  clarity?: BetaFeedbackRating;
  visual?: BetaFeedbackRating;
  notes: string;
  recordedAt: string;
};

export type BetaFeedbackQuestionConfig = {
  id: BetaFeedbackQuestion;
  label: string;
  options: ReadonlyArray<{ value: BetaFeedbackRating; label: string }>;
};

export const betaFeedbackQuestionConfig: ReadonlyArray<BetaFeedbackQuestionConfig> = [
  {
    id: "useful",
    label: "How useful was today's ritual?",
    options: [
      { value: "high", label: "Very useful" },
      { value: "medium", label: "Somewhat useful" },
      { value: "low", label: "Not useful yet" }
    ]
  },
  {
    id: "clarity",
    label: "Was the reading easy to understand?",
    options: [
      { value: "high", label: "Very clear" },
      { value: "medium", label: "Somewhat clear" },
      { value: "low", label: "Confusing" }
    ]
  },
  {
    id: "visual",
    label: "How visually appealing was today's screen?",
    options: [
      { value: "high", label: "Beautiful" },
      { value: "medium", label: "Pleasant" },
      { value: "low", label: "Too busy" }
    ]
  }
];

const maxFeedbackDraftHistory = 5;

export function isBetaFeedbackRating(
  value: unknown
): value is BetaFeedbackRating {
  return value === "high" || value === "medium" || value === "low";
}

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null;
}

export function normalizeBetaFeedbackDraft(
  draft: Partial<BetaFeedbackDraft>
): BetaFeedbackDraft {
  return {
    useful: isBetaFeedbackRating(draft.useful) ? draft.useful : undefined,
    clarity: isBetaFeedbackRating(draft.clarity) ? draft.clarity : undefined,
    visual: isBetaFeedbackRating(draft.visual) ? draft.visual : undefined,
    notes: typeof draft.notes === "string" ? draft.notes.trim() : "",
    recordedAt:
      typeof draft.recordedAt === "string" && draft.recordedAt.length > 0
        ? draft.recordedAt
        : new Date().toISOString()
  };
}

export function hasBetaFeedbackContent(
  draft: Partial<BetaFeedbackDraft>
): boolean {
  const normalizedDraft = normalizeBetaFeedbackDraft(draft);

  return Boolean(
    normalizedDraft.useful ||
      normalizedDraft.clarity ||
      normalizedDraft.visual ||
      normalizedDraft.notes.length > 0
  );
}

const labelByQuestion: Record<
  BetaFeedbackQuestion,
  Record<BetaFeedbackRating, string>
> = {
  useful: {
    high: "Very useful",
    medium: "Somewhat useful",
    low: "Not useful yet"
  },
  clarity: {
    high: "Very clear",
    medium: "Somewhat clear",
    low: "Confusing"
  },
  visual: {
    high: "Beautiful",
    medium: "Pleasant",
    low: "Too busy"
  }
};

function questionLabel(question: BetaFeedbackQuestion) {
  if (question === "useful") return "Useful";
  if (question === "clarity") return "Clarity";
  return "Visual";
}

function appendLineIfPresent(
  lines: string[],
  question: BetaFeedbackQuestion,
  value?: BetaFeedbackRating
) {
  if (!value) {
    return;
  }

  lines.push(`${questionLabel(question)}: ${labelByQuestion[question][value]}`);
}

export function getBetaFeedbackAnswerLines(
  draft: BetaFeedbackDraft
): string[] {
  const normalizedDraft = normalizeBetaFeedbackDraft(draft);
  const answerLines: string[] = [];

  appendLineIfPresent(answerLines, "useful", normalizedDraft.useful);
  appendLineIfPresent(answerLines, "clarity", normalizedDraft.clarity);
  appendLineIfPresent(answerLines, "visual", normalizedDraft.visual);

  if (normalizedDraft.notes.length > 0) {
    answerLines.push(`Notes: ${normalizedDraft.notes}`);
  }

  return answerLines;
}

export function getBetaFeedbackHistoryLine(draft: BetaFeedbackDraft): string {
  const lines = getBetaFeedbackAnswerLines(draft);
  if (lines.length === 0) {
    return "Saved draft with no ratings or notes.";
  }

  return lines.join(" · ");
}

export function formatBetaFeedbackSummary(draft: Partial<BetaFeedbackDraft>): string {
  const normalizedDraft = normalizeBetaFeedbackDraft(draft);
  const summaryLines = [
    "Astral Clock beta-feedback snapshot",
    `Recorded at: ${normalizedDraft.recordedAt}`
  ];

  summaryLines.push(...getBetaFeedbackAnswerLines(normalizedDraft));
  summaryLines.push("");
  summaryLines.push(
    "Phase 2 note: no automatic network upload; this summary is manual and local-only."
  );

  return summaryLines.join("\n");
}

export function createEmptyBetaFeedbackDraft(): BetaFeedbackDraft {
  return {
    useful: undefined,
    clarity: undefined,
    visual: undefined,
    notes: "",
    recordedAt: new Date().toISOString()
  };
}

export function loadFeedbackDrafts(
  storage: Storage = window.localStorage
): BetaFeedbackDraft[] {
  const rawDrafts = storage.getItem(betaFeedbackStorageKey);
  if (!rawDrafts) {
    return [];
  }

  try {
    const parsedDrafts: unknown = JSON.parse(rawDrafts);

    if (!Array.isArray(parsedDrafts)) {
      return [];
    }

    return parsedDrafts
      .map((candidate) => {
        if (!isRecord(candidate)) {
          return null;
        }

        return normalizeBetaFeedbackDraft(candidate as Partial<BetaFeedbackDraft>);
      })
      .filter(
        (draft): draft is BetaFeedbackDraft => draft !== null && hasBetaFeedbackContent(draft)
      );
  } catch {
    return [];
  }
}

export function loadLatestFeedbackDraft(
  storage: Storage = window.localStorage
): BetaFeedbackDraft {
  return loadFeedbackDrafts(storage)[0] ?? createEmptyBetaFeedbackDraft();
}

export function saveFeedbackDraft(
  draft: Partial<BetaFeedbackDraft>,
  storage: Storage = window.localStorage
): BetaFeedbackDraft[] {
  const normalizedDraft = normalizeBetaFeedbackDraft(draft);
  const existingDrafts = loadFeedbackDrafts(storage);

  if (!hasBetaFeedbackContent(normalizedDraft)) {
    return existingDrafts;
  }

  const nextDrafts = [normalizedDraft, ...existingDrafts].slice(
    0,
    maxFeedbackDraftHistory
  );

  storage.setItem(betaFeedbackStorageKey, JSON.stringify(nextDrafts));

  return nextDrafts;
}

export function clearFeedbackDrafts(storage: Storage = window.localStorage) {
  storage.removeItem(betaFeedbackStorageKey);
}
