# Phase 7: RSVP Data Backbone - Context

**Gathered:** 2026-03-20
**Status:** Ready for planning
**Source:** Milestone v1.1 decisions, approved Phase 6 state, and `.continue-here.md`

<domain>
## Phase Boundary

Phase 7 upgrades the shipped RSVP from a local-only success message into a stable data pipeline for the rest of the milestone. This phase must:

- collect the guest's own name before submission
- collect and validate the companion name only when needed
- handle the `не смогу прийти` branch with softer decline-aware completion copy
- normalize the payload into a contract that can grow later
- persist submissions into Google Sheets through the simplest maintainable public integration

This phase does **not** build the final star page or music controls yet. It only makes the RSVP data layer reliable enough for those later phases.

</domain>

<decisions>
## Implementation Decisions

### Locked Decisions
- Keep the project as a static HTML/CSS/JS landing.
- Use Google Apps Script + Google Sheets as the persistence path.
- The guest enters their own name in the RSVP form.
- The companion name is collected only when the guest says they are coming with someone.
- A decline answer should not feel like an error state; it needs softer alternate completion copy.
- The final page will later personalize from the current RSVP payload first, so Phase 7 must preserve that future input cleanly.

### Claude's Discretion
- Whether to keep the RSVP logic inside `main.js` or extract a dedicated feature module.
- Exact payload shape and field naming for the frontend-to-Apps-Script contract.
- Where to keep the public Apps Script web app URL in the static site.
- Exact row order and metadata columns written into Google Sheets.
- Exact setup artifact format: guide, template script, or both.

</decisions>

<canonical_refs>
## Canonical References

**Downstream agents MUST read these before planning or implementing.**

### Product / roadmap
- `.planning/ROADMAP.md` — phase goal, requirements, and plan split
- `.planning/REQUIREMENTS.md` — canonical requirement IDs for RSVP/Data
- `.planning/STATE.md` — current milestone position and accepted decisions
- `.planning/phases/07-rsvp-data-backbone/.continue-here.md` — pause handoff and immediate next action

### Current implementation
- `index.html` — live RSVP markup, current fields, and route/dress-code structure around the form
- `src/main.js` — current `initRsvpForm()` logic and inline payload contract
- `styles.css` — current RSVP visual treatment and validation-state styling

### Upstream context
- `.planning/research/SUMMARY.md` — milestone-level recommendation to use Apps Script + Google Sheets
- `.planning/research/ARCHITECTURE.md` — recommended separation between form logic and integration boundary
- `.planning/research/PITFALLS.md` — Phase 7 risks around schema drift and public integration

</canonical_refs>

<specifics>
## Specific Ideas

- Current payload already includes `attendance`, `hasCompanion`, `companionName`, `drinks`, `earlyArrival`, `note`, and `submittedAt`.
- Current form does **not** collect the guest's own name yet.
- Current success state says submission is only "saved locally" and that sending will be connected later.
- Phase 7 should upgrade this into a real normalized submit flow without waiting for the Phase 8 finale work.
- Future extensibility matters: adding questionnaire fields later should not require rewriting the entire submit pipeline.

</specifics>

<deferred>
## Deferred Ideas

- Final star scene rendering
- Shared star count rendering
- Telegram / Instagram / phone contact page
- Music autoplay / mute controls
- Higher-resolution background replacement

</deferred>

---

*Phase: 07-rsvp-data-backbone*
*Context gathered: 2026-03-20*
