# Astral Clock — Phase 2 Prompt Guide

Last updated: 2026-06-03 00:43 WEST
Owner: Bidi
Operator agent: Aura / Hermes Agent
Direction chosen by Bidi: Polish/beta-first — onboarding/profile refinements, visual polish, accessibility, and beta tester feedback loop.

Use GPT-5.5 high reasoning for Codex. Work carefully. Do not fabricate verification results.

## Product Boundary

Astral Clock is the simplified MVP derived from the broader Spirit Clock vision.

Core promise:

> Birth date + current time → one calm daily dashboard and one useful reflection.

Phase 2 must preserve the simplicity discipline from Phase 1. Do not turn Astral Clock into the full Spirit Clock platform.

## Current Verified Phase 1 State

Based on current project documentation:

- Phase 1 is ending with final MVP verification, polish, and handoff.
- The app is a mobile-first React + Vite + TypeScript web app.
- Current app surfaces:
  - onboarding;
  - Today;
  - Decode;
  - Numbers;
  - Profile;
  - Auto / Light / Dark theme behavior;
  - local-only browser storage;
  - deterministic numerology;
  - deterministic time oracle;
  - Today daily ritual surface.
- Latest documented checks passed:
  - `npm run lint`;
  - `npm run type-check`;
  - `npm run test`;
  - `npm run build`.
- Browser smoke testing verified onboarding, Today, Profile theme switching, and mobile viewport behavior.
- Known browser automation notes:
  - Playwright `fill` did not reliably update React state for native date/time inputs;
  - DOM-level typing worked;
  - Browser page-evaluation context did not expose `localStorage`, so smoke tests should prefer visible UI interaction.

## Required Reading For Every Prompt

Before doing work, Codex must read:

- `README.md`
- `docs/MVP_SPEC.md`
- `docs/PLAN.md`
- `docs/STATUS.md`
- `docs/PHASE_1_SCOPE.md`
- `docs/PHASE_1_PROGRESS.md`
- `docs/PHASE_2_SCOPE.md` if present
- `docs/PHASE_2_PROGRESS.md` if present
- `docs/UI_UX_SPEC.md`
- `docs/ai/PROJECT_CONTEXT.md` if present
- `docs/ai/AGENT_INSTRUCTIONS.md` if present
- `docs/prompts/phase-1-prompts.md`
- `docs/prompts/phase-2-prompts.md`

## Phase 2 Goal

Phase 2 should make Astral Clock feel beta-ready and trustworthy for early testers.

Priority order:

1. finalize the Phase 1 handoff into a clean Phase 2 scope;
2. improve onboarding/profile clarity and resilience;
3. polish Today, Decode, Numbers, and Profile visual experience;
4. improve accessibility, responsive layout, empty/error states, and touch ergonomics;
5. add a lightweight beta feedback loop;
6. optionally add local-only reflection history if it supports beta testing without bloating the app;
7. keep the app backend-free, API-free, payment-free, and local-only.

## Phase 2 Non-Goals

Do not add:

- backend auth;
- database;
- payments;
- AI chat/coaching;
- full astrology or birth chart engine;
- angels module;
- compatibility/social features;
- complex graphs;
- heavy analytics;
- autonomous cloud jobs;
- external APIs unless Bidi explicitly changes direction;
- full PWA/store packaging unless Bidi explicitly asks.

## UX Direction

Astral Clock should remain:

- mystical minimal;
- mobile-first;
- approachable to users who do not know astrology/numerology;
- calm, warm, and useful;
- visually polished but not overdecorated;
- local-only and privacy-forward.

Use the established navigation:

- Today;
- Decode;
- Numbers;
- Profile.

Use the established themes:

- Auto;
- Light;
- Dark.

Use the established color direction:

- warm moonlit ivory and pale sky-cyan for light mode;
- deep navy / black-blue for dark mode;
- restrained astral cyan, violet, and gold accents;
- glassy modern line icons and restrained card surfaces.

## Global Rules For Every Phase 2 Prompt

Every prompt must:

