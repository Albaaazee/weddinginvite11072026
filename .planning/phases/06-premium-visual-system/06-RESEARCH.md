# Phase 6: Premium Visual System - Research

**Researched:** 2026-03-19
**Domain:** Restrained premium art direction for a static wedding invite body, with Starry Night-inspired atmosphere and responsive premium framing
**Confidence:** HIGH

<user_constraints>
## User Constraints (from milestone context)

### Locked Decisions
- The premium refresh should feel clean, expensive, and restrained
- Starry Night inspiration should affect only the middle body of the site
- The first hero slide and the future last animated slide must keep their own dedicated scenes
- Blocks need premium framing without turning into heavy UI cards
- Dress code imagery must be upgraded to match the new visual language

### Claude's Discretion
- Exact background implementation strategy
- Exact spacing, border, and typography rhythm
- Exact fallback if the final dress code artwork is not yet available at execution time

### Deferred Ideas (OUT OF SCOPE)
- Google Sheets integration
- New RSVP schema and future extra questions
- Final personalized star page and music controls

</user_constraints>

<research_summary>
## Summary

Phase 6 should build on the simplified scroll baseline from Phase 5, not reintroduce complex page-wide decorative layers. The strongest recommendation is to keep one restrained background authority for the main content body and layer premium section surfaces on top of it with thin borders, inner highlights, controlled shadows, and unified max-width rhythm. This will read as more expensive than simply adding stronger glows or more overlays.

The Starry Night influence should be interpreted, not pasted literally. The body can use one painterly background source plus a restrained color/overlay system that keeps text readable and lets the hero and finale remain visually special. The dress code section should live inside the same premium frame language as the other media blocks so it does not feel like an unrelated image panel.

**Primary recommendation:** Split Phase 6 into two plans. `06-01` establishes the premium body system: background treatment, alignment, spacing, typography rhythm, and border language. `06-02` integrates the dress code visual into that system, runs responsive polish, and includes a human visual checkpoint before final closure.
</research_summary>

<architecture_patterns>
## Architecture Patterns

### Pattern 1: Single Body Background Authority
Use one main background treatment for the middle content body instead of stacking multiple full-page pseudo-layers. This keeps the scroll baseline stable and makes the new visual system easier to reason about.

### Pattern 2: Shared Premium Surface System
Extend the existing shared panel family (`.story-panel`, `.timing-panel`, `.media-panel`, `.rsvp-form`) with one coherent premium border/highlight/shadow language rather than introducing section-by-section one-off styles.

### Pattern 3: Interpreted Artistic Reference
Use Van Gogh / Starry Night as a palette and texture reference for motionless middle sections, not as a direct poster treatment. The site should feel authored and premium, not themed.

### Anti-Patterns to Avoid
- Reintroducing multiple page-wide pseudo-background layers immediately after Phase 5 removed them
- Using thick borders, loud gold chrome, or dashboard-style card contrast
- Applying the painterly system to the hero or future finale scenes
- Letting the dress code image sit outside the same premium framing logic as the rest of the body

</architecture_patterns>

<common_pitfalls>
## Common Pitfalls

### Pitfall 1: The background becomes heavier than the content
If the painterly treatment is too strong, the site stops feeling premium and starts feeling noisy. The background should support the sections, not compete with them.

### Pitfall 2: Premium framing turns into "app cards"
If borders are too thick or shadows too deep, the page reads like a dashboard. The goal is structure and elegance, not strong card separation.

### Pitfall 3: Dress code still feels visually disconnected
Even with a new image, the section can still feel out of place if its framing, ratio, spacing, or caption rhythm do not match the rest of the system.

### Pitfall 4: Mobile polish is treated as an afterthought
This visual phase must look premium on phones first, not only on desktop screenshots.

</common_pitfalls>

## Validation Architecture

### Practical Test Strategy for This Repo
- Use grep and smoke checks to ensure the premium system remains attached to the existing shared selectors and markup
- Keep both guest branches reachable after visual work
- Require a human visual checkpoint before closing the phase

### Recommended Commands
- **Quick command:** `rg -n "\\.page|\\.page-content|\\.continuation-inner|\\.story-panel|\\.media-panel|\\.timing-panel|\\.rsvp-form|dresscode" styles.css index.html && node --check src/main.js`
- **Full command:** `TMPDIR=$(mktemp -d) && python3 -m http.server 8123 > "$TMPDIR/server.log" 2>&1 & SERVER_PID=$!; sleep 1; curl -I "http://127.0.0.1:8123/index.html?planet=left"; curl -I "http://127.0.0.1:8123/index.html?planet=right"; kill $SERVER_PID; wait $SERVER_PID 2>/dev/null; rm -rf "$TMPDIR"`

### What Must Be Checked Manually
- The middle site feels more expensive without becoming louder
- The hero and final animated scene remain visually distinct from the body treatment
- Borders and spacing feel premium on both phone and desktop
- Dress code art sits naturally inside the upgraded system

<sources>
## Sources

- `.planning/research/SUMMARY.md`
- `.planning/research/FEATURES.md`
- `.planning/phases/05-scroll-reliability-page-flow/05-02-SUMMARY.md`
- `styles.css`
- `index.html`

</sources>

---

*Research completed: 2026-03-19*
*Ready for planning: yes*

