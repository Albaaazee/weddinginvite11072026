# Roadmap: Cosmic Wedding Invite

## Overview

This roadmap now has two layers:

- `v1.0` delivered the first complete invite flow and phone-approved RSVP experience
- `v1.1 Premium Invite Upgrade` focuses on scroll reliability, a more expensive visual language, Google Sheets-backed RSVP operations, and a stronger post-submit finale

Historical note: old plan stubs `01-03` and `02-03` remain in the archive as superseded leftovers from the first milestone. They do not block the new milestone.

## Milestone Archive: v1.0 Delivered

| Phase | Result | Notes |
|-------|--------|-------|
| 1. Hero Timeline Integrity | Delivered | Later hero work superseded remaining regression stub |
| 2. Guest Focus & Scroll Handoff | Delivered | Later flow work shipped despite an archived friction-reduction stub |
| 3. Mobile Detail Stability | Complete | Completed 2026-03-19 |
| 4. RSVP Interaction Polish | Complete | Completed 2026-03-19 |

## Current Milestone: v1.1 Premium Invite Upgrade

This milestone upgrades the shipped invite into a cleaner, more premium, and more operationally useful experience. Phase order intentionally starts with the blocking scroll bug, then establishes the new visual system, then stabilizes RSVP persistence to Google Sheets, and finally layers in the personalized star finale and music.

## Phases

- [x] **Phase 5: Scroll Reliability & Page Flow** - Remove blocked or magnetized scrolling and make gesture handoff feel natural
- [x] **Phase 6: Premium Visual System** - Refresh the landing with the approved premium background, borders, alignment, and dress code presentation
- [ ] **Phase 7: RSVP Data Backbone** - Extend the form and persist responses cleanly to Google Sheets
- [ ] **Phase 8: Final Star Scene & Audio** - Add the personalized post-submit page, ambient star field, and music controls

## Phase Details

### Phase 5: Scroll Reliability & Page Flow
**Goal**: The invite scrolls like one natural page again, without blocked upward pull, magnetized pauses, or end-of-page hesitation.
**Depends on**: Delivered v1.0 baseline
**Requirements**: FLOW-04, FLOW-05
**Success Criteria** (what must be TRUE):
  1. Guests can scroll up and down through the page continuously on iPhone and desktop.
  2. Opening the invite no longer leaves behind hidden locks or staged scroll conflicts.
  3. The page end does not temporarily resist upward scroll after pauses.
  4. Fixes preserve the approved hero experience instead of redesigning it.
**Plans**: 2 plans

Plans:
- [x] 05-01: Audit and remove competing scroll authorities across hero handoff and section boundaries
- [x] 05-02: Verify scroll continuity on phone and desktop, then apply targeted flow fixes

### Phase 6: Premium Visual System
**Goal**: The invite feels cleaner, more expensive, and more art-directed while staying restrained and scroll-safe.
**Depends on**: Phase 5
**Requirements**: VISUAL-01, VISUAL-02, VISUAL-03, VISUAL-04
**Success Criteria** (what must be TRUE):
  1. The approved painterly premium background supports the current landing experience without destabilizing readability or scroll behavior.
  2. Block alignment, spacing, and typography feel cohesive and premium across mobile and desktop.
  3. Important sections gain premium framing that structures the page without heavy card UI.
  4. Dress code imagery fits the new premium visual language.
**Plans**: 2 plans

Plans:
- [x] 06-01: Establish premium background, layout rhythm, and border system for the main body
- [x] 06-02: Integrate refined section visuals, including dress code artwork and responsive polish

### Phase 7: RSVP Data Backbone
**Goal**: RSVP becomes operationally useful, easier to extend, and ready to feed the final page.
**Depends on**: Phase 6
**Requirements**: RSVP-03, RSVP-04, RSVP-05, DATA-01, DATA-02
**Success Criteria** (what must be TRUE):
  1. Form captures guest name and optional companion name cleanly.
  2. Attendance and decline paths both end in coherent copy.
  3. Responses are written into Google Sheets with a stable row contract.
  4. Adding future questions no longer requires rewriting the full submit flow.
**Plans**: 2 plans

Plans:
- [x] 07-01: Restructure RSVP data model and form branches for guest/companion/decline states
- [x] 07-02: Implement Google Sheets persistence plus setup and verification path

### Phase 8: Final Star Scene & Audio
**Goal**: RSVP completion ends in a memorable personalized finale with practical contacts and controllable music.
**Depends on**: Phase 7
**Requirements**: FINAL-01, FINAL-02, FINAL-03, FINAL-04, AUDIO-01, AUDIO-02
**Success Criteria** (what must be TRUE):
  1. Successful submit opens a dedicated final page.
  2. Current guest and optional companion appear as the brightest named stars.
  3. Additional stars scale with total questionnaire count without requiring live shared-name sync.
  4. Final page exposes useful contact actions and social links.
  5. Music behaves gracefully whether autoplay is allowed or blocked.
**Plans**: 2 plans

Plans:
- [x] 08-01: Separate RSVP completion into a dedicated finale scene with named stars, concise branch copy, countdown, and full contact actions
- [ ] 08-02: Add count-based ambient stars, finale-timed audio controls, and blocking multi-device QA

## Progress

**Execution Order:**
Current milestone phases execute in numeric order: 5 -> 6 -> 7 -> 8

| Phase | Plans Complete | Status | Completed |
|-------|----------------|--------|-----------|
| 5. Scroll Reliability & Page Flow | 2/2 | Complete | 05-01, 05-02 |
| 6. Premium Visual System | 2/2 | Complete | 06-01, 06-02 |
| 7. RSVP Data Backbone | 2/2 | Complete | 07-01, 07-02 |
| 8. Final Star Scene & Audio | 1/2 | In Progress | 08-01 |
