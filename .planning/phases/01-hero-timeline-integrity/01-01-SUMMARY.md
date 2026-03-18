---
phase: 01-hero-timeline-integrity
plan: 01
subsystem: ui
tags: [javascript, static-site, hero-timeline, orbit]
requires: []
provides:
  - "Named hero narrative checkpoints in `src/main.js` for orbit, memory, focus, guest reveal, and settled stages"
  - "A shared `memoryEnd` timing contract that drives post-memory focus and guest reveal sequencing"
  - "Preserved `?planet=left|right` guest-planet selection in both animated and reduced-motion collapse paths"
affects: [02-guest-focus-scroll-handoff, 01-03-regression]
tech-stack:
  added: []
  patterns: [named-checkpoints, single-heroTimeline-array, post-memory-focus-collapse]
key-files:
  created: []
  modified: [src/main.js]
key-decisions:
  - "Compute `memoryEnd` from `ORBIT_CONFIG` timing primitives and derive later hero stages from it."
  - "Keep `getGuestPlanetFromUrl()` as the only branch selector for both animated and reduced-motion collapse paths."
patterns-established:
  - "Express hero orchestration through named checkpoints collected near the top of `boot()`."
  - "Schedule collapse only from the post-memory focus stage, never from orbit or memory."
requirements-completed: [HERO-01, HERO-02, GUEST-02]
duration: 7min
completed: 2026-03-18
---

# Phase 1 Plan 01: Hero Timeline Integrity Summary

**Checkpoint-driven hero sequencing in `src/main.js` now derives focus and guest reveal from the real memory end while preserving guest-side planet selection**

## Performance

- **Duration:** 7 min
- **Started:** 2026-03-18T10:00:00Z
- **Completed:** 2026-03-18T10:06:43Z
- **Tasks:** 3
- **Files modified:** 1

## Accomplishments
- Replaced ad-hoc hero delay math in `boot()` with explicit checkpoint names for orbit, memory, focus, guest reveal, and settled sequencing.
- Derived `focusStart` and later stages from a single computed `memoryEnd` built from `ORBIT_CONFIG`.
- Verified that animated and reduced-motion flows both keep `getGuestPlanetFromUrl()` as the single guest-planet selector.

## Task Commits

Each task was committed atomically:

1. **Task 1: Replace ad-hoc hero delays with named narrative checkpoints** - `ea90b2b` (feat)
2. **Task 2: Lock collapse scheduling to post-memory timing and preserve guest-side selection** - `4d87402` (fix)
3. **Task 3: Run syntax checks for the orchestration layer** - `7eeddf6` (chore)

## Files Created/Modified
- `src/main.js` - Centralized hero checkpoint timing and kept post-memory collapse sequencing explicit.

## Decisions Made
- Computed `memoryEnd` once from `ORBIT_CONFIG` and derived `focusStart`, guest reveal, and settled timing from that checkpoint to avoid drift.
- Left `introRevealDelay` independent from the collapse contract so intro text timing stays readable without controlling post-memory sequencing.
- Preserved `getGuestPlanetFromUrl()` as the single branch selector for both animated and reduced-motion collapse paths.

## Deviations from Plan

None - plan executed exactly as written.

## Issues Encountered

- `src/main.js` was untracked in git even though it existed in the workspace, so Task 1 committed it explicitly without staging unrelated untracked site assets.
- `gsd-tools state advance-plan` could not parse the existing human-readable plan-position line in `STATE.md`, so the frontmatter updates were kept and the visible progress section was corrected manually.

## User Setup Required

None - no external service configuration required.

## Next Phase Readiness

- The hero timeline now has an explicit timing contract that later plans can tune without reintroducing early collapse drift.
- Visual QA for left/right guest branches still belongs in the later regression plan.

## Self-Check: PASSED

- FOUND: `.planning/phases/01-hero-timeline-integrity/01-01-SUMMARY.md`
- FOUND: `ea90b2b`
- FOUND: `4d87402`
- FOUND: `7eeddf6`