1. Work inside `C:\Projects\Astral Clock` / `/mnt/c/Projects/Astral Clock`.
2. Preserve the simple Astral Clock MVP boundary.
3. Read canonical docs first.
4. Keep implementation deterministic and testable.
5. Avoid external APIs and backend dependencies.
6. Keep local-only privacy behavior clear.
7. Run verification commands before claiming completion.
8. Update `docs/PHASE_2_PROGRESS.md` and `docs/STATUS.md` before finishing.
9. Document exact command results and browser smoke-test results honestly.
10. If a browser/tooling issue occurs, record the blocker instead of inventing a pass.

## Mandatory Documentation Entry Format

Append this shape to `docs/PHASE_2_PROGRESS.md` before finishing each prompt:

```markdown
## Prompt N — [Title]

Date/time: [actual local date/time]

Files changed:
- `path`

What was implemented:
- ...

Verification commands run:
- `npm run lint` — pass/fail/not run
- `npm run type-check` — pass/fail/not run
- `npm run test` — pass/fail/not run
- `npm run build` — pass/fail/not run

Browser/mobile smoke check:
- ...

Pass/fail result:
- ...

Blockers/follow-up:
- ...

Recommended next prompt:
- ...
```

---

# Prompt 0 — Open Phase 2 And Finalize The Beta-Polish Scope

```text
Use GPT-5.5 high reasoning. Work carefully. Do not fabricate verification results.

You are working in:
C:\Projects\Astral Clock
or WSL path:
/mnt/c/Projects/Astral Clock

Goal:
Open Astral Clock Phase 2 cleanly with a beta-polish scope and preserve the simplicity boundary from Phase 1.

Read first:
- README.md
- docs/MVP_SPEC.md
- docs/PLAN.md
- docs/STATUS.md
- docs/PHASE_1_SCOPE.md
- docs/PHASE_1_PROGRESS.md
- docs/UI_UX_SPEC.md
- docs/prompts/phase-1-prompts.md
- docs/prompts/phase-2-prompts.md
- package.json

Context:
- Bidi chose Phase 2 direction: polish/beta-first.
- Phase 1 is ending with final verification/handoff.
- Save Reflection / journal history was deferred to Phase 2, but Phase 2 should not become a heavy journaling product unless Bidi later chooses that.
- The product remains local-only and backend-free.

Tasks:
1. Create `docs/PHASE_2_SCOPE.md` defining:
   - Phase 2 beta-polish goals;
   - allowed work;
   - non-goals;
   - acceptance criteria;
   - UX quality bar;
   - local-only privacy rules.
2. Create `docs/PHASE_2_PROGRESS.md` with this prompt's progress entry format.
3. Update `docs/STATUS.md` to show Phase 2 opened and current next action.
4. Update `README.md` with a short Phase 2 note and links to Phase 2 docs.
5. Do not implement feature changes in this prompt beyond docs/status/readme updates.
6. Run verification commands if dependencies are installed.
7. Append the Prompt 0 entry to `docs/PHASE_2_PROGRESS.md`.

Constraints:
- Do not add backend/auth/database/payments.
- Do not add AI chat, astrology engine, angels module, compatibility, or complex graphs.
- Do not change core product promise.
- Do not claim verification success unless commands actually ran.

Verification:
Run:
- `npm run lint`
- `npm run type-check`
- `npm run test`
- `npm run build`

If the prompt changes docs only, still run the commands if practical, because the project is moving from Phase 1 to Phase 2.

Mandatory documentation update before finishing:
- `docs/PHASE_2_SCOPE.md`
- `docs/PHASE_2_PROGRESS.md`
- `docs/STATUS.md`
- `README.md` if changed

Recommended next prompt:
- Prompt 1 — Onboarding And Profile Beta Refinement.
```

---

# Prompt 1 — Onboarding And Profile Beta Refinement

