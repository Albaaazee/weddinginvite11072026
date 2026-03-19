# Project Research Summary

**Project:** Cosmic Wedding Invite
**Domain:** Premium static wedding invite upgrade
**Researched:** 2026-03-19
**Confidence:** HIGH

## Executive Summary

The next milestone is best treated as a premium front-end upgrade on top of an already delivered static invite, not as a platform rewrite. Research and local code review both point to the same approach: keep the site in plain HTML/CSS/JS, fix scroll authority conflicts first, then layer in the new visual system, then add Google Sheets-backed RSVP persistence, and only after that build the final personalized star scene and audio polish.

The strongest technical recommendation is to use Google Apps Script as the public write endpoint for RSVP answers. It matches a static site well, writes directly into Google Sheets, and avoids the complexity of introducing a separate backend just to collect form data. The main risks are scroll conflicts caused by competing scripted and manual scrolling, over-heavy painterly visuals on phones, and final-page logic that waits too much on live backend data. All three are manageable if phase order stays disciplined.

- What type of product this is and how experts build it: a static, art-directed landing with small behavior modules and a lightweight form-write endpoint
- The recommended approach based on research: gesture-safe scroll fixes first, then restrained visual refresh, then a minimal write integration, then the experiential finale/audio layer
- Key risks and how to mitigate them: avoid competing scroll authorities, keep the Van Gogh-style treatment scoped to middle sections, and render the current guest locally on the final page even if aggregate data is delayed

## Key Findings

### Recommended Stack

This milestone does not need a framework or bundler change. The current static stack remains the right foundation, with Google Apps Script plus Google Sheets added as the smallest operational persistence layer, and native browser audio used for ambient music.

**Core technologies:**
- HTML/CSS/JavaScript: keep the invite lightweight and editable in-place
- Google Apps Script Web App: receive RSVP submissions and append them into a sheet
- Google Sheets: operational response store the couple can read immediately
- Native audio element controls: enough for one track plus mute/unmute behavior

### Expected Features

The table stakes are scroll reliability, persistent RSVP capture, clear outcome states, and music that never traps the guest. The differentiators are the Starry Night-inspired middle-section atmosphere, premium block framing, and a final emotional payoff screen with bright stars for the current guest and companion.

**Must have (table stakes):**
- Scroll continuity across hero handoff, mid-page sections, and page end
- Google Sheets persistence for RSVP answers
- Clear attending and cannot-attend outcomes
- Browser-safe music control

**Should have (competitive):**
- Starry Night-inspired background treatment on main sections
- Premium borders and alignment system
- Personalized final star scene after submit

**Defer (v2+):**
- Real shared star wall with many stored guest names
- Admin-configurable questionnaire editing

### Architecture Approach

Keep the current hero/orbit core intact, and add new feature modules around it: scroll-flow control, RSVP submission adapter, Sheets integration, finale renderer, and audio control. The final success scene should render from the just-submitted payload first, with aggregate star count treated as enhancement rather than a hard dependency.

**Major components:**
1. Scroll flow controller - remove page-lock behavior and conflicting smooth-scroll paths
2. Visual theme layer - background treatment, framing, spacing, and premium alignment
3. RSVP + Sheets integration - validate, submit, and persist normalized rows
4. Finale renderer - build the post-submit page from guest data and submission count
5. Audio control - progressive autoplay attempt plus mute/unmute UI

### Critical Pitfalls

1. **Competing scroll authorities** - scripted smooth scrolling plus hero constraints can create the reported magnetized pause; fix this before visual work
2. **Premium visuals that hurt performance** - painterly backgrounds and glows can easily become mobile jank; scope them carefully
3. **Weak Google Sheets contract** - ad-hoc form payloads become messy when new fields are added; normalize before append
4. **Finale tied too tightly to backend reads** - success should not wait on network data to feel complete
5. **Audio control fighting autoplay policy** - design music as progressive enhancement, not a guaranteed autoplay feature

## Implications for Roadmap

Based on research, suggested phase structure:

