# Astral Clock Beta Feedback

Last updated: 2026-06-03 02:59 +01:00

## Goal

Help Bidi collect quick, reliable directional feedback during Phase 2 without adding backend or analytics.

The feedback surface is intentionally small:

- one optional card in `Today`;
- simple rating chips for:
  - usefulness,
  - clarity vs confusion,
  - visual appeal;
- one free-text notes area;
- one `Copy feedback summary` action that produces a plain-text block;
- optional local draft history saved in browser localStorage only.

## How Bidi should recruit testers

- invite 6–12 early testers with a short message that this is a local-only beta;
- ask for a mix of first-time and returning users;
- recruit both visual-sensitive and calm-ritual-seeking users;
- make expectation explicit: feedback is optional and does not slow the daily ritual flow;
- suggest one-on-one quick calls with at least one 3-day run.

Suggested onboarding script:

1. Complete onboarding once.
2. Open Today for at least 2–3 consecutive days.
3. Use the feedback card once per day after reviewing the ritual.
4. Use the `Copy feedback summary` button and paste into your preferred notes/chat/thread.

## What testers should try

- complete onboarding with full birth context:
  - birth date,
  - birth time,
  - birthplace;
- switch Light/Dark/Auto theme once to verify control remains local;
- verify each `Today` surface:
  - greeting,
  - personal day,
  - suggested action,
  - reflection prompt;
- run Decode and Numbers at least once so context feels complete;
- open Feedback and submit a mix of:
  - one mostly positive day;
  - one "confusing" day;
  - one visual-appeal concern.

## What feedback to collect

Each summary should be interpreted across three axes:

- usefulness:
  - Did the ritual feel useful this day?
- confusion:
  - Which part felt unclear (time reading, reflection prompt, structure, labels)?
- visual feel:
  - Calm / busy / hard to read;
- optional short note:
  - one sentence is enough;
  - mention what to improve first.

The manual summary output is stable and intended for paste into:

- Discord/Slack thread;
- Notion/Google doc;
- email update;
- manual tracker spreadsheet.

## Known limitations

- no backend submission in Phase 2;
- no auto-sync or aggregated analytics dashboard;
- feedback is stored per-browser only;
- no reminders or follow-up scheduling UI;
- summary is intentionally short so large textual input is unsupported;
- local history is intentionally restrained (latest local drafts only).

## Privacy and local-only behavior

- no automatic network submission;
- no user accounts, no sync, and no remote profile copy;
- `Profile`, `Today` state, feedback drafts, and optional reflection notes are browser-local only;
- a profile reset clears feedback drafts in the same action.

Copy text shown on feedback summary:

> Phase 2 note: no automatic network upload; this summary is manual and local-only.

## Current mechanism

See `src/pages/TodayPage.tsx` and `src/lib/betaFeedback.ts` for the implemented surface and storage helpers.
