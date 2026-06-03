import { RotateCcw, ScanLine, X } from "lucide-react";
import { useMemo, useState } from "react";
import { decodeTime } from "../lib/timeDecoder";

const presets = ["11:11", "12:12", "12:21", "13:31", "21:12", "22:22"];

export function DecodePage() {
  const [timeInput, setTimeInput] = useState("");
  const interpretation = useMemo(() => decodeTime(timeInput), [timeInput]);
  const showInputError = Boolean(timeInput.trim() && interpretation.error);
  const describedBy = showInputError ? "time-helper time-error" : "time-helper";
  const hasTimeValue = Boolean(timeInput.trim());

  return (
    <div className="page-stack">
      <section className="input-panel">
        <div className="section-heading">
          <ScanLine aria-hidden="true" size={19} />
          <h2>Manual time decoder</h2>
        </div>
        <label htmlFor="decode-time">
          <span>Time</span>
          <input
            aria-describedby={describedBy}
            aria-invalid={showInputError}
            id="decode-time"
            inputMode="numeric"
            name="time"
            onChange={(event) => setTimeInput(event.target.value)}
            placeholder="HH:MM"
            spellCheck={false}
            type="text"
            value={timeInput}
          />
        </label>
        <p className="muted" id="time-helper">
          Enter a time like 11:11, 12:21, or 22:22.
        </p>
        {showInputError ? (
          <p className="form-error" id="time-error" role="alert">
            {interpretation.error}
          </p>
        ) : null}
        {!hasTimeValue && !showInputError ? (
          <p className="decode-empty-state">
            Enter one HH:MM time to preview a deterministic symbol path. The
            current entry stays until you clear it.
          </p>
        ) : null}
        <div className="chip-row" aria-label="Preset times">
          {presets.map((preset) => (
            <button
              className={timeInput === preset ? "is-active-chip" : undefined}
              key={preset}
              onClick={() => setTimeInput(preset)}
              type="button"
            >
              {preset}
            </button>
          ))}
          <button
            aria-label="Clear time"
            disabled={!timeInput}
            onClick={() => setTimeInput("")}
            type="button"
          >
            <X aria-hidden="true" size={16} />
            Clear
          </button>
        </div>
      </section>

      <section className="reading-panel" aria-live="polite">
        <p className="eyebrow">{interpretation.patternLabel}</p>
        <h2 className={showInputError ? "" : "decode-result-heading"}>
          {interpretation.title}
        </h2>
        <p>{interpretation.message}</p>
        {interpretation.normalizedTime && interpretation.digitRoot !== null ? (
          <dl className="reading-meta" aria-label="Time details">
            <div>
              <dt>Time</dt>
              <dd>{interpretation.normalizedTime}</dd>
            </div>
            <div>
              <dt>Digit root</dt>
              <dd>
                {interpretation.digitRoot} - {interpretation.digitMeaning}
              </dd>
            </div>
          </dl>
        ) : null}
      </section>

      <section className="plain-panel">
        <div className="section-heading">
          <RotateCcw aria-hidden="true" size={19} />
          <h2>How Astral Clock reads time</h2>
        </div>
        <p>
          Phase 1 uses local, deterministic checks: first whether the hour and
          minute mirror each other, then whether they reverse, then a simple
          digit root. It is a reflection cue, not a prediction.
        </p>
      </section>
    </div>
  );
}