```text
Use GPT-5.5 high reasoning. Work carefully. Do not fabricate verification results.

You are working in:
C:\Projects\Astral Clock
or WSL path:
/mnt/c/Projects/Astral Clock

Goal:
Refine onboarding and profile flows so a beta tester understands what to enter, why it matters, how privacy works, and how to safely edit/reset local profile data.

Read first:
- README.md
- docs/MVP_SPEC.md
- docs/PLAN.md
- docs/STATUS.md
- docs/PHASE_2_SCOPE.md
- docs/PHASE_2_PROGRESS.md
- docs/UI_UX_SPEC.md
- docs/prompts/phase-2-prompts.md
- package.json
- relevant source files under `src/`

Tasks:
1. Audit the current onboarding and Profile implementation.
2. Improve onboarding copy so it is clear, calm, and not overly astrological.
3. Explain why birth date, birth time, and birthplace are requested while keeping the privacy promise local-only.
4. Improve validation messages for required fields.
5. Ensure the user can edit profile details safely after onboarding.
6. Improve reset profile confirmation copy and interaction clarity.
7. Preserve Auto / Light / Dark theme selection behavior.
8. Add or update tests for onboarding validation, profile edit persistence, theme changes, and reset behavior.
9. Update docs if the UX behavior changes.
10. Run verification and document exact results.

Constraints:
- Keep all profile data in local browser storage only.
- Do not add accounts, backend auth, or database.
- Do not require external APIs.
- Do not make the app feel intimidating or astrology-heavy.
- Do not remove birth time/birthplace unless Bidi explicitly changes the Phase 1 decision.

Browser/mobile smoke check:
- Start the dev server.
- Complete onboarding through visible UI interaction.
- Verify Profile shows saved data.
- Edit profile fields if implemented.
- Switch theme to Dark and Light.
- Test reset/keep profile behavior.
- Use a mobile viewport such as `390x844`.
- If native date/time inputs do not work with Playwright `fill`, use DOM-level typing or visible UI interaction and document the method honestly.

Verification:
Run:
- `npm run lint`
- `npm run type-check`
- `npm run test`
- `npm run build`

Mandatory documentation update before finishing:
- `docs/PHASE_2_PROGRESS.md`
- `docs/STATUS.md`
- any relevant UX docs if behavior changed

Recommended next prompt:
- Prompt 2 — Visual Polish And Accessibility Pass.
```

---

# Prompt 2 — Visual Polish And Accessibility Pass

```text
Use GPT-5.5 high reasoning. Work carefully. Do not fabricate verification results.

You are working in:
C:\Projects\Astral Clock
or WSL path:
/mnt/c/Projects/Astral Clock

Goal:
Polish Astral Clock's mobile visual experience and accessibility while preserving the mystical-minimal style.

Read first:
- README.md
- docs/MVP_SPEC.md
- docs/STATUS.md
- docs/PHASE_2_SCOPE.md
- docs/PHASE_2_PROGRESS.md
- docs/UI_UX_SPEC.md
- docs/prompts/phase-2-prompts.md
- relevant `src/` files

Tasks:
1. Audit Today, Decode, Numbers, Profile, onboarding, bottom nav, and theme surfaces.
2. Improve spacing, hierarchy, typography, and card rhythm on mobile.
3. Improve light and dark theme consistency using established tokens.
4. Make bottom nav labels/icons comfortable and readable.
5. Improve focus states, button tap targets, form labels, error states, and contrast.
6. Add or refine reduced-motion behavior if animations/transitions exist.
7. Ensure empty/invalid states feel gentle and useful.
8. Avoid overdecorating with too many glass effects or celestial elements.
9. Add or update tests only where behavior changed.
10. Update docs if visual/accessibility decisions are formalized.

Constraints:
- Do not add new product modules.
- Do not add backend dependencies.
- Do not add heavy UI libraries unless clearly justified.
- Do not sacrifice readability for mystical style.

Browser/mobile smoke check:
- Start the dev server.
- Check onboarding and all four tabs in mobile viewport `390x844`.
- Check light, dark, and auto theme where practical.
- Verify no obvious console warnings/errors.
- Verify bottom nav remains usable and content is not hidden behind it.
- Capture any remaining visual issues in progress docs.

Verification:
Run:
- `npm run lint`
- `npm run type-check`
- `npm run test`
- `npm run build`

Mandatory documentation update before finishing:
- `docs/PHASE_2_PROGRESS.md`
- `docs/STATUS.md`
- `docs/UI_UX_SPEC.md` if visual rules changed

Recommended next prompt:
- Prompt 3 — Beta Feedback Loop.
```

---

