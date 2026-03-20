---
phase: 05-scroll-reliability-page-flow
plan: 01
subsystem: flow
tags: [javascript, css, scroll, hero, static-site, mobile]
requires:
  - phase: 04-rsvp-interaction-polish
    provides: "Approved hero experience and delivered invite baseline from milestone v1.0"
provides:
  - "Explicit guarded hero handoff based on `window.scrollTo()` instead of `scrollIntoView()`"
  - "Reduced gesture interference on the active hero planet by removing special touch-action behavior"
  - "Fresh asset query versions so phone QA sees the latest scroll-flow code"
affects: [05-02-device-qa]
tech-stack:
  added: []
  patterns: [explicit-document-scroll, guarded-hero-handoff, cache-bust-for-device-qa]
key-files:
  created: [.planning/phases/05-scroll-reliability-page-flow/05-01-SUMMARY.md]
  modified: [src/main.js, styles.css, index.html]
key-decisions:
  - "Use explicit `window.scrollTo({ top })` from `initInviteOpen()` rather than the previous implicit `scrollIntoView()` handoff."
  - "Remove `touch-action: manipulation` from `.planet--scroll-active` so the active planet stays clickable without advertising a special gesture contract."
patterns-established:
  - "Hero-to-page movement should go through one guarded document-scroll path rather than a container-alignment API."
  - "When phone QA is expected immediately after flow work, bump static asset query versions to avoid stale device caches."
requirements-completed: [FLOW-04, FLOW-05]
duration: 12min
completed: 2026-03-19
---

# Phase 5 Plan 01: Scroll Reliability & Page Flow Summary

**Hero handoff now uses an explicit guarded document scroll, the active planet no longer keeps a special touch-action contract, and the invite is prepared for real-device scroll QA**

## Performance

- **Duration:** 12 min
- **Started:** 2026-03-19T16:40:00Z
- **Completed:** 2026-03-19T16:52:42Z
- **Tasks:** 3
- **Files modified:** 3

## Accomplishments
- Replaced the previous `scrollIntoView()` invite-opening path in `initInviteOpen()` with an explicit `window.scrollTo({ top })` contract derived from `getBoundingClientRect() + window.scrollY`.
- Added a lightweight guard inside the same handoff function so repeated taps cannot rapidly queue duplicate open actions.
- Removed `touch-action: manipulation` from `.planet--scroll-active` and bumped static asset query versions to reduce false negatives during phone QA.

## Task Commits

No new task commits were created in this run because the workspace already contained active uncommitted phase work in the same files.

## Files Created/Modified
- `.planning/phases/05-scroll-reliability-page-flow/05-01-SUMMARY.md` - Captures the completed scroll-handoff repair for Plan 05-01.
- `src/main.js` - Reworked `initInviteOpen()` to use a guarded explicit document scroll path.
- `styles.css` - Removed the special touch-action behavior from `.planet--scroll-active`.
- `index.html` - Bumped asset query versions for fresh device QA.

## Decisions Made
- Kept the fix inside the existing hero handoff contract rather than creating a second scroll manager or redesigning the hero flow.
- Treated cache freshness as part of QA readiness because this project has already shown real-device caching issues during review.

## Deviations from Plan

- `index.html` was updated even though no target-hook change was required, solely to refresh static asset versions for reliable phone verification.

## Issues Encountered

- The transient local smoke server self-terminated before the cleanup `kill` call, but both `left` and `right` branch `curl -I` checks still returned `200 OK`, so no execution blocker remained.

## User Setup Required

- Real-device QA is now required for Plan 05-02 on iPhone and desktop.

## Next Phase Readiness

- The invite is ready for the blocking Phase 5 scroll checkpoint on both guest branches.
- Remaining work is limited to live QA and only the smallest follow-up fixes if the page still feels sticky in a specific spot.

## Self-Check: PASSED

- PASSED: `node --check src/main.js`
- PASSED: `node --check src/core/orbit.js`
- PASSED: `node --check src/core/constellation.js`
- PASSED: `rg -n "window.scrollTo|getBoundingClientRect|initInviteOpen|planet--scroll-active|touch-action" src/main.js styles.css`
- PASSED: `curl -I "http://127.0.0.1:8123/index.html?planet=left&v=20260319c"`
- PASSED: `curl -I "http://127.0.0.1:8123/index.html?planet=right&v=20260319c"`
