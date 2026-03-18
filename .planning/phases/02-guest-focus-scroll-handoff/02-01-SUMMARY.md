---
phase: 02-guest-focus-scroll-handoff
plan: 01
subsystem: ui
tags: [hero, animation, svg, timing, css]
requires:
  - phase: 01-hero-timeline-integrity
    provides: post-memory orbit timing and single-planet collapse checkpoints
provides:
  - wide deterministic constellation rendering for the post-memory hero
  - two-beat narration timing tied to the constellation completion
  - mobile-safe text and star-map hierarchy for the guest-focus scene
affects: [02-02, 02-03, phase-03-mobile-detail-stability]
tech-stack:
  added: []
  patterns:
    - exported animation-duration helpers for cross-module narrative timing
    - deterministic SVG layer generation for hero scene sequencing
key-files:
  created:
    - index.html
    - src/core/constellation.js
  modified:
    - src/main.js
    - styles.css
key-decisions:
  - "Use an eight-star deterministic path with equal visual weight so the map reads as a premium constellation instead of a centered cluster."
  - "Derive second-line copy timing from the constellation build duration rather than a viewport-specific hardcoded delay."
patterns-established:
  - "Hero narration sequencing: trigger the second textual beat from explicit animation-duration data, not visual guesswork."
  - "Constellation rendering: define star positions, reveal order, and connections as deterministic data in src/core/constellation.js."
requirements-completed: [HERO-04, GUEST-01, GUEST-03]
duration: 2min
completed: 2026-03-18
---

# Phase 02 Plan 01: Guest Focus Hero Summary

**Wide deterministic SVG constellation choreography with two-step narration timing for the post-memory hero scene**

## Performance

- **Duration:** 2 min
- **Started:** 2026-03-18T17:08:17Z
- **Completed:** 2026-03-18T17:10:09Z
- **Tasks:** 3
- **Files modified:** 4

## Accomplishments

- Rebuilt the post-memory star map as a wide deterministic eight-star constellation with explicit reveal order and line sequencing.
- Raised constellation visibility on desktop and mobile with brighter silver-white stars, thinner premium linework, and wider scene coverage.
- Split the narration into two readable beats and tied the second phrase reveal to the actual constellation build completion.

## Task Commits

Each task was committed atomically:

1. **Task 1: Rebuild the star-map layer as a wide, readable, premium constellation** - `2da3068` (`feat`)
2. **Task 2: Recompose the two-line post-memory copy around the dominant planet** - `37f296c` (`feat`)
3. **Task 3: Run syntax checks for the narration layer** - `fe1865b` (`chore`)

## Files Created/Modified

- `index.html` - promoted the hero markup into version control and exposed explicit constellation star/line layer containers
- `src/core/constellation.js` - defines deterministic star positions, line paths, reveal order, and exported build-duration timing
- `src/main.js` - sequences the first line, constellation start, and second line reveal using shared timing data
- `styles.css` - repositions the post-memory text block and strengthens constellation readability across viewports

## Decisions Made

- Used a broken full-width eight-star trajectory with equal visual weight so no single star dominates the scene.
- Exported constellation build duration from `src/core/constellation.js` so narration timing stays synchronized with the actual reveal logic.

## Deviations from Plan

None - plan executed exactly as written.

## Issues Encountered

- An interleaved local commit, `b99d050` (`fix(02-02): sharpen dropped invite planet`), landed between Task 1 and Task 2 and touched `styles.css`. I re-verified the plan inputs against current `HEAD` before finishing Task 2 and Task 3.

## User Setup Required

None - no external service configuration required.

## Next Phase Readiness

- The hero scene now exposes deterministic constellation timing that Phase 02-02 can reuse while wiring the active-planet handoff.
- Mobile legibility for the post-memory scene is materially improved, but real-device visual QA is still needed during later phase verification.

---
*Phase: 02-guest-focus-scroll-handoff*
*Completed: 2026-03-18*

## Self-Check: PASSED
