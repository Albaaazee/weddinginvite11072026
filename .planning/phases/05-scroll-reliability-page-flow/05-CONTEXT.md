# Phase 5: Scroll Reliability & Page Flow - Context

**Gathered:** 2026-03-19
**Status:** Ready for planning

<domain>
## Phase Boundary

This phase fixes the current scroll bug in the shipped invite without redesigning the approved hero. It focuses on the moment where the animated first screen hands off into the normal page, plus the reported hesitation near the bottom of the landing. The goal is to restore one natural document scroll on iPhone and desktop before any premium visual refresh begins.

</domain>

<decisions>
## Implementation Decisions

### Scroll Priority
- Manual guest scrolling must remain the primary authority once the page is in document flow
- Scripted scrolling is allowed only for explicit invitation-opening actions such as the active planet or CTA

### Bug Scope
- The bug currently appears between sections and near the end of the page
- The bug has been observed on iPhone and desktop, so the phase must not assume a mobile-only cause

### Preservation Rules
- Do not redesign the approved hero composition, planet story, or timing as part of this phase
- Do not introduce sticky navigation, section snapping, or other new scroll choreography
- Keep `?planet=left|right` behavior intact

### Phase Ordering
- Scroll reliability is intentionally first in milestone v1.1 because later premium visual work should sit on top of a stable page

### Claude's Discretion
- Exact replacement for the current `scrollIntoView()` handoff logic
- Exact CSS adjustments to hero wrappers and interactive surfaces needed to stop gesture conflicts
- Whether any viewport-height rule needs simplification after code inspection and live QA
- Whether the safest final handoff uses smooth scroll everywhere or falls back selectively on certain devices

</decisions>

<canonical_refs>
## Canonical References

**Downstream agents MUST read these before planning or implementing.**

### Phase scope and requirements
- `.planning/ROADMAP.md` - Defines Phase 5 goal, success criteria, and plan slots for Scroll Reliability & Page Flow
- `.planning/PROJECT.md` - Defines milestone v1.1 priorities, static-stack constraints, and preserve-the-hero rules
- `.planning/REQUIREMENTS.md` - Defines `FLOW-04` and `FLOW-05`, the requirements this phase must satisfy
- `.planning/STATE.md` - Captures accumulated decisions and milestone-level blockers

### Existing implementation surface
- `src/main.js` - Contains `initInviteOpen()` and the current hero-to-page handoff timing
- `styles.css` - Contains hero container rules, interactive planet styles, and possible scroll-affecting CSS such as `overflow` and `touch-action`
- `index.html` - Contains `data-hero-stage`, `data-planet-cta`, and `data-open-target` markup used by the handoff flow

</canonical_refs>

<code_context>
## Existing Code Insights

### Reusable Assets
- `src/main.js` already centralizes invite-opening behavior in `initInviteOpen()`, so the phase should strengthen that contract instead of creating a parallel scroll entrypoint
- `index.html` already provides one canonical destination through `[data-open-target]`
- `styles.css` already scopes the hero as its own section and marks the active planet with `.planet--scroll-active`

### Established Patterns
- The project is a static HTML/CSS/JS landing page with no build step and no framework runtime
- Hero state is already coordinated through explicit stage names in `src/main.js`
- The active-planet / CTA path already exists and should remain the only explicit hero handoff affordance

### Integration Points
- `initInviteOpen()` links hero interactions to `[data-open-target]`
- `.hero-stage`, `.slide`, `.page`, and `.planet--scroll-active` are the most likely CSS surfaces to influence gesture behavior
- Smoke QA must cover both `?planet=left` and `?planet=right`

</code_context>

<specifics>
## Specific Ideas

- The user explicitly reported that the page can stop pulling upward, feel magnetized, and only resume after a pause
- The user wants this fixed before any further premium redesign
- The user wants the overall site path to remain `hero -> main content -> questionnaire -> final page`
- This phase should remove the bug while preserving the currently approved hero scene

</specifics>

<deferred>
## Deferred Ideas

- Van Gogh-inspired background treatment and premium border system belong to Phase 6
- Google Sheets integration and questionnaire expansion belong to Phase 7
- Final star page and music belong to Phase 8

</deferred>

---

*Phase: 05-scroll-reliability-page-flow*
*Context gathered: 2026-03-19*
