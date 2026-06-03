import { ArrowLeft, ArrowRight, Check } from "lucide-react";
import { FormEvent, useMemo, useState } from "react";
import { validateRequiredProfileFields } from "../lib/profileStorage";
import { ThemeSegmentedControl } from "./ThemeSegmentedControl";
import type { ThemePreference, UserProfile } from "../types";

type OnboardingFlowProps = {
  onComplete: (profile: UserProfile) => void;
};

type DraftProfile = {
  displayName: string;
  birthDate: string;
  birthTime: string;
  birthPlace: string;
  themePreference: ThemePreference;
};

const initialDraft: DraftProfile = {
  displayName: "",
  birthDate: "",
  birthTime: "",
  birthPlace: "",
  themePreference: "auto"
};

export function OnboardingFlow({ onComplete }: OnboardingFlowProps) {
  const [step, setStep] = useState(1);
  const [draft, setDraft] = useState<DraftProfile>(initialDraft);
  const [attemptedSubmit, setAttemptedSubmit] = useState(false);

  const validationErrors = useMemo(
    () =>
      validateRequiredProfileFields({
        birthDate: draft.birthDate,
        birthTime: draft.birthTime,
        birthPlace: draft.birthPlace,
        themePreference: draft.themePreference
      }),
    [draft]
  );

  const stepIsValid = useMemo(() => {
    if (step === 1) {
      return !validationErrors.birthDate;
    }

    if (step === 2) {
      return !validationErrors.birthTime && !validationErrors.birthPlace;
    }

    return !validationErrors.themePreference;
  }, [step, validationErrors]);

  const updateDraft = (field: keyof DraftProfile, value: string) => {
    setDraft((current) => ({ ...current, [field]: value }));
  };

  const shouldShowError = (field: keyof typeof validationErrors) =>
    attemptedSubmit && Boolean(validationErrors[field]);

  const handleNext = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setAttemptedSubmit(true);

    if (!stepIsValid) {
      return;
    }

    setAttemptedSubmit(false);
    if (step < 3) {
      setStep((current) => current + 1);
      return;
    }

    onComplete({
      displayName: draft.displayName.trim(),
      birthDate: draft.birthDate,
      birthTime: draft.birthTime,
      birthPlace: draft.birthPlace.trim(),
      themePreference: draft.themePreference
    });
  };

  return (
    <section className="onboarding" aria-labelledby="onboarding-title">
      <div className="onboarding__brand">
        <span className="brand-mark" aria-hidden="true" />
        <p>Astral Clock</p>
      </div>

      <form className="onboarding-card" noValidate onSubmit={handleNext}>
        <div className="step-meter" aria-label={`Step ${step} of 3`}>
          {[1, 2, 3].map((item) => (
            <span className={item <= step ? "is-filled" : ""} key={item} />
          ))}
        </div>

        {step === 1 ? (
          <div className="form-step">
            <p className="eyebrow">Step 1</p>
            <h1 id="onboarding-title">Tell us what you want us to remember.</h1>
            <p className="muted">
              A calm first setup is enough to start your daily reading. Your name
              is optional; your birth date helps generate your personal rhythm.
            </p>
            <label htmlFor="onboarding-display-name">
              <span>Display name</span>
              <input
                autoComplete="given-name"
                name="displayName"
                id="onboarding-display-name"
                onChange={(event) => updateDraft("displayName", event.target.value)}
                placeholder="Bidi, or leave this blank"
                type="text"
                value={draft.displayName}
              />
              <span className="field-hint">
                Optional. It is used for a gentle greeting and stays on this
                device only.
              </span>
            </label>
            <label htmlFor="onboarding-birth-date">
              <span>Birth date</span>
              <input
                aria-describedby={
                  shouldShowError("birthDate") ? "birth-date-error" : "birth-date-hint"
                }
                aria-invalid={shouldShowError("birthDate")}
                name="birthDate"
                id="onboarding-birth-date"
                onChange={(event) => updateDraft("birthDate", event.target.value)}
                required
                type="date"
                value={draft.birthDate}
              />
              {shouldShowError("birthDate") ? (
                <span className="field-error" id="birth-date-error">
                  {validationErrors.birthDate}
                </span>
              ) : (
                <span className="field-hint" id="birth-date-hint">
                  This date is used to build the core number your dashboard is based
                  on.
                </span>
              )}
            </label>
          </div>
        ) : null}

        {step === 2 ? (
          <div className="form-step">
            <p className="eyebrow">Step 2</p>
            <h1 id="onboarding-title">Add your birth context.</h1>
            <p className="muted">
              Time and birthplace help keep your daily timing reading steady and
              local. We do not use lookup services, and nothing is sent outside
              your browser.
            </p>
            <p className="muted">
              You can use your approximate time if you do not know the exact one.
            </p>
            <label htmlFor="onboarding-birth-time">
              <span>Birth time</span>
              <input
                aria-describedby={
                  shouldShowError("birthTime") ? "birth-time-error" : "birth-time-hint"
                }
                aria-invalid={shouldShowError("birthTime")}
                name="birthTime"
                id="onboarding-birth-time"
                onChange={(event) => updateDraft("birthTime", event.target.value)}
                required
                type="time"
                value={draft.birthTime}
              />
              {shouldShowError("birthTime") ? (
                <span className="field-error" id="birth-time-error">
                  {validationErrors.birthTime}
                </span>
              ) : (
                <span className="field-hint" id="birth-time-hint">
                  Approximate time is fine for the beta.
                </span>
              )}
            </label>
            <label htmlFor="onboarding-birth-place">
              <span>Birthplace</span>
              <input
                aria-describedby={
                  shouldShowError("birthPlace") ? "birth-place-error" : "birth-place-hint"
                }
                aria-invalid={shouldShowError("birthPlace")}
                autoComplete="address-level2"
                name="birthPlace"
                id="onboarding-birth-place"
                onChange={(event) => updateDraft("birthPlace", event.target.value)}
                placeholder="Lisbon, Portugal"
                required
                type="text"
                value={draft.birthPlace}
              />
              {shouldShowError("birthPlace") ? (
                <span className="field-error" id="birth-place-error">
                  {validationErrors.birthPlace}
                </span>
              ) : (
                <span className="field-hint" id="birth-place-hint">
                  City and country are enough. Example: Lisbon, Portugal.
                </span>
              )}
            </label>
          </div>
        ) : null}

        {step === 3 ? (
          <div className="form-step">
            <p className="eyebrow">Step 3</p>
            <h1 id="onboarding-title">Choose your light.</h1>
            <p className="muted">
              Auto uses your local clock for day/night comfort. You can change this
              in Profile any time.
            </p>
            <ThemeSegmentedControl
              legend="Theme preference"
              onChange={(value) => updateDraft("themePreference", value)}
              value={draft.themePreference}
            />
          </div>
        ) : null}

        {attemptedSubmit && !stepIsValid ? (
          <p className="form-error" role="alert">
            Please complete the required fields in this step to continue.
          </p>
        ) : null}

        <div className="onboarding-actions">
          <button
            className="ghost-button"
            disabled={step === 1}
            onClick={() => {
              setAttemptedSubmit(false);
              setStep((current) => Math.max(1, current - 1));
            }}
            type="button"
          >
            <ArrowLeft aria-hidden="true" size={18} />
            Back
          </button>
          <button className="primary-button" type="submit">
            {step === 3 ? (
              <>
                <Check aria-hidden="true" size={18} />
                Enter
              </>
            ) : (
              <>
                Next
                <ArrowRight aria-hidden="true" size={18} />
              </>
            )}
          </button>
        </div>
      </form>
    </section>
  );
}