# Prompt 3 — Beta Feedback Loop

```text
Use GPT-5.5 high reasoning. Work carefully. Do not fabricate verification results.

You are working in:
C:\Projects\Astral Clock
or WSL path:
/mnt/c/Projects/Astral Clock

Goal:
Add a lightweight beta feedback loop so early testers can report whether the daily ritual is useful, confusing, or visually appealing, without adding backend infrastructure.

Read first:
- README.md
- docs/MVP_SPEC.md
- docs/STATUS.md
- docs/PHASE_2_SCOPE.md
- docs/PHASE_2_PROGRESS.md
- docs/UI_UX_SPEC.md
- docs/prompts/phase-2-prompts.md
- relevant `src/` files

Tasks:
1. Design the smallest useful beta feedback surface.
2. Prefer local-only or manual-copy feedback, such as:
   - a Profile or Today feedback card;
   - simple rating chips;
   - a text area for notes;
   - a `Copy feedback summary` button;
   - optional local history of feedback drafts.
3. Make it clear that no feedback is automatically uploaded in Phase 2.
4. Create or update `docs/BETA_FEEDBACK.md` describing:
   - how Bidi should recruit testers;
   - what testers should try;
   - what feedback to collect;
   - known limitations;
   - privacy/local-only behavior.
5. Add or update tests for feedback state, copy summary formatting, validation/empty state, and reset behavior if implemented.
6. Keep the UI calm and optional; do not interrupt the daily ritual.
7. Update status/progress docs.

Constraints:
- No backend.
- No external analytics.
- No automatic network submission.
- No personal data collection beyond what the tester voluntarily types locally.
- Do not overbuild a full survey system.

Browser/mobile smoke check:
- Start the dev server.
- Complete onboarding if needed.
- Open the feedback surface.
- Enter a simple rating/note.
- Copy or view the feedback summary.
- Confirm the UI states are clear on mobile.
- Confirm no console warnings/errors.

Verification:
Run:
- `npm run lint`
- `npm run type-check`
- `npm run test`
- `npm run build`

Mandatory documentation update before finishing:
- `docs/BETA_FEEDBACK.md`
- `docs/PHASE_2_PROGRESS.md`
- `docs/STATUS.md`

Recommended next prompt:
- Prompt 4 — Optional Local Reflection Save.
```

---

# Prompt 4 — Optional Local Reflection Save

```text
Use GPT-5.5 high reasoning. Work carefully. Do not fabricate verification results.

You are working in:
C:\Projects\Astral Clock
or WSL path:
/mnt/c/Projects/Astral Clock

Goal:
Add a small local-only reflection save feature only if it supports beta testing without making Astral Clock feel like a heavy journal app.

Read first:
- README.md
- docs/MVP_SPEC.md
- docs/STATUS.md
- docs/PHASE_2_SCOPE.md
- docs/PHASE_2_PROGRESS.md
- docs/UI_UX_SPEC.md
- docs/prompts/phase-2-prompts.md
- relevant `src/` files

Context:
- Save Reflection / journal history was deferred to Phase 2.
- Bidi chose polish/beta-first, not journal-first.
- This prompt should be optional and restrained.

Tasks:
1. Evaluate whether the current Today reflection prompt would benefit from a local save feature.
2. If implemented, keep it minimal:
   - one text area or simple note input on Today;
   - save to local storage only;
   - show the latest saved reflection or a short local history;
   - allow delete/clear local reflections;
   - avoid complex tags, search, analytics, sync, or accounts.
3. If not implemented, document why it should remain deferred and create a clear future prompt instead.
4. Add or update tests for local reflection storage, save, render, and clear behavior if implemented.
5. Update privacy copy if needed.
6. Update docs/status/progress.

Constraints:
- No backend.
- No sync.
- No accounts.
- No AI interpretation of journal text.
- No complex journal system.
- Keep Today page calm and uncluttered.

Browser/mobile smoke check:
- Start the dev server.
- Complete onboarding if needed.
- Open Today.
- Save a short reflection if implemented.
- Verify it persists after reload if implemented.
- Verify clear/delete behavior if implemented.
- Check mobile layout and console warnings/errors.

Verification:
Run:
- `npm run lint`
- `npm run type-check`
- `npm run test`
- `npm run build`

Mandatory documentation update before finishing:
- `docs/PHASE_2_PROGRESS.md`
- `docs/STATUS.md`
- relevant privacy/UX docs if behavior changed

Recommended next prompt:
- Prompt 5 — Phase 2 Beta Readiness Audit And Handoff.
```

