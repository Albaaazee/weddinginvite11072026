# Cosmic Wedding Invite

## What This Is

This project is a personalized wedding invitation landing page with a cosmic visual story built around planets, childhood memories, and guest-specific stars. It already exists as a static HTML/CSS/JS experience and is being evolved into a smoother, more premium, mobile-first invite without replacing the current artistic system.

## Core Value

Each guest should feel personally invited into the couple's cosmic story while immediately understanding when, where, and how to attend the wedding.

## Requirements

### Validated

- ✓ Immersive cosmic hero with planets, constellation elements, and childhood-photo planet art — existing
- ✓ Storytelling sections for the couple's narrative, date, location, dress code, and RSVP — existing
- ✓ Guest-specific personalization via `?planet=left|right` and a named star moment — existing
- ✓ Client-side RSVP validation and route link generation — existing

### Active

- [ ] Hero scene timing preserves two planets through the intro and memory scenes, then resolves to one remaining planet after memory
- [ ] Hero motion, hierarchy, and transitions feel cinematic and compositionally stable on mobile screens
- [ ] Opening the invitation hands off into one continuous landing scroll without a blocked or layered first-screen feeling
- [ ] Text, guest star, and information blocks stay readable while preserving the current cosmic atmosphere

### Out of Scope

- Replacing planet artwork, childhood photos, or the core cosmic metaphor — the current art direction is the product's identity
- Adding CMS, admin tooling, or RSVP backend delivery in this milestone — current scope is landing polish and front-end experience
- Rebuilding the project with a new framework or radically different structure — current codebase is intentionally static and lightweight

## Context

- The codebase is a static invite with `index.html`, `styles.css`, and small vanilla JS modules in `src/`
- There is no package manager, build step, or framework runtime; improvements should fit the current lightweight delivery model
- The user has been iterating specifically on hero scene sequencing, scroll continuity, and mobile smoothness
- Existing visual assets are large PNG files and must remain unchanged byte-for-byte for now
- Current story structure already includes hero, event details, dress code, location, and RSVP sections

## Constraints

- **Art Direction**: Preserve the existing planets, childhood photos, guest-star metaphor, and cosmic mood — user explicitly wants evolutionary polish, not redesign
- **Tech Stack**: Keep the project as static HTML/CSS/JS — no build system or framework migration in this milestone
- **Performance**: Mobile smoothness is a top priority — animation logic should favor `transform`/`opacity` and reduce noisy concurrent effects
- **Compatibility**: Guest-side behavior must continue to work through `?planet=left|right` — current personalized flow depends on it
- **Content**: Existing wedding content and structure should remain intact — improvements should strengthen delivery rather than rewrite copy or IA

## Key Decisions

| Decision | Rationale | Outcome |
|----------|-----------|---------|
| Keep the project as a static landing | It already deploys and iterates quickly without framework overhead | — Pending |
| Preserve current visual assets exactly | The planets and memories are approved art, and the user explicitly wants them untouched | — Pending |
| Treat this as a brownfield polish milestone | There is existing working code and content, so planning should build on what is already validated | — Pending |
| Use stage-driven hero sequencing to control timing | Scene bugs are primarily timing/state issues, not missing visuals | — Pending |

---
*Last updated: 2026-03-18 after initialization*
