# Astral Clock Phase 1 Prompt Guide

Last updated: 2026-06-02

Use GPT-5.5 high reasoning for Codex. Work carefully. Do not fabricate verification results.

This guide is intentionally documentation-heavy. Astral Clock Phase 1 is a small MVP, but its feel matters: mobile-first, mystical-minimal, calm, accessible, and not a full Spirit Clock platform.

## Required Reading For Every Prompt

Before implementation, read:

- `README.md`
- `docs/MVP_SPEC.md`
- `docs/PLAN.md`
- `docs/PHASE_1_SCOPE.md`
- `docs/UI_UX_SPEC.md`
- `docs/STATUS.md`
- `docs/PHASE_1_PROGRESS.md`
- `docs/ai/PROJECT_CONTEXT.md`
- `docs/ai/AGENT_INSTRUCTIONS.md`

If any required doc is missing, damaged, or contradicts the current codebase, document the issue in `docs/PHASE_1_PROGRESS.md` and proceed only with the safest interpretation of the available docs.

## Phase 1 Product Boundary

Astral Clock Phase 1 is a simplified MVP, not Spirit Clock.

Core product promise:

> Birth date + current time → one calm daily dashboard and one useful reflection.

Phase 1 should be beta-testable without external APIs, backend accounts, payments, AI chat, or full astrology calculations.

## Phase 1 UI/UX Decisions

Implement Astral Clock as a simplified mobile-first MVP, not Spirit Clock.

Core navigation:

- 4-tab bottom bar: **Today / Decode / Numbers / Profile**
- 3-step onboarding before app entry
- birth date, birth time, and birthplace are required in onboarding
- persistent bottom nav after onboarding
- local-only profile storage
- Auto / Light / Dark theme preference in Profile
- Auto mode should use light mode during the day and dark mode at night using local device time where possible
- visual style: mystical minimal, accessible to non-astrology users
- dark visual base: deep navy / black-blue background, restrained glassy cards
- light visual base: warm moonlit ivory `#F7F2EA`, pale sky-cyan `#EAF6F8`, deep blue-black text `#172033`, astral cyan/violet/gold accents
- bottom nav icons: glassy modern SVG line-icon style, not emoji-only icons
- save reflection / journal history is Phase 2, not Phase 1

Do not add:

- full astrology engine
- AI chat
- backend accounts
- billing
- compatibility/social features
- dense graphs
- full Spirit Clock platform features
- reflection history / journal storage
- external API dependency for core Phase 1 behavior

## Verification Rules For Every Prompt

Run available project commands. Prefer the scripts actually present in `package.json` or project docs, such as:

- `npm run lint`
- `npm run type-check`
- `npm run test`
- `npm run build`

If a command does not exist, say so explicitly in the progress entry. If a command fails, include the failure summary and do not mark the prompt complete unless the prompt was specifically to investigate that failure.

## Mandatory Documentation Update For Every Prompt

Before finishing, append an entry to `docs/PHASE_1_PROGRESS.md` using this shape:

```markdown
## Prompt N — [Title]

Date/time: [actual local date/time]

Files changed:
- `path/to/file`

What was implemented:
- ...

Verification commands run:
- `command` — pass/fail/not available

Pass/fail result:
- ...

Blockers/follow-up:
- ...

Recommended next prompt:
- ...
```

Also update `docs/STATUS.md` if the project state changed.

Never claim success without real command output.

---

## Prompt 0 — Scaffold The MVP App Shell And UI Structure

Task:

Create the initial mobile-first web app scaffold for Astral Clock using the UI/UX decisions in `docs/UI_UX_SPEC.md`.

Scope:

- app shell
- 3-step onboarding flow
- bottom navigation with 4 tabs: Today, Decode, Numbers, Profile
- placeholder page/component for each tab
- theme system with Auto / Light / Dark preference
- local-only profile persistence
- placeholder deterministic utility modules
- basic tests if the stack supports them

Onboarding requirements:

1. Step 1: identity — display name and birth date.
2. Step 2: birth context — birth time and birthplace are required.
3. Step 3: preferences — theme setting: Auto / Light / Dark.

Page requirements:

- Today: current-time hero, daily reading placeholder, personal number placeholder, reflection/action placeholder.
- Decode: manual HH:MM input placeholder and interpretation card placeholder.
- Numbers: life path / personal year / personal day explanation placeholders.
- Profile: stored profile values, theme segmented control, reset profile, local-only privacy note.

