import { Check, Edit3, RotateCcw, ShieldCheck, X } from "lucide-react";
import { FormEvent, useMemo, useState } from "react";
import { ThemeSegmentedControl } from "../components/ThemeSegmentedControl";
import { validateRequiredProfileFields } from "../lib/profileStorage";
import type { ThemePreference, UserProfile } from "../types";

type ProfilePageProps = {
  profile: UserProfile;
  onResetProfile: () => void;
  onUpdateProfile: (profile: UserProfile) => void;
};

export function ProfilePage({
  profile,
  onResetProfile,
  onUpdateProfile
}: ProfilePageProps) {
  const [isEditing, setIsEditing] = useState(false);
  const [showResetConfirmation, setShowResetConfirmation] = useState(false);
  const [attemptedSave, setAttemptedSave] = useState(false);
  const [draft, setDraft] = useState({
    displayName: profile.displayName,
    birthDate: profile.birthDate,
    birthTime: profile.birthTime,
    birthPlace: profile.birthPlace
  });

  const validationErrors = useMemo(
    () =>
      validateRequiredProfileFields({
        birthDate: draft.birthDate,
        birthTime: draft.birthTime,
        birthPlace: draft.birthPlace
      }),
    [draft]
  );
  const hasValidationErrors = Object.keys(validationErrors).length > 0;

  const normalizedDraft = useMemo(
    () => ({
      displayName: draft.displayName.trim(),
      birthDate: draft.birthDate,
      birthTime: draft.birthTime,
      birthPlace: draft.birthPlace.trim()
    }),
    [draft]
  );

  const hasDraftChanges = useMemo(
    () =>
      normalizedDraft.displayName !== profile.displayName ||
      normalizedDraft.birthDate !== profile.birthDate ||
      normalizedDraft.birthTime !== profile.birthTime ||
      normalizedDraft.birthPlace !== profile.birthPlace,
    [normalizedDraft, profile]
  );

  const shouldShowError = (field: keyof typeof validationErrors) =>
    attemptedSave && Boolean(validationErrors[field]);

  const handleThemeChange = (themePreference: ThemePreference) => {
    onUpdateProfile({ ...profile, themePreference });
  };

  const handleDraftChange = (field: keyof typeof draft, value: string) => {
    setDraft((current) => ({ ...current, [field]: value }));
  };

  const handleEditProfile = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setAttemptedSave(true);

    if (hasValidationErrors) {
      return;
    }

    onUpdateProfile({
      ...profile,
      ...normalizedDraft
    });
    setDraft(normalizedDraft);
    setAttemptedSave(false);
    setIsEditing(false);
  };

  const cancelEdit = () => {
    setAttemptedSave(false);
    setDraft({
      displayName: profile.displayName,
      birthDate: profile.birthDate,
      birthTime: profile.birthTime,
      birthPlace: profile.birthPlace
    });
    setIsEditing(false);
  };

  return (
    <div className="page-stack">
      <section className="profile-panel">
        <div className="section-heading section-heading--split">
          <h2>Stored profile</h2>
          {!isEditing ? (
            <button
              className="ghost-button ghost-button--compact"
              onClick={() => {
                setDraft({
                  displayName: profile.displayName,
                  birthDate: profile.birthDate,
                  birthTime: profile.birthTime,
                  birthPlace: profile.birthPlace
                });
                setShowResetConfirmation(false);
                setIsEditing(true);
              }}
              type="button"
            >
              <Edit3 aria-hidden="true" size={16} />
              Edit
            </button>
          ) : null}
        </div>
        <p className="muted">
          Your profile is always local. Edit your details and save only when you
          are ready.
        </p>

        {isEditing ? (
          <form className="profile-edit-form" noValidate onSubmit={handleEditProfile}>
            <label htmlFor="profile-display-name">
              <span>Display name</span>
              <input
                autoComplete="given-name"
                name="displayName"
                id="profile-display-name"
                onChange={(event) =>
                  handleDraftChange("displayName", event.target.value)
                }
                placeholder="Optional"
                type="text"
                value={draft.displayName}
              />
              <span className="field-hint">
                Optional. This name is only for a softer greeting in-app.
              </span>
            </label>
            <label htmlFor="profile-birth-date">
              <span>Birth date</span>
              <input
                aria-describedby={
                  shouldShowError("birthDate")
                    ? "profile-birth-date-error"
                    : "profile-birth-date-hint"
                }
                aria-invalid={shouldShowError("birthDate")}
                name="birthDate"
                id="profile-birth-date"
                onChange={(event) =>
                  handleDraftChange("birthDate", event.target.value)
                }
                required
                type="date"
                value={draft.birthDate}
              />
              {shouldShowError("birthDate") ? (
                <span className="field-error" id="profile-birth-date-error">
                  {validationErrors.birthDate}
                </span>
              ) : (
                <span className="field-hint" id="profile-birth-date-hint">
                  Required for your daily number rhythm.
                </span>
              )}
            </label>
            <label htmlFor="profile-birth-time">
              <span>Birth time</span>
              <input
                aria-describedby={
                  shouldShowError("birthTime")
                    ? "profile-birth-time-error"
                    : "profile-birth-time-hint"
                }
                aria-invalid={shouldShowError("birthTime")}
                name="birthTime"
                id="profile-birth-time"
                onChange={(event) =>
                  handleDraftChange("birthTime", event.target.value)
                }
                required
                type="time"
                value={draft.birthTime}
              />
              {shouldShowError("birthTime") ? (
                <span className="field-error" id="profile-birth-time-error">
                  {validationErrors.birthTime}
                </span>
              ) : (
                <span className="field-hint" id="profile-birth-time-hint">
                  Helps keep the time reading in your profile consistent.
                </span>
              )}
            </label>
            <label htmlFor="profile-birth-place">
              <span>Birthplace</span>
              <input
                aria-describedby={
                  shouldShowError("birthPlace")
                    ? "profile-birth-place-error"
                    : "profile-birth-place-hint"
                }
                aria-invalid={shouldShowError("birthPlace")}
                autoComplete="address-level2"
                name="birthPlace"
                id="profile-birth-place"
                onChange={(event) =>
                  handleDraftChange("birthPlace", event.target.value)
                }
                placeholder="Lisbon, Portugal"
                required
                type="text"
                value={draft.birthPlace}
              />
              {shouldShowError("birthPlace") ? (
                <span className="field-error" id="profile-birth-place-error">
                  {validationErrors.birthPlace}
                </span>
              ) : (
                <span className="field-hint" id="profile-birth-place-hint">
                  City and country are enough for this beta flow.
                </span>
              )}
            </label>
            {attemptedSave && hasValidationErrors ? (
              <p className="form-error" role="alert">
                Please complete the required birth details before saving.
              </p>
            ) : null}
            {!hasDraftChanges ? (
              <p className="muted" id="profile-save-hint">
                Make a change to enable Save.
              </p>
            ) : null}
            <div className="inline-actions">
              <button className="ghost-button" onClick={cancelEdit} type="button">
                <X aria-hidden="true" size={18} />
                Cancel
              </button>
              <button
                className="primary-button"
                disabled={!hasDraftChanges}
                aria-describedby={!hasDraftChanges ? "profile-save-hint" : undefined}
                type="submit"
              >
                <Check aria-hidden="true" size={18} />
                Save
              </button>
            </div>
          </form>
        ) : (
          <dl>
            <div>
              <dt>Name</dt>
              <dd>{profile.displayName || "Not set"}</dd>
            </div>
            <div>
              <dt>Birth date</dt>
              <dd>{profile.birthDate}</dd>
            </div>
            <div>
              <dt>Birth time</dt>
              <dd>{profile.birthTime}</dd>
            </div>
            <div>
              <dt>Birthplace</dt>
              <dd>{profile.birthPlace}</dd>
            </div>
          </dl>
        )}
      </section>

      <section className="input-panel">
        <ThemeSegmentedControl
          legend="Theme setting"
          onChange={handleThemeChange}
          value={profile.themePreference}
        />
      </section>

      <section className="privacy-note">
        <ShieldCheck aria-hidden="true" size={20} />
        <div>
          <h2>Local-only in Phase 1</h2>
          <p>
            Your profile, beta feedback drafts, and reflection notes stay in this
            browser only. Astral Clock does not use backend accounts yet.
          </p>
        </div>
      </section>

      {showResetConfirmation ? (
        <section className="reset-confirmation" aria-live="polite">
          <div>
            <h2>Clear local profile data?</h2>
            <p>
              This removes your saved name, birth details, theme choice, beta
              feedback drafts, and reflection notes from this device only. After
              confirming, you will return to onboarding.
            </p>
          </div>
          <div className="inline-actions">
            <button
              className="ghost-button"
              onClick={() => setShowResetConfirmation(false)}
              type="button"
            >
              <X aria-hidden="true" size={18} />
              Keep profile data
            </button>
            <button className="danger-button" onClick={onResetProfile} type="button">
              <RotateCcw aria-hidden="true" size={18} />
              Remove local profile
            </button>
          </div>
        </section>
      ) : (
        <button
          className="danger-button"
          onClick={() => {
            setIsEditing(false);
            setShowResetConfirmation(true);
          }}
          type="button"
        >
          <RotateCcw aria-hidden="true" size={18} />
          Reset local profile
        </button>
      )}
    </div>
  );
}
