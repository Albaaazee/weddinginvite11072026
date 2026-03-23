# Phase 8: Final Star Scene & Audio - Context

**Gathered:** 2026-03-21
**Status:** Ready for planning
**Source:** existing Phase 8 context, roadmap, current finale implementation, and user clarifications from discuss-phase

<domain>
## Phase Boundary

Phase 8 turns RSVP completion into a dedicated final scene instead of ending at inline form status.

This phase must:

- open a clearly separate final scene after RSVP submit
- keep the current static architecture and approved visual background system intact
- render the current guest above the final planet as a named star moment
- render the companion as a second named star when the RSVP payload includes a companion
- keep the final copy attendance-aware and useful
- place a clean countdown to the wedding date on the final page
- keep contacts and music as supporting elements, not the main focal point

This phase must **not**:

- redesign the overall site architecture into a new app structure
- replace or expand the approved painterly background treatment
- change the RSVP data contract unless a tiny compatibility adjustment is required for the final scene
- turn the finale into a separate microsite with a disconnected visual language

</domain>

<decisions>
## Implementation Decisions

### Finale scene structure
- The finale should read as a separate final scene, not as an extension of the RSVP form block.
- The transition into the finale should preserve the current page architecture and background instead of introducing a hard visual reset.
- The finale should feel like the destination of the RSVP journey, with the planet as the visual anchor.

### Named guest presentation
- Above the final planet, show the guest name as the main named star treatment.
- Place the guest-star PNG from assets to the left of the guest name.
- The star icon should be scaled to feel the same visual size as the name line, not as a tiny badge.
- If a companion is present, show a second named treatment above the planet as well rather than collapsing both names into one label.

### Finale copy and text content
- If there is more than one guest, the second guest name must also appear in the final text.
- Remove the finale wording direction associated with "Теперь рядом загораются..." and do not reintroduce similar explanatory filler.
- Keep the text emotionally warm, but more concise and less explanatory than the current version.

### Countdown treatment
- Under the final text, show only the countdown to the wedding on 11 July.
- The countdown should appear without extra helper text or label copy.
- The countdown remains part of the finale, not a separate utility block elsewhere on the page.

### Architecture and visual guardrails
- Preserve the current static HTML/CSS/JS architecture and existing module split unless a minimal adjustment is needed.
- Preserve the approved site background and do not let the new finale scene break the existing premium atmosphere.
- The finale update should be an evolution of the current phase 8 direction, not a new design system.

### Claude's Discretion
- Exact DOM structure for separating the finale from the RSVP block while staying within the current page architecture
- Exact line breaks, spacing, and stacking for one-name versus two-name finale layouts
- Exact final copy wording after removing the overly explanatory line
- Exact countdown formatting details, provided it stays as bare countdown content
- Exact contact and audio placement after the named-star hierarchy is established

</decisions>

<specifics>
## Specific Ideas

- "Сделать финальную сцену как отдельную, но не сломать всю архитектуру и фон."
- "Над финальной планетой должны появляться имя гостя, если со спутником то 2 имени."
- "Слева от имени png-иконка звезда гостя из assets размером с имя гостя."
- "Если более одного гостя, добавить имя второго гостя в финальный текст."
- "Удалить текст из финального блока: Теперь рядом загораются..."
- "Добавить под текстом на финальной странице обратный отсчет до свадьбы 11 июля без лишнего текста."

</specifics>

<canonical_refs>
## Canonical References

**Downstream agents MUST read these before planning or implementing.**

### Product / roadmap
- `.planning/ROADMAP.md` — Phase 8 goal, success criteria, and existing two-plan split
- `.planning/REQUIREMENTS.md` — canonical `FINAL-*` and `AUDIO-*` requirement IDs
- `.planning/PROJECT.md` — milestone constraints, static-stack rules, and content-flow contract
- `.planning/STATE.md` — current execution position and active blockers

### Existing phase artifacts
- `.planning/phases/08-final-star-scene-audio/08-RESEARCH.md` — recommended finale/audio approach for this phase
- `.planning/phases/08-final-star-scene-audio/08-UI-SPEC.md` — current intended visual contract for the finale direction
- `.planning/phases/08-final-star-scene-audio/08-UI-REVIEW.md` — latest audit of hero, RSVP, and finale weaknesses

### Upstream implementation
- `.planning/phases/07-rsvp-data-backbone/07-01-SUMMARY.md` — normalized RSVP payload and attendance branching
- `.planning/phases/07-rsvp-data-backbone/07-02-SUMMARY.md` — Apps Script / Google Sheets persistence contract
- `.planning/phases/07-rsvp-data-backbone/07-SHEETS-SETUP.md` — backend setup artifact if count-read changes are needed

### Current implementation files
- `index.html` — current RSVP and finale markup
- `styles.css` — current premium continuation, finale, and audio styling
- `src/main.js` — RSVP submit orchestration and finale reveal handoff
- `src/features/finale.js` — final text, named stars, and countdown rendering
- `src/features/audio.js` — music control behavior
- `assets/finale-guest-star-crop.png` — guest-star asset to use beside the finale names
- `assets/финал.png` — central finale planet artwork

</canonical_refs>

<code_context>
## Existing Code Insights

### Reusable Assets
- `src/features/finale.js`: already owns finale copy, named star creation, and countdown updates
- `src/main.js`: already builds the finale model from the normalized RSVP payload and triggers the finale render after submit
- `assets/finale-guest-star-crop.png`: already used as the named-star icon in the current finale implementation
- `assets/финал.png`: already serves as the central planet for the finale scene

### Established Patterns
- Finale content is rendered from the just-submitted local RSVP payload first; backend count is enhancement-only
- The site already uses one shared painterly background and should continue to do so
- Phase decisions prefer evolving the current static landing instead of introducing a new runtime or disconnected scene system

### Integration Points
- `index.html` currently nests the finale directly after the form inside the RSVP article, which is the main structural point to revisit
- `src/features/finale.js` currently renders one or two named stars plus body text and a countdown, so it is the natural place to refine the named layout and copy rules
- `styles.css` currently hides the semantic finale heading and gives the named stars/contact grid their hierarchy, so typography and spacing adjustments will likely center there

</code_context>

<deferred>
## Deferred Ideas

- Expanding the finale into a new full-screen microsite-like experience
- Reworking the global background system for this phase
- Any new finale capability unrelated to the current RSVP-to-finale payoff

</deferred>

---

*Phase: 08-final-star-scene-audio*
*Context gathered: 2026-03-21*
