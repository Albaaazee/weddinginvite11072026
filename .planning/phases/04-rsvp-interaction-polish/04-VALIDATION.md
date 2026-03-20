---
phase: 04
slug: rsvp-interaction-polish
status: draft
nyquist_compliant: true
wave_0_complete: false
created: 2026-03-19
---

# Phase 04 — Validation Strategy

> Per-phase validation contract for feedback sampling during execution.

---

## Test Infrastructure

| Property | Value |
|----------|-------|
| **Framework** | other (browser smoke + `node --check` + grep) |
| **Config file** | none — static HTML/CSS/JS project |
| **Quick run command** | `node --check src/main.js && rg -n "initRsvpForm|data-rsvp-form|data-error-for|companionName|attendance|hasCompanion|earlyArrival" src/main.js index.html && rg -n "rsvp-fieldset|rsvp-companion|rsvp-error|rsvp-status|rsvp-submit" styles.css` |
| **Full suite command** | `TMPDIR=$(mktemp -d) && python3 -m http.server 8123 > "$TMPDIR/server.log" 2>&1 & SERVER_PID=$!; sleep 1; curl -I "http://127.0.0.1:8123/index.html?planet=left"; curl -I "http://127.0.0.1:8123/index.html?planet=right"; kill $SERVER_PID; wait $SERVER_PID 2>/dev/null; rm -rf "$TMPDIR"` |
| **Estimated runtime** | ~8 seconds |

---

## Sampling Rate

- **After every task commit:** Run `node --check src/main.js && rg -n "initRsvpForm|data-rsvp-form|data-error-for|companionName|attendance|hasCompanion|earlyArrival" src/main.js index.html && rg -n "rsvp-fieldset|rsvp-companion|rsvp-error|rsvp-status|rsvp-submit" styles.css`
- **After every plan wave:** Run `TMPDIR=$(mktemp -d) && python3 -m http.server 8123 > "$TMPDIR/server.log" 2>&1 & SERVER_PID=$!; sleep 1; curl -I "http://127.0.0.1:8123/index.html?planet=left"; curl -I "http://127.0.0.1:8123/index.html?planet=right"; kill $SERVER_PID; wait $SERVER_PID 2>/dev/null; rm -rf "$TMPDIR"`
- **Before `$gsd-verify-work`:** Full suite must be green
- **Max feedback latency:** 8 seconds

---

## Per-Task Verification Map

| Task ID | Plan | Wave | Requirement | Test Type | Automated Command | File Exists | Status |
|---------|------|------|-------------|-----------|-------------------|-------------|--------|
| 04-01-01 | 01 | 1 | RSVP-01 | syntax + grep | `node --check src/main.js && rg -n "aria-invalid|data-rsvp-form|companionName|attendance|hasCompanion|earlyArrival" src/main.js index.html` | ✅ | ⬜ pending |
| 04-01-02 | 01 | 1 | RSVP-01 | grep | `rg -n "rsvp-fieldset(\\.is-invalid| \\.)|rsvp-companion|rsvp-error|rsvp-status|rsvp-input\\[aria-invalid" styles.css` | ✅ | ⬜ pending |
| 04-01-03 | 01 | 1 | RSVP-01 | smoke | `TMPDIR=$(mktemp -d) && python3 -m http.server 8123 > "$TMPDIR/server.log" 2>&1 & SERVER_PID=$!; sleep 1; curl -I "http://127.0.0.1:8123/index.html?planet=left"; kill $SERVER_PID; wait $SERVER_PID 2>/dev/null; rm -rf "$TMPDIR"` | ✅ | ⬜ pending |
| 04-02-01 | 02 | 2 | RSVP-01 | syntax + grep | `node --check src/main.js && rg -n "data-open-target|data-route-button|data-rsvp-form|initInviteOpen|initRouteButtons|initRsvpForm" src/main.js index.html` | ✅ | ⬜ pending |
| 04-02-02 | 02 | 2 | RSVP-01 | smoke | `TMPDIR=$(mktemp -d) && python3 -m http.server 8123 > "$TMPDIR/server.log" 2>&1 & SERVER_PID=$!; sleep 1; curl -I "http://127.0.0.1:8123/index.html?planet=right"; kill $SERVER_PID; wait $SERVER_PID 2>/dev/null; rm -rf "$TMPDIR"` | ✅ | ⬜ pending |
| 04-02-03 | 02 | 2 | RSVP-01 | human | `open both guest branches on phone and validate hero -> continuation -> route -> RSVP error/success flow` | ✅ | ⬜ pending |

*Status: ⬜ pending · ✅ green · ❌ red · ⚠️ flaky*

---

## Wave 0 Requirements

- Existing infrastructure covers all phase requirements.

---

## Manual-Only Verifications

| Behavior | Requirement | Why Manual | Test Instructions |
|----------|-------------|------------|-------------------|
| Invalid RSVP submit shows clear inline guidance without harsh visual noise | RSVP-01 | UX clarity and tone cannot be fully asserted with grep | Submit the RSVP form empty on a phone and confirm the user can immediately tell what needs fixing |
| Companion toggle reveals, requires, clears, and hides the companion field correctly | RSVP-01 | Conditional field behavior needs interactive testing | Switch companion from `Да` to `Нет` and back, check field visibility, requiredness, and stale error cleanup |
| Final invite flow still works in both guest branches | RSVP-01 | Full landing coherence depends on visual + behavioral interaction across sections | Open `?planet=left` and `?planet=right`, go from hero into continuation, test route CTA, then test RSVP error and success paths |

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
