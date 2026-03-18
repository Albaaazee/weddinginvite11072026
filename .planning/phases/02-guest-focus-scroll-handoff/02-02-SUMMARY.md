---
phase: 02-guest-focus-scroll-handoff
plan: 02
subsystem: ui
tags: [css, vanilla-js, hero, cta, scroll-handoff]
requires:
  - phase: 02-guest-focus-scroll-handoff
    provides: post-memory narration timing and constellation sequencing from 02-01
provides:
  - Sharper dropped CTA planet with explicit final drop state
  - Delayed `Открыть приглашение` label reveal after the second narration line
  - Shared scroll handoff for both the CTA label and the active planet
affects: [03-mobile-detail-stability, hero-timing, guest-flow]
tech-stack:
  added: []
  patterns: [stage-driven CTA reveal timing, shared invite trigger binding]
key-files:
  created: []
  modified: [src/core/orbit.js, src/main.js, styles.css]
key-decisions:
  - "Use `settledStart` as the post-second-line CTA reveal beat so the hero can breathe before the handoff."
  - "Keep the dropped center planet as the canonical CTA and bind the text label through the same `openInvite()` scroll path."
patterns-established:
  - "CTA reveal comes after narration resolution, not during constellation build."
  - "All invite affordances route through one `scrollIntoView` handoff helper."
requirements-completed: [FLOW-01, FLOW-02, FLOW-03, GUEST-03]
duration: 3 min
completed: 2026-03-18
---

# Phase 02 Plan 02: CTA Handoff Summary

**A sharper dropped CTA planet, delayed invite label reveal, and shared scroll handoff into the landing content**

## Performance

- **Duration:** 3 min
- **Started:** 2026-03-18T17:09:16Z
- **Completed:** 2026-03-18T17:12:04Z
- **Tasks:** 3
- **Files modified:** 3

## Accomplishments
- Tuned the dropped center planet so the CTA lands crisp and readable instead of oversized blur.
- Delayed `Открыть приглашение` until after the second narration line and moved it into a safer lower band for phone readability.
- Kept the landing continuous by routing both the CTA label and active planet through the same scroll handoff.

## Task Commits

Each task was committed atomically:

1. **Task 1: Make the dropped central planet read as a true CTA** - `b99d050` (fix)
2. **Task 2: Reveal the `Открыть приглашение` label after the second phrase without overlap** - `937a66b` (fix)
3. **Task 3: Preserve continuous landing-page scroll behavior through the CTA affordance** - `232cd4a` (refactor)

## Files Created/Modified
- `src/core/orbit.js` - Explicit CTA drop state, landing scale, opacity, blur, and bounce tuning for the center planet.
- `src/main.js` - Retimed CTA reveal after the second line and unified CTA/planet scroll trigger wiring.
- `styles.css` - Refined CTA planet glow/focus states and moved the visible label into a lower readable zone.

## Decisions Made
- Delayed the `settled` beat until after the second narration line plus a short pause so the CTA reads as the final scene beat.
- Kept the CTA as the dropped center planet rather than introducing a detached button, and used one `openInvite()` binding path for both triggers.

## Deviations from Plan

None - plan executed exactly as written.

## Issues Encountered

None

## User Setup Required

None - no external service configuration required.

## Next Phase Readiness

- Ready for `02-03` mobile friction and noise reduction work.
- Remaining risk is visual QA on a real phone because this plan changes timing and lower-screen composition.

## Self-Check: PASSED

- Verified `.planning/phases/02-guest-focus-scroll-handoff/02-02-SUMMARY.md` exists on disk.
- Verified task commits `b99d050`, `937a66b`, and `232cd4a` exist in `git log`.

---
*Phase: 02-guest-focus-scroll-handoff*
*Completed: 2026-03-18*
