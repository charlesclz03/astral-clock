# Astral Clock MVP Spec

Repaired: 2026-06-02 21:42 WEST

## One-Sentence Product

Astral Clock is a mobile-first daily numerology and time-reflection app for beta testers.

## User Loop

1. User opens app.
2. User enters birth date.
3. App calculates core numerology values.
4. App reads current date/time.
5. App shows a daily dashboard with one reflection and one action.
6. User can enter any time manually to decode its symbolic meaning.

## Required MVP Screens

### 1. Onboarding

- birth date input
- optional first name
- validation and simple explanation

### 2. Daily Dashboard

- greeting
- life path / personal day summary
- current time reading
- daily theme
- one reflection prompt
- one suggested action

### 3. Time Decoder

- manual HH:MM input
- mirror-hour detection where relevant
- deterministic interpretation

## Required Engines

### Numerology Engine

- reduce date values deterministically
- calculate life path number
- calculate personal year/day style values
- expose pure functions that can be tested

### Time Oracle Engine

- parse current/manual time
- detect mirror/reversed mirror patterns
- reduce time digits where useful
- return short deterministic meanings

## Data Storage

Phase 1 uses browser local storage only. No backend account system is required.

## UX Tone

Calm, simple, mystical but not overwhelming. The product should feel like a beta-ready daily ritual, not a full spiritual operating system.
