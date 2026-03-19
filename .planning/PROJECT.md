# Cosmic Wedding Invite

## What This Is

This project is a wedding invitation landing page with a cosmic visual story built around planets, childhood memories, and an RSVP-to-stars emotional payoff. It already exists as a static HTML/CSS/JS experience and is now moving into a second milestone focused on reliability, premium presentation, lightweight data persistence, and a stronger final guest experience.

## Current Milestone: v1.1 Premium Invite Upgrade

**Goal:** Turn the shipped invite into a more expensive-feeling, reliable, and operationally useful experience without rebuilding the stack.

**Target features:**
- Fix the scroll-blocking and magnetized-scroll bug between sections and near the page end
- Refresh the middle-site visual system with a restrained premium treatment inspired by "The Starry Night"
- Save RSVP data to Google Sheets and extend the form with guest and companion naming
- Add a personalized final star page with contacts plus optional background music

## Core Value

Each guest should feel personally invited into the couple's cosmic story while immediately understanding when, where, and how to attend the wedding.

## Requirements

### Validated

- ✓ Immersive cosmic hero with planets, constellation elements, and childhood-photo planet art
- ✓ Storytelling sections for the couple's narrative, date, location, dress code, and RSVP
- ✓ Guest-side branching via `?planet=left|right` for groom/bride paths
- ✓ Client-side RSVP validation and route link generation
- ✓ Phone-approved end-to-end invite flow for the shipped v1.0 experience

### Active

- [ ] Scroll never blocks, magnetizes, or pauses between sections or near the bottom on iPhone and desktop
- [ ] Middle content sections gain a premium, restrained visual system with aligned spacing and premium framing
- [ ] RSVP answers persist to Google Sheets through the simplest maintainable integration path
- [ ] RSVP collects guest and optional companion names cleanly and branches gracefully for "не смогу прийти"
- [ ] Successful submission opens a final star scene with bright current-guest stars, useful contacts, and optional music control

### Out of Scope

- Replacing the first or last animated slides with the new painterly background
- Building a full admin panel, CMS, or live multi-user star wall in this milestone
- Rebuilding the project with a new framework or radically different structure

## Context

- The codebase is a static invite with `index.html`, `styles.css`, and small vanilla JS modules in `src/`
- There is no package manager, build step, or framework runtime; improvements should fit the current lightweight delivery model
- The previous milestone shipped a validated invite flow, but the user explicitly considers it non-final and wants a more premium version
- The new milestone adds operational behavior: Google Sheets storage, a richer final state, and ambient audio
- The story structure for this cycle is fixed as `hero -> main content -> questionnaire -> final page`

## Constraints

- **Art Direction**: Preserve the existing planets, childhood photos, and cosmic metaphor while making the middle body feel more expensive and restrained
- **Background Scope**: Apply the Van Gogh-inspired treatment to the main body only; keep the first and last animated slides visually distinct
- **Tech Stack**: Keep the project as a static landing with small vanilla JS modules; add only the minimum backend surface needed for Google Sheets writes
- **Performance**: Mobile smoothness remains a top priority; the premium look cannot introduce new scroll jank
- **Compatibility**: Guest-side behavior must continue to work through `?planet=left|right`
- **Media Behavior**: Music should attempt autoplay but must degrade gracefully with a small mute/unmute control
- **Content Flow**: Existing event information remains, but final success should move to a dedicated last page instead of stopping at inline status text

## Key Decisions

| Decision | Rationale | Outcome |
|----------|-----------|---------|
| Keep the project as a static landing | It already deploys and iterates quickly without framework overhead | Accepted |
| Preserve the existing planet and memory art system | The cosmic identity is already emotionally approved; the upgrade should feel evolutionary | Accepted |
| Use Google Apps Script + Google Sheets for RSVP persistence | Simplest maintainable operational path for a static site | Accepted |
| Fix scroll reliability before visual redesign | A premium look will not land if the page still feels blocked or magnetized | Accepted |
| Exclude the first and last animated slides from the new background treatment | Those scenes are special animation beats and should keep their own visual identity | Accepted |
| Render the final page from the current submission first | The success experience should not depend on live multi-user readback to feel complete | Accepted |

---
*Last updated: 2026-03-19 after milestone v1.1 definition*
