---
phase: 05-scroll-reliability-page-flow
plan: 02
subsystem: flow
tags: [javascript, css, scroll, background, layout, qa, mobile, desktop]
requires:
  - phase: 05-scroll-reliability-page-flow
    provides: "Guarded handoff baseline from Plan 05-01"
provides:
  - "Phone-approved and desktop-approved continuous scroll across both guest branches"
  - "Simplified background stack and disabled overflow anchoring to remove hidden scroll authority"
  - "Hero safely removed from the active scroll surface after invite open"
  - "Post-fix CTA label alignment polish without reopening the scroll bug"
affects: [06-01-premium-body-refresh]
tech-stack:
  added: []
  patterns: [scroll-surface-simplification, background-layer-collapse, overflow-anchor-disable, approval-driven-polish]
key-files:
  created: [.planning/phases/05-scroll-reliability-page-flow/05-02-SUMMARY.md]
  modified: [src/main.js, styles.css, index.html]
key-decisions:
  - "Treat the page-wide background stack and overflow anchoring as part of the scroll bug, not as purely visual decoration."
  - "Prefer one normal document scroll surface after opening the invite, even if that means removing hero from the live flow post-open."
  - "Keep the approved hero art and timing before open, then optimize only the post-open flow contract."
patterns-established:
  - "When scroll feels magnetized, collapse decorative layers and simplify page-wide background authority before adding more handoff logic."
  - "Fix the bug first, then reintroduce premium visual work on top of the stabilized page."
requirements-completed: [FLOW-04, FLOW-05]
duration: 61min
completed: 2026-03-19
---

# Phase 5 Plan 02: Scroll Reliability & Page Flow Summary

**The invite now scrolls naturally on iPhone and desktop, with the hidden background/anchoring conflict removed and the hero no longer holding the page after open**

## Performance

- **Duration:** 61 min
- **Started:** 2026-03-19T16:52:42Z
- **Completed:** 2026-03-19T17:53:21Z
- **Tasks:** 3
- **Files modified:** 3

## Accomplishments

- Ran repeated real-device and desktop QA loops until the sticky behavior was isolated beyond the original handoff code.
- Simplified the page background stack by collapsing page-wide pseudo-background layers into a single primary background treatment and disabling `overflow-anchor` on the main scroll surfaces.
- Changed the post-open flow so the hero no longer remains a live scroll surface after the invitation is opened.
- Preserved the approved hero presentation before open, then applied a small CTA-label realignment polish once the scroll bug was confirmed fixed.

## Task Commits

No new task commits were created in this run because the workspace already contained active uncommitted phase work in the same files.

## Files Created/Modified

- `.planning/phases/05-scroll-reliability-page-flow/05-02-SUMMARY.md` - Captures the verified closure of Phase 5.
- `src/main.js` - Simplified the invite-opening flow, removed post-open focus anchoring, and hardened the hero viewport contract.
- `styles.css` - Collapsed background authority, disabled overflow anchoring on main scroll surfaces, and removed the hero from active flow after open.
- `index.html` - Bumped asset query versions through the final QA cycle and preserved the canonical open target wiring.

## Decisions Made

- The root cause was treated as a page-flow problem rather than only a button or timing problem.
- The premium background refresh for later phases will build on a simplified, stable background stack rather than the older layered page pseudo-elements.
- Minor visual polish after approval was allowed only when it did not risk reopening the scroll fix.

## Deviations from Plan

- The debugging loop went beyond the original `scrollIntoView()` suspicion and included hero removal, background simplification, and overflow-anchor cleanup because live QA kept reproducing the bug.
- A small CTA-label alignment correction was applied immediately after approval to keep the hero visually intact for the next phase.

## Issues Encountered

- The first several handoff-only fixes did not change the perceived bug, which required widening the scope to hidden background layers and scroll anchoring behavior.
- Device caching repeatedly hid fresh CSS/JS changes during QA, so asset query versions were bumped multiple times.

## User Setup Required

- None. Phase 5 is closed from a scroll-reliability standpoint.

## Next Phase Readiness

- The project is ready for Phase 6 planning and execution.
- The premium visual refresh can now proceed on a stable scroll surface.
- Remaining visual dependency: the final dress code artwork choice is still pending and should be handled inside Phase 6 review.

## Self-Check: PASSED

- PASSED: `node --check src/main.js`
- PASSED: `node --check src/core/orbit.js`
- PASSED: `node --check src/core/constellation.js`
- PASSED: `curl -I "http://127.0.0.1:8000/index.html?planet=left&v=20260319k"`
- PASSED: `curl -I "http://127.0.0.1:8000/index.html?planet=right&v=20260319k"`
- PASSED: Human approval received after the simplified background/anchor fix