---

# Prompt 5 — Phase 2 Beta Readiness Audit And Handoff

```text
Use GPT-5.5 high reasoning. Work carefully. Do not fabricate verification results.

You are working in:
C:\Projects\Astral Clock
or WSL path:
/mnt/c/Projects/Astral Clock

Goal:
Audit Astral Clock Phase 2 and produce a beta-readiness handoff for Bidi.

Read first:
- README.md
- docs/MVP_SPEC.md
- docs/PLAN.md
- docs/STATUS.md
- docs/PHASE_1_PROGRESS.md
- docs/PHASE_2_SCOPE.md
- docs/PHASE_2_PROGRESS.md
- docs/UI_UX_SPEC.md
- docs/BETA_FEEDBACK.md if present
- docs/prompts/phase-2-prompts.md
- package.json
- relevant `src/` files

Tasks:
1. Audit the completed Phase 2 work against `docs/PHASE_2_SCOPE.md`.
2. Verify all four tabs and onboarding are still coherent:
   - onboarding;
   - Today;
   - Decode;
   - Numbers;
   - Profile.
3. Verify local-only privacy copy and behavior.
4. Verify beta feedback flow if implemented.
5. Verify local reflection save if implemented, or document that it remains deferred.
6. Create `docs/PHASE_2_CLOSEOUT.md` with:
   - what changed;
   - what is beta-ready;
   - known issues;
   - exact verification output;
   - browser smoke-test notes;
   - recommended beta tester script;
   - GitHub/Vercel deployment status;
   - recommendation for Phase 3.
7. Prepare GitHub + Vercel deployment as the final Phase 2 beta release step:
   - target GitHub account: `https://github.com/charlesclz03`;
   - target Vercel account/team: `https://vercel.com/charles-cluzeauds-projects`;
   - if the repo is not already connected to GitHub, document the safest repo name and visibility recommendation, then ask Bidi to complete/confirm OAuth or GitHub authentication before pushing;
   - if Vercel is not already linked, document the Vercel project setup values: framework `Vite`, install command `npm install`, build command `npm run build`, output directory `dist`, root directory as the project root unless verified otherwise, and any environment variables needed;
   - do not invent OAuth, GitHub, or Vercel access; verify authenticated access with real CLI/API/dashboard output before claiming connection;
   - do not deploy if lint/type-check/test/build fail unless Bidi explicitly accepts the risk;
   - after deployment, verify the live Vercel URL loads, onboarding works, and Today/Decode/Numbers/Profile are usable on mobile;
   - document rollback instructions using Vercel's previous deployment rollback/redeploy flow.
8. Update `docs/STATUS.md` with the final Phase 2 state, including live URL if deployed or exact deployment blocker if not.
9. Append the Prompt 5 entry to `docs/PHASE_2_PROGRESS.md`.

Constraints:
- Do not claim beta-ready if verification fails.
- Do not invent browser smoke-test results.
- Do not expand into Spirit Clock scope.
- Do not add new features in closeout except minor docs fixes.

Verification:
Run:
- `npm run lint`
- `npm run type-check`
- `npm run test`
- `npm run build`

Browser/mobile smoke check:
- Start the dev server.
- Complete onboarding through visible UI.
- Visit Today, Decode, Numbers, and Profile.
- Check light/dark theme behavior.
- Check feedback/reflection features if implemented.
- Use mobile viewport `390x844`.
- Record exact results and any console warnings/errors.

Mandatory documentation update before finishing:
- `docs/PHASE_2_CLOSEOUT.md`
- `docs/PHASE_2_PROGRESS.md`
- `docs/STATUS.md`

Recommended next prompt:
- A future Phase 3 prompt guide only if Bidi wants deeper content, PWA packaging, or a broader Spirit Clock bridge after beta feedback.
```
