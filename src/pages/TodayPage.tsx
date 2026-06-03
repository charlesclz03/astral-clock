import {
  Clock3,
  Copy,
  History,
  MessageSquareText,
  MoonStar,
  Sparkles,
  SunMedium
} from "lucide-react";
import { ChangeEvent, useState } from "react";
import {
  betaFeedbackQuestionConfig,
  formatBetaFeedbackSummary,
  getBetaFeedbackAnswerLines,
  getBetaFeedbackHistoryLine,
  hasBetaFeedbackContent,
  loadFeedbackDrafts,
  loadLatestFeedbackDraft,
  saveFeedbackDraft,
  type BetaFeedbackDraft,
  type BetaFeedbackQuestion,
  type BetaFeedbackQuestionConfig,
  type BetaFeedbackRating
} from "../lib/betaFeedback";
import {
  clearReflections,
  createEmptyReflectionDraft,
  loadLatestReflection,
  loadReflectionNotes,
  saveReflection
} from "../lib/localReflection";
import { getTodayDashboardReading } from "../lib/dailyReading";
import type { UserProfile } from "../types";

type TodayPageProps = {
  now: Date;
  profile: UserProfile | null;
};

type FeedbackCopyState = "idle" | "copied" | "empty" | "error";
type ReflectionSaveState = "idle" | "saved" | "cleared" | "empty";

function formatShortDate(rawDate: string) {
  return rawDate.replace("T", " ").slice(0, 16);
}

async function copyTextToClipboard(value: string): Promise<boolean> {
  try {
    if (window.navigator?.clipboard?.writeText) {
      await window.navigator.clipboard.writeText(value);
      return true;
    }
  } catch {
    // fallback below
  }

  try {
    const textarea = document.createElement("textarea");
    textarea.value = value;
    textarea.setAttribute("readonly", "");
    textarea.style.position = "absolute";
    textarea.style.left = "-9999px";
    document.body.appendChild(textarea);
    textarea.select();
    const copied = document.execCommand("copy");
    document.body.removeChild(textarea);
    return copied;
  } catch {
    return false;
  }
}

