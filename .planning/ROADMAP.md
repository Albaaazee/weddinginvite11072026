# Roadmap: Cosmic Wedding Invite

## Overview

This roadmap turns the existing cosmic wedding invite into a polished, mobile-first experience without replacing its artistic system. The work starts by fixing hero scene timing and planet state transitions, then tightens guest focus and continuous scroll behavior, then stabilizes the informational sections on mobile, and finishes with RSVP/front-end QA so the invite feels coherent end-to-end.

## Phases

- [ ] **Phase 1: Hero Timeline Integrity** - Fix scene sequencing so the two-planet story behaves correctly through memory
- [ ] **Phase 2: Guest Focus & Scroll Handoff** - Make post-memory scenes readable, personal, and connected to the rest of the landing
- [ ] **Phase 3: Mobile Detail Stability** - Polish informational sections and navigation affordances for phone screens
- [ ] **Phase 4: RSVP Interaction Polish** - Finalize RSVP validation behavior and regression-proof the invite flow

## Phase Details

### Phase 1: Hero Timeline Integrity
**Goal**: The hero correctly tells the two-planets-to-one-planet story with clean timing and no premature disappearance.
**Depends on**: Nothing (first phase)
**Requirements**: HERO-01, HERO-02, HERO-03, GUEST-02
**Success Criteria** (what must be TRUE):
  1. Guest sees two large planets on the first screen and both animate as part of the opening orbit.
  2. Memory scene still contains both large planets for its full duration.
  3. Only after memory finishes does the secondary large planet leave the hero in a controlled, non-jarring way.
  4. `?planet=left|right` reliably chooses which planet remains after memory.
**Plans**: 3 plans

Plans:
- [x] 01-01: Audit and centralize hero state/timeline transitions
- [x] 01-02: Fix memory-state retention and post-memory single-planet collapse
- [ ] 01-03: Regression-test left/right guest paths and scene timing

### Phase 2: Guest Focus & Scroll Handoff
**Goal**: Post-memory hero scenes feel clear, personal, and connected to the rest of the page.
**Depends on**: Phase 1
**Requirements**: HERO-04, GUEST-01, GUEST-03, FLOW-01, FLOW-02, FLOW-03
**Success Criteria** (what must be TRUE):
  1. The remaining planet owns the composition after memory without colliding with text or guest UI.
  2. Guest star, guest name, and intro text read as part of one coherent scene on desktop and mobile.
  3. Hero no longer feels like a blocked layer; guests can scroll naturally or open the invite via the active affordance.
  4. Tapping the active planet or CTA smoothly hands off into the details section.
**Plans**: 3 plans

Plans:
- [x] 02-01: Rebalance post-memory hero composition and text hierarchy
- [x] 02-02: Wire active-planet / CTA handoff into continuous page scroll
- [ ] 02-03: Reduce visual noise and mobile friction in the guest-focus scene

### Phase 3: Mobile Detail Stability
**Goal**: The informational half of the invite remains polished, readable, and dependable on phones.
**Depends on**: Phase 2
**Requirements**: INFO-01, RSVP-02
**Success Criteria** (what must be TRUE):
  1. Date, location, dress code, and RSVP sections are readable on common phone widths without layout breaks.
  2. The route button consistently opens navigation with the correct destination.
  3. Page rhythm below the hero feels like one continuous landing rather than disconnected blocks.
**Plans**: 2 plans

Plans:
- [ ] 03-01: Tune spacing, text wrapping, and panel stability for mobile detail sections
- [ ] 03-02: Verify route and event-detail behaviors across guest flows

### Phase 4: RSVP Interaction Polish
**Goal**: RSVP interaction feels complete for the current front-end-only milestone and the whole invite passes regression checks.
**Depends on**: Phase 3
**Requirements**: RSVP-01
**Success Criteria** (what must be TRUE):
  1. RSVP form blocks incomplete submissions and shows clear inline guidance.
  2. Companion logic behaves correctly when toggled on and off.
  3. Full landing flow works without regressions after hero and mobile changes.
**Plans**: 2 plans

Plans:
- [ ] 04-01: Harden RSVP validation and conditional-field behavior
- [ ] 04-02: Run final invite-flow QA across hero, content, and RSVP

## Progress

**Execution Order:**
Phases execute in numeric order: 1 → 2 → 3 → 4

| Phase | Plans Complete | Status | Completed |
|-------|----------------|--------|-----------|
| 1. Hero Timeline Integrity | 2/3 | In Progress | 01-01, 01-02 |
| 2. Guest Focus & Scroll Handoff | 2/3 | In Progress | 02-01, 02-02 |
| 3. Mobile Detail Stability | 0/2 | Not started | - |
| 4. RSVP Interaction Polish | 0/2 | Not started | - |