### Phase 5: Scroll Reliability & Page Flow
**Rationale:** Scroll bugs are already visible and will undermine every later improvement if left unresolved.
**Delivers:** Removal of blocked or magnetized scrolling and safer hero-to-page flow.
**Addresses:** FLOW-04, FLOW-05.
**Avoids:** Competing scroll authority pitfall.

### Phase 6: Premium Visual System
**Rationale:** Once the page moves reliably, visual polish can be evaluated honestly.
**Delivers:** Starry Night-inspired middle-section background, premium framing, dress code visual refresh, and stronger alignment.
**Uses:** Existing static stack and CSS-driven presentation updates.
**Implements:** Visual theme layer.

### Phase 7: RSVP Data Backbone
**Rationale:** Form structure and persistence should stabilize before the final page depends on submission data.
**Delivers:** Guest name capture, companion name path, decline branch messaging, and Google Sheets persistence.
**Uses:** Apps Script + Google Sheets integration.
**Implements:** RSVP controller and data contract.

### Phase 8: Final Star Scene & Audio
**Rationale:** The last experience should sit on top of working data and stable page structure.
**Delivers:** Personalized final page, bright current-guest stars, ambient star count, useful links, and music controls.
**Uses:** Submission result object plus optional aggregate count.
**Implements:** Finale renderer and audio controller.

### Phase Ordering Rationale

- Scroll comes first because it is already a blocking bug on iPhone and desktop.
- Visual work comes before the form finale so the whole middle-body language is settled before adding the last scene.
- Data persistence precedes the finale because the final scene depends on form outcomes and optional submission counts.
- Audio is grouped with the finale because both are experiential finishing layers that need the new page structure in place.

### Research Flags

Phases likely needing deeper research during planning:
- **Phase 6:** background sourcing and performance tuning for a painterly premium look
- **Phase 7:** exact Apps Script deployment guide, field schema, and failure handling
- **Phase 8:** browser autoplay edge cases and aggregate-count fallback strategy

Phases with standard patterns (skip research-phase):
- **Phase 5:** scroll and gesture debugging can proceed directly from local code and device QA

## Confidence Assessment

| Area | Confidence | Notes |
|------|------------|-------|
| Stack | HIGH | Based on official Google and MDN docs plus current codebase constraints |
| Features | HIGH | Directly grounded in user goals and well-understood invite patterns |
| Architecture | HIGH | Existing static structure already points to the recommended extension model |
| Pitfalls | HIGH | Supported by user-reported bugs, local code inspection, and official browser behavior docs |

**Overall confidence:** HIGH

### Gaps to Address

- Final background asset choice is still open; the user wants help reviewing high-quality Van Gogh-style options
- The music file is not chosen yet; implementation should prepare the control without hardcoding the final track until the file exists
- Google Sheet and Apps Script project do not exist yet; Phase 7 needs a short setup guide as part of delivery

- Background asset selection: handle during Phase 6 planning with explicit visual options
- Music asset choice: implement pluggable audio source handling in Phase 8
- Sheets setup: include setup + verification checklist in Phase 7

## Sources

### Primary (HIGH confidence)
- https://developers.google.com/apps-script/guides/web - Apps Script web apps
- https://developers.google.com/apps-script/reference/spreadsheet/spreadsheet-app#openById(String) - spreadsheet access
- https://developers.google.com/apps-script/reference/spreadsheet/sheet#appendrowrowcontents - row persistence
- https://developer.mozilla.org/en-US/docs/Web/Media/Guides/Autoplay - autoplay policies
- https://developer.mozilla.org/en-US/docs/Web/API/Element/scrollIntoView - scripted scroll behavior
- https://developer.mozilla.org/en-US/docs/Web/CSS/overscroll-behavior - scroll boundary handling

### Secondary (MEDIUM confidence)
- https://www.moma.org/collection/works/79802 - official reference for "The Starry Night" provenance and composition source

### Tertiary (LOW confidence)
- Local inference from current codebase structure in `index.html`, `styles.css`, and `src/main.js`

---
*Research completed: 2026-03-19*
*Ready for roadmap: yes*
