# Phase 5: Scroll Reliability & Page Flow - Research

**Researched:** 2026-03-19
**Domain:** Scroll handoff reliability, gesture-safe hero transition, and document-flow stability in a static HTML/CSS/JS wedding invite
**Confidence:** HIGH

<user_constraints>
## User Constraints (from CONTEXT.md)

### Locked Decisions
- The current bug must be fixed before premium visual redesign continues
- The fix must preserve the approved hero and not turn this phase into a redesign
- The page should behave like one natural landing on both iPhone and desktop
- Explicit invitation-opening affordances may remain, but the page must not feel magnetized or blocked after that handoff

### Claude's Discretion
- Exact scroll API and handoff guard logic
- Exact CSS cleanup required around hero wrappers and interactive surfaces
- Whether smooth scrolling should remain universal or become conditional after QA

### Deferred Ideas (OUT OF SCOPE)
- New visual direction, premium framing, and background refresh
- New RSVP data features, music, or final-page behavior
- New navigation patterns such as sticky progress bars or section snapping

</user_constraints>

<research_summary>
## Summary

This phase does not need a new library or framework. The existing code already centralizes the hero handoff inside `initInviteOpen()`, which makes the bug fix tractable: remove competing scroll authorities there first, then verify that no CSS interaction surface around the hero keeps stealing or shaping gestures after the user is already in normal page flow.

The strongest local code signal is the current `target.scrollIntoView({ behavior: "smooth", block: "start" })` call inside `src/main.js`. Combined with viewport-bound hero wrappers and an explicitly interactive planet surface in `styles.css`, this is the most plausible place where scripted smooth scrolling and manual user input can fight each other. The phase should therefore split into two plans: first, replace or harden the handoff contract and clean up scroll-affecting hero surfaces; second, verify on phone and desktop, then make only narrow regression-safe follow-up adjustments.

**Primary recommendation:** Plan Phase 5 as two sequential plans. `05-01` should remove the most likely scroll-conflict sources in `src/main.js` and `styles.css` without redesigning the hero. `05-02` should run smoke checks for both guest branches, require a real-device checkpoint, and allow only targeted scroll-flow fixes if QA still finds a reproducible issue.
</research_summary>

<standard_stack>
## Standard Stack

The established libraries/tools for this domain:

### Core
| Library | Version | Purpose | Why Standard |
|---------|---------|---------|--------------|
| Browser DOM scroll APIs | built-in | Explicit hero-to-content handoff | Already used in the project and sufficient for this bug-fix phase |
| CSS layout + overflow rules | built-in | Hero clipping, section flow, and interaction-surface behavior | Likely source of gesture conflicts when combined with scripted scroll |
| Static HTML semantics | built-in | Canonical hero and open-target markup | Existing markup already expresses the needed anchors and triggers |

### Supporting
| Library | Version | Purpose | When to Use |
|---------|---------|---------|-------------|
| `window.scrollTo()` | built-in | Direct document scroll using a concrete `top` value | Prefer when `scrollIntoView()` feels too implicit or conflicting |
| `getBoundingClientRect()` | built-in | Calculate stable target offset | Use when deriving one exact landing position for the handoff |
| `matchMedia("(prefers-reduced-motion: reduce)")` | built-in | Respect reduced-motion path | Keep existing accessibility behavior intact |

### Alternatives Considered
| Instead of | Could Use | Tradeoff |
|------------|-----------|----------|
| Existing handoff entrypoint | New global scroll manager | Too much scope for a bug-fix phase |
| Minimal hero CSS cleanup | Rebuild hero section structure | High regression risk and unnecessary for this milestone stage |
| Manual QA after code changes | Desktop-only smoke checks | Misses the user's real iPhone bug report |

**Installation:**
```bash
# No additional packages required for this phase
```
</standard_stack>

<architecture_patterns>
## Architecture Patterns

### Pattern 1: Single Explicit Handoff Entry
**What:** Keep one canonical function for hero-to-page movement and make all CTA/planet triggers call it.
**When to use:** Any change affecting the invitation-opening motion.
**Example:**
```js
const openInvite = () => {
  window.scrollTo({ top: targetTop, behavior });
};
```

### Pattern 2: Gesture-First Document Flow
**What:** After the guest lands in the main page, browser-native scrolling should dominate and no hidden hero behavior should keep shaping motion.
**When to use:** Any change touching hero wrapper CSS or scroll-active interactive surfaces.
**Example:**
```css
.planet--scroll-active {
  pointer-events: auto;
  cursor: pointer;
}
```

### Pattern 3: Narrow Regression-Safe QA Loop
**What:** Validate both guest branches and both device families, then allow only small fixes connected directly to scroll flow.
**When to use:** Final plan of a bug-fix phase.
**Example:**
```text
left branch -> open invite -> scroll through sections -> reach bottom -> pull up after pause
right branch -> repeat same path
```

### Anti-Patterns to Avoid
- **Keeping `scrollIntoView()` just because it already exists:** if it is the main conflict source, preserving it is not a virtue
- **Solving the bug with new snap behavior or sticky controls:** this changes the product instead of removing the bug
- **Mixing visual redesign into scroll repair:** makes regression debugging harder and violates phase scope
- **Trusting only emulator smoke checks:** the bug is already reported on a real iPhone
</architecture_patterns>

<dont_hand_roll>
## Don't Hand-Roll

Problems that look simple but have existing solutions:

