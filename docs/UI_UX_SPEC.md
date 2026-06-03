# Astral Clock UI/UX Spec — Phase 1

Last updated: 2026-06-03 02:45 +01:00
Decision source: Bidi direction in Discord, captured by Aura.

## Product Boundary

Astral Clock is the simplified MVP, not Spirit Clock.

Spirit Clock remains the broader all-in-one platform vision. Astral Clock Phase 1 should be small, clean, and beta-testable.

Core product promise:

> Birth date + current time → one calm daily dashboard and one useful reflection.

## Phase 1 Navigation Decision

Use a mobile-first bottom navigation bar with **4 tabs**:

1. **Today**
2. **Decode**
3. **Numbers**
4. **Profile**

The bottom nav should be persistent after onboarding and optimized for thumb navigation.

## Bottom Nav Icon Style

Use a **glassy modern line-icon style**:

- thin/medium stroke SVG icons, not emoji;
- rounded line caps and soft geometry;
- subtle active glow or filled glass pill for the selected tab;
- inactive icons should be quiet, readable, and not overly decorative;
- icons should work in both light and dark themes.

Suggested icon concepts:

- Today: clock / sun-moon / sparkle-clock
- Decode: scan / compass / binary-clock
- Numbers: hash / numerology grid / digits
- Profile: user-circle / settings-user

If using an icon package, prefer a clean modern set such as Lucide-style icons, but only import packages that are actually installed or added intentionally.

## Tab Definitions

### 1. Today

Primary home screen.

Purpose:

- show the current Astral Clock reading for the user;
- combine the current time, date, and user birth-date-derived numbers;
- provide one useful reflection/action for the day.

Recommended structure:

- current time hero
- day/night visual state
- personal day or daily number card
- short mystical-minimal reading
- one reflection prompt
- one suggested action

Tone:

- calm
- grounded
- personal
- not overly astrological

### 2. Decode

Manual time decoder.

Purpose:

- let the user enter a time like `11:11`, `12:21`, or `22:22`;
- detect mirror/reversed mirror patterns;
- return a short deterministic interpretation.

Recommended structure:

- simple HH:MM input
- quick preset chips for common times if useful
- interpretation card
- explanation of how the app reads time without overwhelming the user

### 3. Numbers

Dedicated explanation area for the user's calculated numbers.

Purpose:

- keep deeper numerology separated from the Today screen;
- help users understand life path, personal year, personal month/day, and related values;
- make the app approachable even for people who do not know astrology or numerology.

Recommended structure:

- life path card
- personal year card
- personal day card
- short plain-language explanations
- avoid dense charts in Phase 1

### 4. Profile

Settings and profile control.

Purpose:

- manage local profile information;
- allow theme preference changes;
- expose birth details used by the app;
- provide reset/edit controls with low-risk local edits (trim inputs, no changes are written until Save, cancel preserves existing data).

Recommended structure:

- name
- birth date
- birth time
- birthplace
- theme setting: Auto / Light / Dark
- reset profile
- reset confirmation states should require an explicit keep/remove choice before clearing data
- short privacy note: local-only in Phase 1
- explicit profile reset confirmation before clearing local data.

## Onboarding Decision

Use a **3-step onboarding flow** before showing the bottom nav.

### Step 1 — Identity

Collect:

- first name or display name;
- birth date.

Purpose:

- create immediate personalization;
- keep friction low.

### Step 2 — Birth Context

Collect as **required Phase 1 fields**:

- birth time;
- birthplace.

Important:

- birth time and birthplace are required for the intended Astral Clock direction;
- explain why these fields matter in simple language;
- do not make the UI feel intimidating or overly astrological;
- if a user does not know exact details, the product can later support fallback UX, but Phase 1 should treat these fields as required.
- show privacy and local-only behavior clearly in copy (no lookup, no uploads, no accounts).

Reasoning:

Bidi wants Astral Clock to connect to the broader Spirit Clock sciences: birth date, birth hour, and birthplace. Astral Clock stays simplified, but these birth-context fields are part of the account/profile foundation.

### Step 3 — Preferences

Collect/set:

- theme preference: Auto / Light / Dark.

Then enter the app on the Today tab.

## Theme Decision

Astral Clock should support:

- **Auto** theme by default;
- **Light** theme;
- **Dark** theme.

The user can switch this in Profile using a 3-option segmented control / slider:

```text
Auto | Light | Dark
```

### Auto Theme Behavior

- Use light mode during the day.
- Use dark mode at night.
- If implementation supports it, auto can consider local device time.
- Avoid needing external APIs for Phase 1.

