# Requirements: Cosmic Wedding Invite

**Defined:** 2026-03-18
**Core Value:** Each guest should feel personally invited into the couple's cosmic story while immediately understanding when, where, and how to attend the wedding.

## v1.0 Requirements

### Hero Narrative

- [x] **HERO-01**: Guest sees two large planets on the first screen and both participate in the opening orbit sequence
- [x] **HERO-02**: Memory scene keeps both large planets visible until the memory sequence fully finishes
- [x] **HERO-03**: Secondary large planet leaves the hero only after memory and does so through a smooth scripted transition
- [x] **HERO-04**: Remaining post-memory planet stays compositionally dominant without covering intro text, guest UI, or CTA

### Guest Personalization

- [x] **GUEST-01**: Named guest star and guest name feel integrated into the planetary system instead of appearing as disconnected overlays
- [x] **GUEST-02**: `?planet=left|right` determines which planetary storyline remains after the memory scene
- [x] **GUEST-03**: Intro copy, guest name, and invite CTA remain readable over the animated background on phone widths

### Scroll & Flow

- [x] **FLOW-01**: Hero never behaves like a locked or isolated first screen; the landing scrolls naturally as one page
- [x] **FLOW-02**: Guest can open the invitation by tapping the active planet or CTA and be scrolled smoothly to the details section
- [x] **FLOW-03**: No overflow or scene state blocks manual downward scrolling after the intro begins or ends

### Event & RSVP

- [x] **INFO-01**: Date, location, dress code, and RSVP blocks stay readable and visually stable on mobile screens
- [x] **RSVP-01**: RSVP form validates required answers and the conditional companion field client-side
- [x] **RSVP-02**: Route action opens external navigation with the wedding destination prefilled

## v1.1 Requirements

### Scroll & Flow

- [ ] **FLOW-04**: Guests can drag and scroll both upward and downward between sections and near the page end without temporary locking, magnetized snapping, or "pause then resume" behavior on iPhone and desktop
- [ ] **FLOW-05**: Invite-opening and section handoff logic avoid conflicting scripted scroll while manual guest gestures are active

### Visual System

- [ ] **VISUAL-01**: Main content sections use a Starry Night-inspired premium background treatment while the first and last animated slides keep their own dedicated visual scenes
- [ ] **VISUAL-02**: Main content spacing, typography, and alignment feel clean, restrained, and premium on mobile and desktop
- [ ] **VISUAL-03**: Detail blocks use premium border treatments that add structure without feeling like heavy UI cards
- [ ] **VISUAL-04**: Dress code uses replacement artwork that matches the upgraded visual language and remains responsive

### RSVP & Data

- [ ] **RSVP-03**: RSVP collects the guest's name before submission so the completion state can personalize itself
- [ ] **RSVP-04**: If the guest attends with a companion, RSVP collects and validates the companion name for both storage and finale rendering
- [ ] **RSVP-05**: If the guest selects "не смогу прийти", the completion state uses softer decline-specific copy instead of the attending success message
- [ ] **DATA-01**: RSVP answers persist to Google Sheets through a simple maintainable public integration
- [ ] **DATA-02**: RSVP submission schema can accept additional questions later without rewriting the full submit pipeline

### Finale & Contact

- [ ] **FINAL-01**: After successful form submission, the site opens a dedicated final page instead of stopping at inline status text
- [ ] **FINAL-02**: The final page shows the current guest and optional companion as the brightest named stars
- [ ] **FINAL-03**: The final page shows additional ambient stars based on the number of submitted questionnaires without requiring full real-time multi-name sync in v1.1
- [ ] **FINAL-04**: The final page includes actionable contact links for phones plus Telegram and Instagram

### Audio

- [ ] **AUDIO-01**: The site attempts background music playback in a browser-safe way and gives guests a small mute/unmute control
- [ ] **AUDIO-02**: If autoplay is blocked, guests still see a clear way to start or silence music without disrupting the main invite flow

## Future Requirements

### Personalization

- [ ] **FINAL-05**: Final page can read and render stored guest names from shared backend data, not only the current submission

### RSVP Evolution

- [ ] **RSVP-06**: Additional questionnaire fields can be added from a simpler content/config layer instead of code edits in multiple files

### Event Details

- [ ] **INFO-02**: Day schedule updates dynamically when the final wedding timing is ready

### Operations

- [ ] **DATA-03**: Couple can review RSVP responses through a friendlier operational layer than raw spreadsheet rows if needed later

## Out of Scope

| Feature | Reason |
|---------|--------|
| Replacing planets, childhood photos, or the core cosmic metaphor | Core art direction is already validated and must be preserved |
| Applying the new painterly background to the first or last animated slides | Those slides are dedicated animation scenes and intentionally excluded by the user |
| Framework migration or rebuild with a package toolchain | Current milestone is still a static-site upgrade, not a platform migration |
| Admin dashboard / CMS / full RSVP management panel | Not required to ship the upgraded invite experience |
| Real-time shared star wall that renders all guest names from live backend state | Too complex for the first Google Sheets-backed release; count-based ambience is enough now |

## Traceability

| Requirement | Phase | Status |
|-------------|-------|--------|
| HERO-01 | Phase 1 | Complete |
| HERO-02 | Phase 1 | Complete |
| HERO-03 | Phase 1 | Complete |
| GUEST-02 | Phase 1 | Complete |
| HERO-04 | Phase 2 | Complete |
| GUEST-01 | Phase 2 | Complete |
| GUEST-03 | Phase 2 | Complete |
| FLOW-01 | Phase 2 | Complete |
| FLOW-02 | Phase 2 | Complete |
| FLOW-03 | Phase 2 | Complete |
| INFO-01 | Phase 3 | Complete |
| RSVP-02 | Phase 3 | Complete |
| RSVP-01 | Phase 4 | Complete |
| FLOW-04 | Phase 5 | Planned |
| FLOW-05 | Phase 5 | Planned |
| VISUAL-01 | Phase 6 | Planned |
| VISUAL-02 | Phase 6 | Planned |
| VISUAL-03 | Phase 6 | Planned |
| VISUAL-04 | Phase 6 | Planned |
| RSVP-03 | Phase 7 | Planned |
| RSVP-04 | Phase 7 | Planned |
| RSVP-05 | Phase 7 | Planned |
| DATA-01 | Phase 7 | Planned |
| DATA-02 | Phase 7 | Planned |
| FINAL-01 | Phase 8 | Planned |
| FINAL-02 | Phase 8 | Planned |
| FINAL-03 | Phase 8 | Planned |
| FINAL-04 | Phase 8 | Planned |
| AUDIO-01 | Phase 8 | Planned |
| AUDIO-02 | Phase 8 | Planned |

**Coverage:**
- Completed requirements from v1.0: 13 total
- Active requirements in v1.1: 17 total
- Mapped to phases: 30
- Unmapped: 0 ✓

---
*Requirements defined: 2026-03-18*
*Last updated: 2026-03-19 after milestone v1.1 definition*