| Problem | Don't Build | Use Instead | Why |
|---------|-------------|-------------|-----|
| Hero-to-page movement | New animation framework | Existing `initInviteOpen()` entrypoint with a better scroll contract | Keeps behavior centralized and regression-friendly |
| Scroll QA instrumentation | Large custom debug overlay | Small targeted smoke commands plus phone QA | Faster for this static site |
| Section transitions | New section-snap system | Native document scroll after explicit handoff | Matches the user's desired natural page feel |

**Key insight:** Phase 5 is not about inventing a richer scroll experience. It is about removing interference so the current invite can behave like a normal high-quality landing page again.
</dont_hand_roll>

<common_pitfalls>
## Common Pitfalls

### Pitfall 1: Programmatic Scroll Keeps Fighting the User
**What goes wrong:** The site opens correctly once, but then the next upward or downward gesture feels delayed or partially ignored.
**Why it happens:** Programmatic smooth scrolling remains active or gets retriggered while the guest is already manually scrolling.
**How to avoid:** Use one guarded handoff path, prevent duplicate triggers, and avoid implicit container-scrolling behavior.
**Warning signs:** The bug is worse right after tapping the CTA or active planet.

### Pitfall 2: Hero Interaction CSS Still Shapes Gestures After Handoff
**What goes wrong:** The hero looks fine visually, but touch behavior feels sticky or over-mediated near the first screen boundary.
**Why it happens:** Interactive hero surfaces keep special `touch-action`, pointer, or overflow behavior that is no longer needed once the guest is scrolling the page.
**How to avoid:** Keep only the minimal pointer behavior required for the invitation-opening affordance and remove scroll-shaping styles that are not essential.
**Warning signs:** The page feels more resistant near the hero than in the middle sections.

### Pitfall 3: Bottom-of-Page QA Gets Skipped
**What goes wrong:** The initial handoff feels fixed, but the user still finds hesitation near the end of the page.
**Why it happens:** Testing stops after the first hero transition or only covers downward scrolling.
**How to avoid:** Require explicit pause-at-bottom and upward-pull checks on both device types.
**Warning signs:** All local smoke checks pass, but the user still reports the exact same issue after a short pause near the page end.
</common_pitfalls>

<code_examples>
## Code Examples

Verified patterns from project source:

### Current Handoff Entry
```js
// Source: src/main.js
const openInvite = () => {
  target.scrollIntoView({
    behavior: reduceMotion ? "auto" : "smooth",
    block: "start"
  });
};
```

### Current Hero Wrapper Constraint
```css
/* Source: styles.css */
.hero-stage {
  min-height: 100dvh;
  min-height: 100svh;
  min-height: 100vh;
  overflow: hidden;
}
```

### Current Scroll-Active Planet Surface
```css
/* Source: styles.css */
.planet--scroll-active {
  pointer-events: auto;
  cursor: pointer;
  touch-action: manipulation;
}
```
</code_examples>

## Validation Architecture

### Practical Test Strategy for This Repo
- The project remains a static HTML/CSS/JS site with no formal test runner
- Phase 5 needs cheap structural checks plus real-device verification because the primary failures are behavioral and timing-sensitive
- Both `?planet=left` and `?planet=right` must still be checked because the chosen planet path can influence hero timing and handoff feel

### Recommended Commands
- **Quick command:** `node --check src/main.js && node --check src/core/orbit.js && node --check src/core/constellation.js && rg -n "scrollIntoView|window.scrollTo|getBoundingClientRect|initInviteOpen|planet--scroll-active|touch-action|overflow: hidden" src/main.js styles.css index.html`
- **Full command:** `TMPDIR=$(mktemp -d) && python3 -m http.server 8123 > "$TMPDIR/server.log" 2>&1 & SERVER_PID=$!; sleep 1; curl -I "http://127.0.0.1:8123/index.html?planet=left"; curl -I "http://127.0.0.1:8123/index.html?planet=right"; kill $SERVER_PID; wait $SERVER_PID 2>/dev/null; rm -rf "$TMPDIR"`

### What Must Be Checked Manually
- Tapping the active planet and the CTA still opens the invite predictably
- After the handoff, the page scrolls naturally between sections on iPhone and desktop
- At the bottom of the page, a short pause followed by upward pull does not feel blocked
- Both guest branches behave the same way from hero to page end

### Why This Is Enough for Phase Planning
- The most likely root causes live in a small set of JS and CSS surfaces, so grep and syntax checks are useful
- But the reported failure mode is inherently behavioral and device-sensitive, so phone and desktop QA must remain blocking for final closure

<open_questions>
## Open Questions

1. **Will replacing `scrollIntoView()` with explicit `window.scrollTo()` fully remove the bug, or will one CSS interaction surface still need cleanup?**
   - What we know: `scrollIntoView()` is the strongest current suspect.
   - What remains on discretion: whether the final fix is JS-only or JS plus small CSS cleanup.

2. **Does `100dvh` meaningfully contribute to the reported hesitation on iPhone?**
   - What we know: hero uses three viewport-height declarations today.
   - What remains on discretion: whether simplifying that stack improves reliability or is irrelevant.
</open_questions>

<sources>
## Sources

- `.planning/phases/05-scroll-reliability-page-flow/05-CONTEXT.md`
- `.planning/research/SUMMARY.md`
- `src/main.js`
- `styles.css`
- `index.html`
- https://developer.mozilla.org/en-US/docs/Web/API/Element/scrollIntoView
- https://developer.mozilla.org/en-US/docs/Web/CSS/overscroll-behavior

</sources>

---

*Research completed: 2026-03-19*
*Ready for planning: yes*