## Visual Direction

Current direction:

> Mystical minimal, accessible to everyone, not only astrology users.

The app should feel spiritual and meaningful without pushing astrology too hard.

### Dark Mode

Foundation:

- deep navy / black-blue background;
- soft off-white text;
- restrained cyan/violet/gold accents;
- glassy cards, but not too many;
- subtle celestial texture only if it stays elegant.

Suggested dark tokens:

- Background: `#050814` / `#070B1A`
- Surface: `rgba(15, 23, 42, 0.72)`
- Elevated glass: `rgba(30, 41, 59, 0.58)`
- Primary text: `#F8FAFC`
- Secondary text: `#CBD5E1`
- Cyan accent: `#67E8F9`
- Violet accent: `#A78BFA`
- Gold accent: `#F6D365`

### Light Mode

Final Phase 1 palette chosen by Aura:

- **Background:** `#F7F2EA` — warm moonlit ivory
- **Secondary background:** `#EAF6F8` — pale sky-cyan wash
- **Surface/card:** `rgba(255, 255, 255, 0.72)` — soft glass white
- **Elevated glass:** `rgba(255, 255, 255, 0.86)`
- **Primary text:** `#172033` — deep blue-black
- **Secondary text:** `#5F6B7A` — muted slate
- **Primary accent:** `#2AA8C7` — calm astral cyan
- **Secondary accent:** `#7C6CE4` — soft cosmic violet
- **Gold accent:** `#D9A441` — restrained sun-gold
- **Border:** `rgba(23, 32, 51, 0.10)`

Light mode should feel like morning light / daylight clarity, not sterile SaaS white.

## Layout Principles

- Mobile-first.
- Bottom nav always reachable after onboarding.
- Use glassy cards sparingly for important content.
- Avoid too many equal cards on one screen.
- Keep the Today page emotionally clear: one main reading, not a dashboard dump.
- Keep explanations plain-language.
- Make advanced spiritual systems feel optional and approachable in tone, even when birth context fields are required.

## Accessibility / UX Requirements

- Clear active tab state.
- Visible focus states.
- Large tap targets for bottom nav and segmented theme control.
- Strong contrast in both light and dark modes.
- No tiny mystical text that harms readability.
- No emoji-only icons; use proper SVG icons.
- Avoid fake complex charts in Phase 1.

## Phase 2 Visual / Accessibility Decisions

- Mobile rhythm:
  - Keep card spacing consistent across screens using predictable grid gaps.
  - Maintain a soft glass effect only where it improves hierarchy; avoid layering multiple translucent effects on the same surface.
  - Preserve readable headings and avoid reducing text size below comfortable reading scale on small screens.
- Interaction:
  - Use keyboard-visible focus indicators with explicit color contrast on every interactive control (buttons, links, tab controls, segmented inputs).
  - Maintain minimum 44px touch target sizes for buttons, tabs, and controls.
  - Keep controls with meaningful helper/error text adjacent to fields.
- Decode / empty states:
  - When no input is present, provide a gentle explanatory state instead of an empty card.
  - Keep invalid-state language calm and actionable.
- Theme / contrast:
  - Use established light and dark tokens from the phase specification with improved contrast for muted text in action cards.
  - Keep icon, label, and active state states legible in both `light` and `dark` themes.

## Phase 1 Non-Goals

Do not build yet:

- full Spirit Clock platform;
- full astrology engine;
- compatibility;
- AI chat coach;
- payments;
- backend accounts;
- dense graphs;
- social/community features;
- save reflection / journal history.

## Phase 2 Candidate Features

- Save reflection.
- Reflection history / journal.
- More advanced interpretations using birth time and birthplace.
- Optional richer Spirit Clock sciences if validated.

## Resolved Design Decisions

1. Final light-mode palette: warm moonlit ivory + pale sky-cyan + deep blue-black text + astral cyan/violet/gold accents.
2. Birth time and birthplace: required in Phase 1 onboarding.
3. Bottom nav icons: glassy modern SVG line-icon style.
4. Save reflection: deferred to Phase 2.

## Current Recommendation

For Codex Phase 1, implement the app shell around:

- 3-step onboarding;
- required birth date, birth time, and birthplace;
- 4-tab bottom navigation;
- Auto / Light / Dark theme setting;
- Today / Decode / Numbers / Profile pages;
- dark navy night theme and warm ivory/cyan day theme;
- local-only profile storage;
- deterministic placeholder engines ready to be expanded.
