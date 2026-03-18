# Requirements: Cosmic Wedding Invite

**Defined:** 2026-03-18
**Core Value:** Each guest should feel personally invited into the couple's cosmic story while immediately understanding when, where, and how to attend the wedding.

## v1 Requirements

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

- [ ] **INFO-01**: Date, location, dress code, and RSVP blocks stay readable and visually stable on mobile screens
- [ ] **RSVP-01**: RSVP form validates required answers and the conditional companion field client-side
- [ ] **RSVP-02**: Route action opens external navigation with the wedding destination prefilled

## v2 Requirements

### Personalization

- **GUEST-04**: Guest names and story variants load from structured guest data instead of placeholder text

### RSVP

- **RSVP-03**: RSVP responses persist to a backend instead of only logging locally

### Event Details

- **INFO-02**: Day schedule updates dynamically when the final wedding timing is ready

## Out of Scope

| Feature | Reason |
|---------|--------|
| Replacing planets, childhood photos, or cosmic artwork | Core art direction is already validated and must be preserved |
| Framework migration or rebuild with a package toolchain | Current milestone is front-end behavior polish, not platform migration |
| Admin dashboard / CMS / RSVP management panel | Not required to ship the polished invite experience |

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
| INFO-01 | Phase 3 | Pending |
| RSVP-02 | Phase 3 | Pending |
| RSVP-01 | Phase 4 | Pending |

**Coverage:**
- v1 requirements: 13 total
- Mapped to phases: 13
- Unmapped: 0 ✓

---
*Requirements defined: 2026-03-18*
*Last updated: 2026-03-18 after initial definition*
