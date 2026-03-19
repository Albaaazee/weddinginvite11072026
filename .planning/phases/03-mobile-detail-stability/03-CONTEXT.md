# Phase 3: Mobile Detail Stability - Context

**Gathered:** 2026-03-19
**Status:** Ready for planning

<domain>
## Phase Boundary

This phase polishes the informational half of the wedding invite for phone screens. It covers the reading rhythm, mobile spacing, visual emphasis, and CTA clarity of the existing date, location, timing, dress code, and RSVP sections without adding new product capabilities or changing the approved cosmic art direction.

</domain>

<decisions>
## Implementation Decisions

### Section Rhythm
- The continuation content should feel like one connected mobile journey made of soft sections, not disconnected standalone screens
- Section boundaries should be readable, but the guest should still feel like they are moving through one continuous story after the hero

### Text Density
- Mobile reading should feel airy and premium rather than compact
- Favor more breathing room, shorter visual groupings, and calmer pacing even if that increases scroll length slightly

### Panel Emphasis
- Date, location, dress code, timing, and RSVP should be softly emphasized rather than rendered as heavy UI cards
- Panels can remain visible and distinct, but they should feel elegant and atmospheric instead of product-dashboard-like

### CTA Character
- Practical actions below the hero should feel calm and non-pushy
- `Как добраться` and the path toward RSVP should stay clear, but they should not overpower the narrative tone of the page

### Claude's Discretion
- Exact mobile spacing values between sections
- Typography scale refinements inside each section
- Degree of border, blur, glow, and panel softness needed to achieve the chosen tone
- Micro-adjustments to button sizing and spacing as long as the CTA character stays calm

</decisions>

<canonical_refs>
## Canonical References

**Downstream agents MUST read these before planning or implementing.**

### Phase scope and requirements
- `.planning/ROADMAP.md` — Defines Phase 3 goal, success criteria, and plan slots for Mobile Detail Stability
- `.planning/PROJECT.md` — Defines project identity, core value, and non-negotiable constraints around art direction and static architecture
- `.planning/REQUIREMENTS.md` — Defines `INFO-01` and `RSVP-02`, the requirements this phase must support

### Existing implementation surface
- `index.html` — Existing continuation-section structure for story, date, location, timing, dress code, and RSVP
- `styles.css` — Current mobile and desktop continuation styling that this phase will refine rather than replace

</canonical_refs>

<code_context>
## Existing Code Insights

### Reusable Assets
- `index.html`: already contains all continuation sections and content blocks needed for this phase, including date, location, timing, dress code, route CTA, and RSVP
- `styles.css`: already has a continuation design system with shared panel, spacing, typography, and mobile rules that can be tuned instead of rebuilt
- `src/main.js`: already wires the route button and RSVP form behavior, so this phase can focus on mobile clarity and presentation rather than new interaction architecture

### Established Patterns
- The project is a static HTML/CSS/JS landing page with no build step and no framework runtime
- The site already uses a soft-panel visual language for continuation blocks through shared `story-panel`, `media-panel`, `timing-panel`, and `rsvp-form` styles
- Mobile behavior is currently handled through a single `@media (max-width: 768px)` block in `styles.css`, so phase work should extend that pattern

### Integration Points
- `section.page-content` and `.continuation-inner` define the overall rhythm below the hero
- Section headers and shared panel classes control most of the perceived pacing and card weight for the continuation experience
- `.location-route-button` and RSVP form styles are the main CTA surfaces that need practical clarity without breaking the calm narrative tone

</code_context>

<specifics>
## Specific Ideas

- The user explicitly chose a "soft sections" feeling rather than hard-separated screens
- The user explicitly wants the continuation content to feel "airy and premium" on phones
- The user explicitly prefers softly emphasized panels instead of heavy cards
- The user explicitly wants practical CTAs to stay calm and non-intrusive

</specifics>

<deferred>
## Deferred Ideas

None — discussion stayed within phase scope

</deferred>

---

*Phase: 03-mobile-detail-stability*
*Context gathered: 2026-03-19*
