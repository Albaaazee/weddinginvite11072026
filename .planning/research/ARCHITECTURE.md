# Architecture Research

**Domain:** Premium static wedding invite upgrade
**Researched:** 2026-03-19
**Confidence:** HIGH

## Standard Architecture

### System Overview

```text
+-----------------------------------------------------------+
|                  Static Invite Frontend                   |
| Hero/Scroll | Visual Theme | RSVP Form | Audio | Finale  |
+---------------------------+-------------------------------+
                            |
                            v
+-----------------------------------------------------------+
|                Google Apps Script Web App                 |
|       doPost() validates payload and returns JSON         |
+---------------------------+-------------------------------+
                            |
                            v
+-----------------------------------------------------------+
|                      Google Sheets                        |
|      RSVP rows, timestamps, attendance branch, names      |
+-----------------------------------------------------------+
```

### Component Responsibilities

| Component | Responsibility | Typical Implementation |
|-----------|----------------|------------------------|
| Scroll/handoff controller | Own gesture-safe transitions and suppress conflicting scripted scroll behavior | Small DOM controller in `src/main.js` or extracted helper |
| Visual theme layer | Apply background treatment, borders, spacing, and responsive rhythm | CSS variables plus section-level classes |
| RSVP submission adapter | Collect payload, validate, submit, handle success/error | Vanilla JS form module calling `fetch()` to Apps Script |
| Finale renderer | Build the final success scene from current submission plus optional aggregate count | Template rendering from form payload and backend response |
| Audio controller | Attempt playback safely and expose mute state | One audio element plus a tiny stateful UI control |

## Recommended Project Structure

```text
src/
  core/                  # Existing hero/orbit/constellation logic
    orbit.js            # Planet motion
    constellation.js    # Constellation animation
  features/              # New milestone-specific behavior
    scroll-flow.js      # Scroll lock fixes and section handoff rules
    rsvp-submit.js      # Form submission orchestration
    finale.js           # Final page rendering logic
    audio.js            # Background music control
  integrations/          # External connection boundaries
    sheets.js           # Apps Script endpoint adapter
  main.js                # Composition root and page bootstrapping
```

### Structure Rationale

- **`features/`:** keeps new milestone behaviors separate from the existing hero core so the invite does not become one giant file.
- **`integrations/`:** isolates Google Sheets/App Script coupling from presentation logic.
- **`main.js`:** remains the bootstrap point, but should delegate instead of accumulating every behavior inline.

## Architectural Patterns

### Pattern 1: Progressive Enhancement Submission

**What:** keep the form readable and valid locally, then add async persistence and final-scene navigation.
**When to use:** when starting from a working static form.
**Trade-offs:** simple and safe, but requires careful loading and error states.

### Pattern 2: State-Driven Finale Rendering

**What:** render the last screen from a normalized submission object instead of branching through scattered DOM updates.
**When to use:** when success text, stars, and contact links all depend on RSVP answers.
**Trade-offs:** cleaner to extend later, but needs a single source of truth for submit results.

### Pattern 3: Gesture-First Scroll Control

**What:** treat user scroll as primary, and use scripted scrolling only at explicit invite-opening moments.
**When to use:** whenever hero animation hands off into a normal document flow.
**Trade-offs:** less "cinematic force", but better reliability on iPhone and desktop trackpads.

## Data Flow

### Request Flow

```text
[Guest submits RSVP]
  -> [Form validation]
  -> [Normalize payload]
  -> [POST to Apps Script]
  -> [Append row in Google Sheet]
  -> [JSON response]
  -> [Render final page + star scene]
```

### State Management

```text
[Hero/page state] -> [Scroll flow rules] <-> [User gestures]
[RSVP form state] -> [Submission result] -> [Final page state]
[Audio UI state] <-> [Audio element]
```

### Key Data Flows

1. **Scroll continuity flow:** hero interaction yields to document scrolling without lingering locks or forced smooth-scroll conflicts.
2. **RSVP-to-finale flow:** validated form payload becomes both the saved Google Sheets row and the final page's personalization source.
3. **Audio fallback flow:** autoplay attempt either succeeds silently or leaves the guest with a small explicit control.

## Scaling Considerations

| Scale | Architecture Adjustments |
|-------|--------------------------|
| 0-500 guests | Apps Script + Google Sheets is sufficient |
| 500-2k guests | Add response throttling, dedupe keys, and clearer server-side validation |
| 2k+ guests | Consider moving writes to a dedicated backend/database if Apps Script becomes operationally fragile |

### Scaling Priorities

1. **First bottleneck:** inconsistent payloads or accidental duplicate submissions - fix with schema normalization and timestamped rows.
2. **Second bottleneck:** shared aggregate reads for finale visuals - defer live multi-name views until the data model is proven.

## Anti-Patterns

### Anti-Pattern 1: Overloading `main.js`

**What people do:** keep adding scroll, form, audio, and finale code into the same file.
**Why it's wrong:** milestone v1.1 introduces enough new behavior to make debugging slow and brittle.
**Do this instead:** extract narrowly scoped feature modules while leaving the existing bootstrap intact.

### Anti-Pattern 2: Binding final-page content directly to DOM fragments during submit

**What people do:** patch many scattered nodes one-by-one in the submit handler.
**Why it's wrong:** branching for attendance/no-attendance/companion rapidly becomes hard to reason about.
**Do this instead:** create a normalized submit result object and render from that contract.

## Integration Points

### External Services

| Service | Integration Pattern | Notes |
|---------|---------------------|-------|
| Google Apps Script | `fetch()` POST JSON -> JSON response | Best used as the single public write endpoint |
| Google Sheets | Apps Script `openById` + `getSheetByName` + `appendRow` | Avoid exposing Sheets APIs directly to the browser |
| Music asset hosting | Static asset in project or CDN | Keep file size reasonable for mobile guests |

### Internal Boundaries

| Boundary | Communication | Notes |
|----------|---------------|-------|
| `main.js` <-> scroll flow | direct API/events | Needed for hero handoff and section behavior |
| RSVP controller <-> Sheets adapter | async function contract | Keeps network code out of view logic |
| RSVP controller <-> finale renderer | normalized payload/result object | Makes future question expansion easier |

## Sources

- https://developers.google.com/apps-script/guides/web
- https://developers.google.com/apps-script/reference/spreadsheet/spreadsheet-app#openById(String)
- https://developers.google.com/apps-script/reference/spreadsheet/sheet#appendrowrowcontents
- https://developer.mozilla.org/en-US/docs/Web/API/Element/scrollIntoView
- https://developer.mozilla.org/en-US/docs/Web/CSS/overscroll-behavior
- Local code review of `src/main.js`, `styles.css`, and `index.html`

---
*Architecture research for: premium static wedding invite upgrade*
*Researched: 2026-03-19*
