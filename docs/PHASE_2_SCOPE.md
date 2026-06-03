# Astral Clock Phase 2 Scope

Opened: 2026-06-03 01:13 +01:00
Direction: Polish/beta-first
Owner: Bidi

## Product Boundary

Astral Clock remains the simplified MVP derived from the broader Spirit Clock vision.

Core promise:

> Birth date + current time -> one calm daily dashboard and one useful reflection.

Phase 2 must make the existing MVP feel beta-ready and trustworthy without turning it into the full Spirit Clock platform.

## Phase 2 Beta-Polish Goals

- Finalize the Phase 1 handoff into a clean beta-polish scope.
- Improve onboarding and Profile clarity so testers understand what to enter, why it matters, and how local-only privacy works.
- Polish Today, Decode, Numbers, Profile, onboarding, bottom navigation, and theme surfaces for mobile use.
- Improve accessibility, responsive layout, empty states, validation states, focus states, tap targets, and contrast.
- Add a lightweight beta feedback loop that is local-only or manual-copy, not a backend survey system.
- Evaluate optional local reflection saving only if it helps beta testing without making Astral Clock feel like a heavy journal app.
- Preserve deterministic, testable, backend-free behavior.

## Allowed Work

- Documentation and status updates for Phase 2.
- Onboarding copy, helper text, validation-message, and profile-edit refinements.
- Profile reset confirmation improvements.
- Visual polish within the established mystical-minimal direction.
- Accessibility and mobile ergonomics improvements.
- Focused tests for changed behavior.
- Local-only beta feedback draft or manual-copy flow.
- Small local-only reflection save/history if Bidi accepts the tradeoff and the implementation stays restrained.
- Browser smoke testing and honest verification notes.

## Non-Goals

Do not add:

- backend auth;
- database or synced accounts;
- payments or billing;
- AI chat/coaching;
- full astrology or birth chart engine;
- angels module;
- compatibility or social features;
- complex graphs or heavy analytics;
- external APIs unless Bidi explicitly changes direction;
- autonomous cloud jobs;
- full PWA/store packaging unless Bidi explicitly asks;
- a large journaling product.

## Acceptance Criteria

Phase 2 is acceptable when:

- A beta tester can complete onboarding, understand the required birth context, and see the local-only privacy promise.
- Profile data can be edited, theme can be changed, and local data can be reset with clear confirmation.
- Today, Decode, Numbers, and Profile remain coherent on a mobile viewport.
- Light, Dark, and Auto theme behavior remains usable.
- Validation, empty, error, focus, and reset states are gentle and understandable.
- Any feedback or reflection feature stays local-only and optional.
- The app remains deterministic, backend-free, API-free, payment-free, and simple.
- `npm run lint`, `npm run type-check`, `npm run test`, and `npm run build` are run and documented honestly.
- Browser/mobile smoke-test results are documented honestly, including any tooling limitations.

## UX Quality Bar

Astral Clock should feel:

- mystical minimal, not overdecorated;
- calm, warm, and useful;
- approachable to people who do not know astrology or numerology;
- mobile-first and thumb-friendly;
- readable before it is decorative;
- emotionally clear, with Today remaining one daily ritual rather than a dense dashboard.

Use the established navigation:

- Today;
- Decode;
- Numbers;
- Profile.

Use the established themes:

- Auto;
- Light;
- Dark.

Use the established visual direction:

- warm moonlit ivory and pale sky-cyan in light mode;
- deep navy / black-blue in dark mode;
- restrained astral cyan, violet, and gold accents;
- glassy modern line icons and restrained card surfaces.

## Local-Only Privacy Rules

- Store profile, feedback drafts, and optional reflection data only in the user's browser local storage.
- Do not add accounts, remote sync, analytics, telemetry, or automatic feedback upload.
- Do not call geocoding, astrology, AI, analytics, or survey APIs.
- Make local-only behavior clear in onboarding, Profile, and any feedback/reflection surface.
- If data can be cleared, explain what will be removed before the user confirms.
- Treat tester-entered feedback or reflection text as voluntary local data.

## Current Next Action

Proceed to Prompt 1 - Onboarding And Profile Beta Refinement.
