# Phase 6: Premium Visual System - Context

**Gathered:** 2026-03-19
**Status:** Ready for planning

<domain>
## Phase Boundary

This phase upgrades the middle body of the invite so it feels cleaner, more expensive, and more art-directed without touching the first animated hero slide or the future final animated slide. The work should focus on premium background treatment, alignment, spacing, typography rhythm, premium border language, and dress code presentation across the already-shipped main content sections.

</domain>

<decisions>
## Implementation Decisions

### Visual Direction
- The target feeling is clean, expensive, and restrained rather than loud or over-decorated
- The Starry Night inspiration applies only to the main content sections, not to the first hero scene or the final animated page
- The site should still feel cosmic and romantic, not like a literal museum poster dropped behind the content

### Framing and Layout
- Important blocks should gain premium framing, but not heavy app-card UI
- Spacing, max-widths, and alignment need to feel intentionally unified across story, info, media, and RSVP sections
- Mobile and desktop both matter; the premium system must not be desktop-only

### Asset Scope
- Dress code artwork should be replaced with upgraded imagery that matches the new visual language
- If the final dress code asset is not yet available at execution time, the phase should still create the correct premium frame and drop-in slot for the replacement image

### Preservation Rules
- Preserve current section order, copy structure, and core invite information architecture
- Do not redesign the hero planets, first-slide animation language, or future final-star-page scope as part of this phase
- Do not mix Google Sheets, RSVP schema work, or music behavior into this visual phase

### Claude's Discretion
- Exact implementation of the Starry Night-inspired middle-section background
- Exact border palette, shadow system, and typography spacing values
- Exact responsive strategy for premium section rhythm
- Whether the background treatment should sit at `.page`, `.page-content`, or section-panel level so long as the hero and final slide stay excluded

</decisions>

<canonical_refs>
## Canonical References

**Downstream agents MUST read these before planning or implementing.**

### Phase scope and milestone rules
- `.planning/ROADMAP.md` - Defines Phase 6 goal, success criteria, and the two plan slots for Premium Visual System
- `.planning/PROJECT.md` - Captures milestone v1.1 priorities and static-site constraints
- `.planning/REQUIREMENTS.md` - Defines `VISUAL-01` through `VISUAL-04`
- `.planning/STATE.md` - Captures current milestone status and open dependencies

### Upstream research and decisions
- `.planning/research/SUMMARY.md` - Defines the recommended phase order and warns against over-heavy painterly visuals
- `.planning/research/FEATURES.md` - Describes the desired premium background, framing, and alignment outcomes
- `.planning/phases/05-scroll-reliability-page-flow/05-02-SUMMARY.md` - Documents the simplified scroll/background baseline that this phase should build on

### Existing implementation surface
- `styles.css` - Holds page background, continuation layout, shared panel system, and responsive rules
- `index.html` - Holds the main content structure, section order, and current dress code media markup

</canonical_refs>

<specifics>
## Specific Ideas

- The user wants the middle of the site to feel "дорого" while staying clean and restrained
- The user explicitly asked for Van Gogh / Starry Night inspiration only outside the first and last animated slides
- The user wants premium borders, better overall alignment, and a replacement dress code image
- The user will likely want help reviewing background options later, but the phase can already establish the correct system and placeholders

</specifics>

<deferred>
## Deferred Ideas

- Google Sheets integration and questionnaire restructuring belong to Phase 7
- Final star scene, contact finale, and music belong to Phase 8
- Live stored-name finale behavior remains future scope beyond v1.1

</deferred>

---

*Phase: 06-premium-visual-system*
*Context gathered: 2026-03-19*

