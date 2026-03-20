# Phase 8: Final Star Scene & Audio - Context

**Gathered:** 2026-03-20
**Status:** Ready for planning
**Source:** Roadmap Phase 8, completed Phase 7 summaries, milestone research, and current shipped invite code

<domain>
## Phase Boundary

Phase 8 turns the now-persistent RSVP completion into an emotional final scene instead of ending at inline status text.

This phase must:

- open a dedicated final page/state after successful RSVP submit
- render the current guest and optional companion as the brightest named stars
- add ambient stars that scale with questionnaire count without attempting a real-time shared name wall
- expose actionable contact links for phone, Telegram, and Instagram
- add background music with browser-safe autoplay fallback and clear control states

This phase must **not** redesign the existing hero, RSVP questions, or Google Sheets write contract unless a tiny compatibility adjustment is required for finale data.

</domain>

<decisions>
## Implementation Decisions

### Locked Decisions
- Keep the project as a static HTML/CSS/JS landing.
- Use the normalized RSVP payload from Phase 7 as the primary source of truth for the finale.
- Keep Google Apps Script + Google Sheets as the operational backend layer.
- Render the current guest locally from the just-submitted payload first; do not block the finale on a backend round-trip.
- Treat aggregate star count as an enhancement, not a hard dependency for showing the final scene.
- Background music must be progressive enhancement because autoplay can be blocked.
- The final page should stay inside the established premium visual language rather than looking like a disconnected mini-site.

### Claude's Discretion
- Whether the final page is a hidden full-screen section, overlay, or document state transition.
- Exact final-scene DOM structure and module split between `main.js` and new feature files.
- Exact star-field rendering strategy, provided it remains lightweight on mobile.
- Exact fallback behavior when aggregate count or music playback is unavailable.
- Exact contact-card layout and microcopy, provided it remains actionable and attendance-aware.

</decisions>

<canonical_refs>
## Canonical References

**Downstream agents MUST read these before planning or implementing.**

### Product / roadmap
- `.planning/ROADMAP.md` — Phase 8 goal, requirements, and two-plan split
- `.planning/REQUIREMENTS.md` — canonical `FINAL-*` and `AUDIO-*` requirement IDs
- `.planning/STATE.md` — accepted milestone decisions and current execution position

### Upstream implementation
- `.planning/phases/07-rsvp-data-backbone/07-01-SUMMARY.md` — normalized RSVP payload and branch-safe submit flow
- `.planning/phases/07-rsvp-data-backbone/07-02-SUMMARY.md` — live Apps Script / Google Sheets persistence contract
- `.planning/phases/07-rsvp-data-backbone/07-SHEETS-SETUP.md` — Apps Script setup artifact that may need a small Phase 8 count-read extension

### Shared research
- `.planning/research/SUMMARY.md` — milestone-level recommendation to render finale from local payload first
- `.planning/research/ARCHITECTURE.md` — recommended `finale.js` and `audio.js` module boundaries
- `.planning/research/PITFALLS.md` — finale/backend and autoplay pitfalls to avoid
- `.planning/research/STACK.md` — browser-native audio guidance for this static project

### Current implementation
- `index.html` — current continuation flow and RSVP markup
- `src/main.js` — current submit orchestration and hero/page bootstrapping
- `styles.css` — current premium continuation and RSVP styling language

</canonical_refs>

<specifics>
## Specific Ideas

- The current form already dispatches `rsvp:submit` with a normalized payload and persists through Apps Script.
- The current success state still ends at inline copy inside the RSVP block; there is no dedicated final screen yet.
- Existing hero/constellation code already includes star visuals and a named-guest reveal language that Phase 8 can echo without cloning the hero literally.
- The current public Apps Script `doGet()` only reports service health; if aggregate submission count is needed, Phase 8 should add a tiny count-read contract or a documented fallback.
- Contact links and the final music asset are still missing concrete user-provided values.

</specifics>

<deferred>
## Deferred Ideas

- Real shared wall with all guest names fetched live from backend data
- CMS-like editing for final-page content or music configuration
- Higher-resolution background replacement
- Playlist support, advanced audio UI, or analytics

</deferred>

---

*Phase: 08-final-star-scene-audio*
*Context gathered: 2026-03-20*
