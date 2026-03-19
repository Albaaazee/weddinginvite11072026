---
phase: 03
slug: mobile-detail-stability
status: draft
nyquist_compliant: true
wave_0_complete: false
created: 2026-03-19
---

# Phase 03 — Validation Strategy

> Per-phase validation contract for feedback sampling during execution.

---

## Test Infrastructure

| Property | Value |
|----------|-------|
| **Framework** | other (browser smoke + `node --check` + grep) |
| **Config file** | none — static HTML/CSS/JS project |
| **Quick run command** | `node --check src/main.js && rg -n "continuation-inner|story-panel|media-panel|timing-panel|rsvp-form|location-route-button" styles.css index.html && rg -n "data-route-button|yandex.ru/maps" index.html src/main.js` |
| **Full suite command** | `TMPDIR=$(mktemp -d) && python3 -m http.server 8123 > "$TMPDIR/server.log" 2>&1 & SERVER_PID=$!; sleep 1; curl -I "http://127.0.0.1:8123/index.html?planet=left"; curl -I "http://127.0.0.1:8123/index.html?planet=right"; kill $SERVER_PID; wait $SERVER_PID 2>/dev/null; rm -rf "$TMPDIR"` |
| **Estimated runtime** | ~8 seconds |

---

## Sampling Rate

- **After every task commit:** Run `node --check src/main.js && rg -n "continuation-inner|story-panel|media-panel|timing-panel|rsvp-form|location-route-button" styles.css index.html && rg -n "data-route-button|yandex.ru/maps" index.html src/main.js`
- **After every plan wave:** Run `TMPDIR=$(mktemp -d) && python3 -m http.server 8123 > "$TMPDIR/server.log" 2>&1 & SERVER_PID=$!; sleep 1; curl -I "http://127.0.0.1:8123/index.html?planet=left"; curl -I "http://127.0.0.1:8123/index.html?planet=right"; kill $SERVER_PID; wait $SERVER_PID 2>/dev/null; rm -rf "$TMPDIR"`
- **Before `$gsd-verify-work`:** Full suite must be green
- **Max feedback latency:** 8 seconds

---

## Per-Task Verification Map

| Task ID | Plan | Wave | Requirement | Test Type | Automated Command | File Exists | Status |
|---------|------|------|-------------|-----------|-------------------|-------------|--------|
| 03-01-01 | 01 | 1 | INFO-01 | grep + syntax | `node --check src/main.js && rg -n "continuation-inner|section-header|story-panel|media-panel|timing-panel|rsvp-form" styles.css index.html` | ✅ | ⬜ pending |
| 03-01-02 | 01 | 1 | INFO-01 | grep | `rg -n "page-content \\.continuation-block p|continuation-title|location-address|rsvp-legend" styles.css` | ✅ | ⬜ pending |
| 03-01-03 | 01 | 1 | INFO-01 | smoke | `TMPDIR=$(mktemp -d) && python3 -m http.server 8123 > "$TMPDIR/server.log" 2>&1 & SERVER_PID=$!; sleep 1; curl -I "http://127.0.0.1:8123/index.html?planet=left"; kill $SERVER_PID; wait $SERVER_PID 2>/dev/null; rm -rf "$TMPDIR"` | ✅ | ⬜ pending |
| 03-02-01 | 02 | 2 | RSVP-02 | grep + syntax | `node --check src/main.js && rg -n "data-route-button|routeCoordinates|yandex.ru/maps|rtext=" index.html src/main.js` | ✅ | ⬜ pending |
| 03-02-02 | 02 | 2 | INFO-01 | smoke | `TMPDIR=$(mktemp -d) && python3 -m http.server 8123 > "$TMPDIR/server.log" 2>&1 & SERVER_PID=$!; sleep 1; curl -I "http://127.0.0.1:8123/index.html?planet=right"; kill $SERVER_PID; wait $SERVER_PID 2>/dev/null; rm -rf "$TMPDIR"` | ✅ | ⬜ pending |
| 03-02-03 | 02 | 2 | RSVP-02 | human | `open local invite on phone and verify route CTA + continuation readability for both guest branches` | ✅ | ⬜ pending |

*Status: ⬜ pending · ✅ green · ❌ red · ⚠️ flaky*

---

## Wave 0 Requirements

- Existing infrastructure covers all phase requirements.

---

## Manual-Only Verifications

| Behavior | Requirement | Why Manual | Test Instructions |
|----------|-------------|------------|-------------------|
| Continuation sections feel like one calm mobile story instead of detached cards | INFO-01 | Requires visual pacing judgment and perceived hierarchy testing | Open the invite on a phone, scroll from the hero into story/date/location/timing/dress code/RSVP, and confirm the page reads as one continuous landing with soft section boundaries |
| Text density feels airy and premium instead of cramped | INFO-01 | Readability and emotional tone cannot be fully asserted by grep | Check line length, spacing, and paragraph rhythm on phone widths in every informational section |
| `Как добраться` remains clear but non-aggressive | RSVP-02 / INFO-01 | CTA tone and discoverability are visual/behavioral | Confirm the route button is easy to notice and tap without visually dominating its section |
| RSVP remains readable and stable after panel-softening changes | INFO-01 | Requires real-device perception of spacing and focus states | Scroll to RSVP on a phone, inspect labels/fields/errors, and ensure the form still feels dependable and easy to read |

---

## Validation Sign-Off

- [x] All tasks have `<automated>` verify or Wave 0 dependencies
- [x] Sampling continuity: no 3 consecutive tasks without automated verify
- [x] Wave 0 covers all MISSING references
- [x] No watch-mode flags
- [x] Feedback latency < 8s
- [x] `nyquist_compliant: true` set in frontmatter

**Approval:** pending

---