Verification:

Run available project commands, preferably:

- `npm run lint`
- `npm run type-check`
- `npm run test`
- `npm run build`

Documentation:

Update `docs/PHASE_1_PROGRESS.md` and `docs/STATUS.md` with exact results. Do not claim success without real command output.

---

## Prompt 1 — Numerology Engine And Numbers Tab Integration

Use GPT-5.5 high reasoning. Work carefully. Do not fabricate verification results.

You are working on Astral Clock Phase 1. Read all required docs listed at the top of this guide before changing code.

Goal:

Implement the deterministic numerology foundation and connect it to the Numbers tab and Today page without expanding into a full spiritual platform.

Tasks:

1. Inspect the scaffold created by Prompt 0 and identify the app stack, package scripts, test framework, and existing utility/module structure.
2. Create or complete pure deterministic numerology utilities for:
   - digit reduction;
   - life path number from birth date;
   - personal year number;
   - personal day number or daily number using the current date;
   - safe formatting/explanation helpers where useful.
3. Keep the implementation deterministic and local-only. Do not call APIs or use AI-generated runtime content.
4. Add tests for the pure numerology functions using the available test framework. Include edge cases for invalid dates, leap-year dates if appropriate, and stable known examples.
5. Connect calculated values to the Numbers tab:
   - life path card;
   - personal year card;
   - personal day/daily number card;
   - short plain-language explanations.
6. Connect one calculated value to the Today page so the dashboard starts to feel personalized.
7. Preserve birth time and birthplace in the profile, but do not implement full astrology or birth chart logic.
8. Keep copy calm, grounded, and accessible. Avoid heavy occult jargon.

UX requirements:

- Numbers tab should explain values clearly without dense charts.
- Today page should not become overloaded; show only the most useful number summary.
- Mobile layout should remain readable and touch-friendly.
- Light and dark themes should both remain usable.

Non-goals:

- no backend;
- no astrology engine;
- no compatibility feature;
- no AI text generation;
- no billing;
- no reflection journal/history.

Verification:

Run available commands from the project, preferably:

- `npm run lint`
- `npm run type-check`
- `npm run test`
- `npm run build`

If any script is unavailable, document that honestly. If any script fails, include the real failure and fix it if it is in scope.

Mandatory documentation update before finishing:

- append the required Prompt 1 progress entry to `docs/PHASE_1_PROGRESS.md`;
- update `docs/STATUS.md` if the numerology engine or app status changed;
- include exact files changed, verification commands, pass/fail results, blockers, and recommended next prompt.

---

## Prompt 2 — Time Oracle Engine And Decode Tab Integration

Use GPT-5.5 high reasoning. Work carefully. Do not fabricate verification results.

You are working on Astral Clock Phase 1. Read all required docs listed at the top of this guide before changing code.

Goal:

Implement a deterministic time-oracle engine for current/manual time readings and connect it to the Decode tab and Today page.

Tasks:

1. Inspect existing time utility placeholders, page components, and tests from prior prompts.
2. Create or complete pure deterministic utilities for:
   - parsing `HH:MM` input safely;
   - validating 24-hour time input;
   - reducing time digits where useful;
   - detecting mirror hours such as `11:11`, `22:22`, `12:12`;
   - detecting reversed mirror hours such as `12:21`, `13:31`, `21:12` where applicable;
   - returning short deterministic meanings.
3. Add tests for valid times, invalid times, mirror hours, reversed mirror hours, and normal times.
4. Connect the engine to the Decode tab:
   - clear HH:MM input;
   - optional quick chips for common times if they fit the UI;
   - interpretation card;
   - short explanation of how Astral Clock reads time.
5. Connect current local time to the Today page:
   - current-time hero;
   - short current-time reading;
   - no noisy auto-refresh behavior unless implemented cleanly and safely.
6. Keep meanings plain-language and approachable. The product should feel meaningful, not like a fake authoritative oracle.

UX requirements:

- Manual input errors should be clear and gentle.
- Decode should work well on mobile.
- The interpretation card should be visually calm and not crowded.
- Avoid gimmicky or alarmist language.

Non-goals:

- no API calls;
- no AI chat;
- no full astrology;
- no predictive claims;
- no journal/history;
- no backend.