export function TodayPage({ now, profile }: TodayPageProps) {
  const [feedbackDraft, setFeedbackDraft] = useState<BetaFeedbackDraft>(() =>
    loadLatestFeedbackDraft()
  );
  const [feedbackHistory, setFeedbackHistory] = useState<BetaFeedbackDraft[]>(() =>
    loadFeedbackDrafts()
  );
  const [copyState, setCopyState] = useState<FeedbackCopyState>("idle");
  const [reflectionDraft, setReflectionDraft] =
    useState(createEmptyReflectionDraft);
  const [reflectionHistory, setReflectionHistory] = useState(() =>
    loadReflectionNotes()
  );
  const [reflectionSaveState, setReflectionSaveState] =
    useState<ReflectionSaveState>("idle");

  if (!profile) {
    return (
      <div className="page-stack">
        <section className="reading-panel" aria-live="polite">
          <div className="section-heading">
            <Sparkles aria-hidden="true" size={19} />
            <h2>Begin your daily ritual</h2>
          </div>
          <p>
            Add your birth date, birth time, and birthplace during onboarding so
            Astral Clock can prepare today&apos;s local reading.
          </p>
          <p className="decode-empty-state">
            If this feels unexpected, complete onboarding again from the Profile tab
            to refresh your details.
          </p>
        </section>
      </div>
    );
  }

  const reading = getTodayDashboardReading(profile, now);
  const StateIcon = reading.dayNightState === "day" ? SunMedium : MoonStar;
  const hasFeedbackContent = hasBetaFeedbackContent(feedbackDraft);
  const hasNoHistory = feedbackHistory.length === 0;
  const hasNoReflectionHistory = reflectionHistory.length === 0;
  const hasReflectionInput = reflectionDraft.text.trim().length > 0;
  const latestReflection = reflectionHistory[0] ?? loadLatestReflection();

  const handleRating = (question: BetaFeedbackQuestion, value: BetaFeedbackRating) => {
    setFeedbackDraft((current) => ({
      ...current,
      [question]: value,
      recordedAt: new Date().toISOString()
    }));
    setCopyState("idle");
  };

  const handleNotesChange = (event: ChangeEvent<HTMLTextAreaElement>) => {
    setFeedbackDraft((current) => ({
      ...current,
      notes: event.target.value,
      recordedAt: new Date().toISOString()
    }));
    setCopyState("idle");
  };

  const handleCopyFeedback = async () => {
    if (!hasFeedbackContent) {
      setCopyState("empty");
      return;
    }

    const normalizedDraft: BetaFeedbackDraft = {
      ...feedbackDraft,
      notes: feedbackDraft.notes.trim(),
      recordedAt: new Date().toISOString()
    };

    const summary = formatBetaFeedbackSummary(normalizedDraft);
    const copied = await copyTextToClipboard(summary);

    if (!copied) {
      setCopyState("error");
      return;
    }

    const nextHistory = saveFeedbackDraft(normalizedDraft);
    setFeedbackHistory(nextHistory);
    setFeedbackDraft(normalizedDraft);
    setCopyState("copied");
  };

  const handleReflectionChange = (event: ChangeEvent<HTMLTextAreaElement>) => {
    setReflectionDraft((current) => ({
      ...current,
      text: event.target.value,
      recordedAt: new Date().toISOString()
    }));
    setReflectionSaveState("idle");
  };

  const handleSaveReflection = () => {
    if (!hasReflectionInput) {
      setReflectionSaveState("empty");
      return;
    }

    const nextReflections = saveReflection({
      text: reflectionDraft.text
    });

    setReflectionHistory(nextReflections);
    setReflectionDraft(createEmptyReflectionDraft());
    setReflectionSaveState("saved");
  };

  const handleClearReflections = () => {
    clearReflections();
    setReflectionHistory([]);
    setReflectionSaveState("cleared");
  };

  const answerPreview = getBetaFeedbackAnswerLines(feedbackDraft);
  const copyMessage =
    copyState === "copied"
      ? "Feedback summary copied. Paste this into your notes or message."
      : copyState === "error"
        ? "Copy failed. Please try again in this browser."
        : copyState === "empty"
          ? "Add a rating or a short note to prepare a shareable summary."
          : null;

  return (
    <div className="page-stack today-stack">
      <section
        className={`time-hero time-hero--${reading.dayNightState}`}
        aria-label="Current time"
      >
        <div className="time-hero__copy">
          <p>{reading.dateLabel}</p>
          <h2>{reading.greeting}</h2>
          <strong>{reading.timeLabel}</strong>
          <span>
            {reading.dayNightLabel} - {reading.timePatternLabel}
          </span>
        </div>
        <div className="time-hero__state" aria-hidden="true">
          <StateIcon size={46} strokeWidth={1.45} />
        </div>
      </section>

      <section className="reading-panel daily-focus-panel">
        <div className="section-heading">
          <Sparkles aria-hidden="true" size={19} />
          <h2>Today&apos;s thread</h2>
        </div>
        <p className="daily-focus-panel__reading">{reading.mainReading}</p>
        <p className="daily-focus-panel__state">{reading.dayNightDescription}</p>
      </section>

      <div className="today-grid">
        <section className="number-card number-card--today" aria-label="Personal day">
          <span>Personal day</span>
          <strong>{reading.personalDayLabel}</strong>
          <p>{reading.personalDayMeaning}</p>
        </section>

        <section className="daily-action-card" aria-label="Suggested action">
          <div className="section-heading">
            <Clock3 aria-hidden="true" size={19} />
            <h2>Suggested action</h2>
          </div>
          <p>{reading.action}</p>
        </section>
      </div>

      <section className="reflection-panel">
        <span>Reflection prompt</span>
        <h2>{reading.reflection}</h2>
        <p>Let one honest sentence be enough.</p>

        <label htmlFor="today-reflection-notes">
          <span>Reflection notes (optional)</span>
          <textarea
            aria-describedby="today-reflection-notes-hint"
            id="today-reflection-notes"
            onChange={handleReflectionChange}
            placeholder="Add one sentence you want to keep for tomorrow."
            value={reflectionDraft.text}
          />
          <span className="field-hint" id="today-reflection-notes-hint">
            Saved locally only. This is optional and does not affect the ritual.
          </span>
        </label>

        <div className="inline-actions">
          <button
            className="primary-button"
            disabled={!hasReflectionInput}
            onClick={handleSaveReflection}
            type="button"
          >
            Save reflection
          </button>
          <button
            className="ghost-button"
            disabled={hasNoReflectionHistory}
            onClick={handleClearReflections}
            type="button"
          >
            Clear local reflections
          </button>
        </div>

        {reflectionSaveState === "saved" ? (
          <p className="feedback-copy-state" role="status">
            Reflection saved locally.
          </p>
        ) : null}
        {reflectionSaveState === "cleared" ? (
          <p className="feedback-copy-state" role="status">
            Local reflections cleared.
          </p>
        ) : null}
        {reflectionSaveState === "empty" ? (
          <p className="feedback-copy-hint" role="status">
            Add a short sentence before saving a reflection note.
          </p>
        ) : null}

        {latestReflection ? (
          <p className="muted">
            Latest local reflection:
            <strong> {latestReflection.text}</strong>
          </p>
        ) : (
          <p className="muted">No local reflection notes yet.</p>
        )}

        <details className="feedback-history">
          <summary>
            <History aria-hidden="true" size={16} />
            <span>Recent local reflections</span>
            <span aria-hidden="true" className="feedback-history-count">
              {reflectionHistory.length}
            </span>
          </summary>
          {hasNoReflectionHistory ? (
            <p className="muted">No local reflection history yet.</p>
          ) : (
            <ul className="feedback-history__list">
              {reflectionHistory.map((reflection, index) => (
                <li key={`${reflection.recordedAt}-${index}`}>
                  <time>{formatShortDate(reflection.recordedAt)}</time>
                  <p>{reflection.text}</p>
                </li>
              ))}
            </ul>
          )}
        </details>
      </section>

      <section className="feedback-panel">
        <div className="section-heading">
          <MessageSquareText aria-hidden="true" size={19} />
          <h2>Beta feedback</h2>
        </div>
        <p className="muted">
          Optional and local-only. Nothing is sent automatically in Phase 2. Use Copy
          and paste the summary to Bidi manually.
        </p>

        {betaFeedbackQuestionConfig.map((question: BetaFeedbackQuestionConfig) => (
          <fieldset className="feedback-fieldset" key={question.id}>
            <legend>{question.label}</legend>
            <div
              className="chip-row"
              aria-label={question.label}
              role="radiogroup"
            >
              {question.options.map((option) => (
                <button
                  type="button"
                  className={
                    feedbackDraft[question.id] === option.value ? "is-active-chip" : ""
                  }
                  key={`${question.id}-${option.value}`}
                  onClick={() => handleRating(question.id, option.value)}
                  aria-pressed={feedbackDraft[question.id] === option.value}
                  aria-label={option.label}
                >
                  {option.label}
                </button>
              ))}
            </div>
          </fieldset>
        ))}

        <label htmlFor="beta-feedback-notes">
          <span>Feedback notes (optional)</span>
          <textarea
            aria-describedby="beta-feedback-notes-hint"
            id="beta-feedback-notes"
            onChange={handleNotesChange}
            placeholder="Was anything confusing, useful, or visually off?"
            value={feedbackDraft.notes}
          />
          <span className="field-hint" id="beta-feedback-notes-hint">
            Share one short sentence about usefulness, clarity, or visual feel.
          </span>
        </label>

        <button
          className="primary-button"
          disabled={!hasFeedbackContent}
          onClick={handleCopyFeedback}
          type="button"
        >
          <Copy aria-hidden="true" size={18} />
          Copy feedback summary
        </button>

        {copyMessage ? (
          <p className="feedback-copy-state" role="status">
            {copyMessage}
          </p>
        ) : null}

        {!hasFeedbackContent ? (
          <p className="feedback-copy-hint">
            No data yet: choose at least one rating or add a note.
          </p>
        ) : (
          <p className="muted">
            Current draft preview:
            {answerPreview.length > 0
              ? ` ${answerPreview.join(" · ")}`
              : " (ratings and notes not set yet)"}
          </p>
        )}

        <details className="feedback-history">
          <summary>
            <History aria-hidden="true" size={16} />
            <span>Recent local feedback drafts</span>
            <span aria-hidden="true" className="feedback-history-count">
              {feedbackHistory.length}
            </span>
          </summary>
          {hasNoHistory ? (
            <p className="muted">No local draft history yet.</p>
          ) : (
            <ul className="feedback-history__list">
              {feedbackHistory.map((draft, index) => (
                <li key={`${draft.recordedAt}-${index}`}>
                  <time>{formatShortDate(draft.recordedAt)}</time>
                  <p>{getBetaFeedbackHistoryLine(draft)}</p>
                </li>
              ))}
            </ul>
          )}
        </details>
      </section>
    </div>
  );
}