Verification:

Run available commands from the project, preferably:

- `npm run lint`
- `npm run type-check`
- `npm run test`
- `npm run build`

Mandatory documentation update before finishing:

- append the required Prompt 2 progress entry to `docs/PHASE_1_PROGRESS.md`;
- update `docs/STATUS.md` if the time-oracle engine or app status changed;
- include exact files changed, verification commands, pass/fail results, blockers, and recommended next prompt.

---

## Prompt 3 — Onboarding, Local Profile, And Theme Hardening

Use GPT-5.5 high reasoning. Work carefully. Do not fabricate verification results.

You are working on Astral Clock Phase 1. Read all required docs listed at the top of this guide before changing code.

Goal:

Harden onboarding, local profile persistence, validation, reset/edit behavior, and Auto / Light / Dark theming so the MVP is usable by a beta tester.

Tasks:

1. Inspect the current onboarding/profile/theme implementation from Prompt 0 and any later changes.
2. Ensure the onboarding flow remains exactly 3 steps:
   - Step 1: display name and birth date;
   - Step 2: birth time and birthplace;
   - Step 3: Auto / Light / Dark theme preference.
3. Enforce required Phase 1 fields:
   - birth date required;
   - birth time required;
   - birthplace required.
4. Add gentle validation and helper copy explaining why birth time and birthplace are requested without making the app feel intimidating.
5. Ensure profile data persists locally only, using browser local storage or the existing local persistence approach.
6. Ensure the Profile tab can show, edit if appropriate, and reset local profile data.
7. Ensure reset behavior is clear, safe, and returns the user to onboarding when expected.
8. Ensure theme preference persists and can be changed from Profile.
9. Implement or harden Auto theme behavior:
   - light mode during daytime;
   - dark mode during night;
   - use local device time;
   - no external API dependency.
10. Add or update tests for profile validation, persistence helpers, theme helpers, and reset behavior where the stack supports it.

UX requirements:

- Onboarding should feel short and reassuring.
- Profile should include a local-only privacy note.
- Segmented theme control should have large tap targets.
- Focus states and active states should be visible.
- Birth-context fields are required, but the copy should stay calm and non-technical.

Non-goals:

- no backend account system;
- no database;
- no geocoding API;
- no astrology chart calculation;
- no payment/billing;
- no reflection journal/history.

Verification:

Run available commands from the project, preferably:

- `npm run lint`
- `npm run type-check`
- `npm run test`
- `npm run build`

Mandatory documentation update before finishing:

- append the required Prompt 3 progress entry to `docs/PHASE_1_PROGRESS.md`;
- update `docs/STATUS.md` if onboarding/profile/theme status changed;
- include exact files changed, verification commands, pass/fail results, blockers, and recommended next prompt.

---

## Prompt 4 — Daily Dashboard UX Completion

Use GPT-5.5 high reasoning. Work carefully. Do not fabricate verification results.

You are working on Astral Clock Phase 1. Read all required docs listed at the top of this guide before changing code.

Goal:

Complete the Today page as the emotional center of the MVP: one calm daily dashboard, one useful reflection, and one suggested action.

Tasks:

1. Inspect the current Today page, numerology engine, time-oracle engine, profile data, and theme system.
2. Build or refine the Today page around the Phase 1 structure:
   - personalized greeting if display name exists;
   - current-time hero;
   - day/night visual state;
   - personal day or daily number card;
   - short current-time or daily reading;
   - one reflection prompt;
   - one suggested action.
3. Use deterministic data only. Do not call AI or external APIs.
4. Combine numerology and time readings lightly. Avoid overloading the user with every possible value.
5. Make the Today page visually polished in both dark and light mode:
   - dark: deep navy / black-blue, soft text, restrained cyan/violet/gold accents;
   - light: warm moonlit ivory, pale sky-cyan, deep blue-black text, astral accents;
   - use glassy cards sparingly.
6. Ensure bottom navigation remains persistent and thumb-friendly after onboarding.
7. Ensure empty/uninitialized profile states route cleanly back to onboarding or show safe fallback UI.
8. Add or update tests where possible for helper functions and any deterministic dashboard composition logic.

UX requirements:

- Today must feel like a simple daily ritual, not a dashboard dump.
- The main reading should be short, calm, and actionable.
- The reflection prompt should not be saved in Phase 1.
- The suggested action should be practical and non-alarmist.
- Mobile spacing and typography should be comfortable.

Non-goals:

- no save reflection button/history;
- no AI-generated readings;
- no full Spirit Clock modules;
- no advanced astrology;
- no social features;
- no payments.

Verification:

Run available commands from the project, preferably:

- `npm run lint`
- `npm run type-check`
- `npm run test`
- `npm run build`

Mandatory documentation update before finishing:

- append the required Prompt 4 progress entry to `docs/PHASE_1_PROGRESS.md`;
- update `docs/STATUS.md` if the Today page or MVP readiness changed;
- include exact files changed, verification commands, pass/fail results, blockers, and recommended next prompt.

---

## Prompt 5 — Final Phase 1 MVP Verification, Polish, And Handoff

Use GPT-5.5 high reasoning. Work carefully. Do not fabricate verification results.

You are working on Astral Clock Phase 1. Read all required docs listed at the top of this guide before changing code.

Goal:

Perform final Phase 1 verification and polish so the MVP can be honestly described as beta-testable, or clearly document what remains blocked.

Tasks:

1. Inspect the full app and all Phase 1 docs:
   - `README.md`;
   - `docs/MVP_SPEC.md`;
   - `docs/PHASE_1_SCOPE.md`;
   - `docs/UI_UX_SPEC.md`;
   - `docs/STATUS.md`;
   - `docs/PHASE_1_PROGRESS.md`.
2. Verify the required user flow manually or through available tests:
   - new user sees onboarding;
   - user completes 3-step onboarding;
   - birth date, birth time, and birthplace are required;
   - profile persists locally;
   - app enters Today tab after onboarding;
   - bottom nav switches between Today / Decode / Numbers / Profile;
   - Profile can change theme and reset profile;
   - reset returns user to onboarding or equivalent clean initial state.
3. Verify deterministic engines:
   - numerology functions are tested;
   - time parsing/reduction/mirror detection functions are tested;
   - invalid inputs are handled safely.
4. Verify UI/UX basics:
   - mobile-sized layout is usable;
   - bottom nav is reachable and readable;
   - active tab state is clear;
   - dark and light themes both have acceptable contrast;
   - no emoji-only nav icons;
   - no dense graphs or Spirit Clock scope creep.
5. Run full available verification commands:
   - `npm run lint` if available;
   - `npm run type-check` if available;
   - `npm run test` if available;
   - `npm run build` if available.
6. Fix small in-scope failures found during verification.
7. If a failure is too large for this prompt, document it clearly and recommend the next prompt.
8. Update docs to create a clean handoff for Phase 2 or beta testing.

Required checks:

- bottom nav works on mobile-sized layouts;
- onboarding saves and resets local profile;
- Auto / Light / Dark theme control works;
- Today / Decode / Numbers / Profile all render;
- deterministic engines have tests;
- lint/type/test/build results are documented honestly;
- Phase 1 non-goals were not accidentally implemented.

Non-goals:

- no deployment unless explicitly requested by Bidi;
- no git commit/push unless explicitly requested and appropriate for the project;
- no payments;
- no backend;
- no Phase 2 features except documenting recommendations.

Verification:

Run every available verification command and include exact pass/fail results. Do not claim success without real command output.

Mandatory documentation update before finishing:

- append the required Prompt 5 progress entry to `docs/PHASE_1_PROGRESS.md`;
- update `docs/STATUS.md` with one of:
  - Phase 1 beta-testable;
  - Phase 1 mostly complete with listed blockers;
  - Phase 1 blocked with reasons;
- create or update a short Phase 2 recommendation section if appropriate, but do not implement Phase 2.

---

## Optional Prompt 6 — Phase 1 Visual Polish Pass

Use this only if Prompt 5 finds that the app is functionally complete but visually too plain.

Goal:

Improve visual cohesion without expanding scope.

Allowed polish:

- better spacing and rhythm;
- improved cards and section hierarchy;
- refined dark/light theme tokens;
- glassy modern SVG nav icons;
- improved empty/error states;
- better mobile readability;
- calmer copy.

Not allowed:

- new major features;
- backend;
- AI chat;
- payments;
- save reflection/history;
- astrology engine;
- Spirit Clock modules.

Verification and documentation rules are the same as every other prompt.
