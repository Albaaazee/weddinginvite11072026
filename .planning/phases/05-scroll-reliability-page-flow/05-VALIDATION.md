---
phase: 05
slug: scroll-reliability-page-flow
status: draft
nyquist_compliant: true
wave_0_complete: false
created: 2026-03-19
---

# Phase 05 - Validation Strategy

> Per-phase validation contract for feedback sampling during execution.

---

## Test Infrastructure

| Property | Value |
|----------|-------|
| **Framework** | other (browser smoke + `node --check` + grep + manual device QA) |
| **Config file** | none - static HTML/CSS/JS project |
| **Quick run command** | `node --check src/main.js && node --check src/core/orbit.js && node --check src/core/constellation.js && rg -n "scrollIntoView|window.scrollTo|getBoundingClientRect|initInviteOpen|planet--scroll-active|touch-action|overflow: hidden" src/main.js styles.css index.html` |
| **Full suite command** | `TMPDIR=$(mktemp -d) && python3 -m http.server 8123 > "$TMPDIR/server.log" 2>&1 & SERVER_PID=$!; sleep 1; curl -I "http://127.0.0.1:8123/index.html?planet=left"; curl -I "http://127.0.0.1:8123/index.html?planet=right"; kill $SERVER_PID; wait $SERVER_PID 2>/dev/null; rm -rf "$TMPDIR"` |
| **Estimated runtime** | ~10 seconds plus manual QA |

---

## Sampling Rate

- **After every task commit:** Run `node --check src/main.js && node --check src/core/orbit.js && node --check src/core/constellation.js && rg -n "scrollIntoView|window.scrollTo|getBoundingClientRect|initInviteOpen|planet--scroll-active|touch-action|overflow: hidden" src/main.js styles.css index.html`
- **After every plan wave:** Run `TMPDIR=$(mktemp -d) && python3 -m http.server 8123 > "$TMPDIR/server.log" 2>&1 & SERVER_PID=$!; sleep 1; curl -I "http://127.0.0.1:8123/index.html?planet=left"; curl -I "http://127.0.0.1:8123/index.html?planet=right"; kill $SERVER_PID; wait $SERVER_PID 2>/dev/null; rm -rf "$TMPDIR"`
- **Before `$gsd-verify-work`:** Full suite must be green and human device approval must be captured
- **Max feedback latency:** 10 seconds plus manual review

---

## Per-Task Verification Map

| Task ID | Plan | Wave | Requirement | Test Type | Automated Command | File Exists | Status |
|---------|------|------|-------------|-----------|-------------------|-------------|--------|
| 05-01-01 | 01 | 1 | FLOW-04 | syntax + grep | `node --check src/main.js && rg -n "window.scrollTo|getBoundingClientRect|initInviteOpen" src/main.js` | yes | pending |
| 05-01-02 | 01 | 1 | FLOW-05 | grep | `rg -n "planet--scroll-active|touch-action|hero-stage|overflow: hidden" styles.css index.html` | yes | pending |
| 05-01-03 | 01 | 1 | FLOW-04 | smoke | `TMPDIR=$(mktemp -d) && python3 -m http.server 8123 > "$TMPDIR/server.log" 2>&1 & SERVER_PID=$!; sleep 1; curl -I "http://127.0.0.1:8123/index.html?planet=left"; kill $SERVER_PID; wait $SERVER_PID 2>/dev/null; rm -rf "$TMPDIR"` | yes | pending |
| 05-02-01 | 02 | 2 | FLOW-04 | syntax + smoke | `node --check src/main.js && curl -I "http://127.0.0.1:8123/index.html?planet=right"` | yes | pending |
| 05-02-02 | 02 | 2 | FLOW-04, FLOW-05 | human | `open both guest branches on phone and desktop, test down-scroll, pause at bottom, then pull upward` | yes | pending |
| 05-02-03 | 02 | 2 | FLOW-04, FLOW-05 | grep + syntax | `node --check src/main.js && rg -n "window.scrollTo|planet--scroll-active|touch-action|data-open-target" src/main.js styles.css index.html` | yes | pending |

*Status: pending / green / red / flaky*

---

## Wave 0 Requirements

- Existing infrastructure covers all phase requirements.

---

## Manual-Only Verifications

| Behavior | Requirement | Why Manual | Test Instructions |
|----------|-------------|------------|-------------------|
| Hero handoff feels like one natural transition instead of a forced layer change | FLOW-05 | Requires device perception of timing and gesture ownership | Open the invite via the active planet and CTA on phone and desktop, then continue scrolling immediately |
| Mid-page scroll no longer feels magnetized | FLOW-04 | The reported bug is behavioral, not just structural | Scroll through the first several sections, reverse direction, and confirm there is no pause or dead pull |
| Bottom-of-page upward pull works after a short pause | FLOW-04 | This exact failure mode cannot be proven by grep | Reach the end of the page, wait briefly, then pull upward and verify the page responds immediately |
| Both guest branches behave the same way | FLOW-04 / FLOW-05 | Hero branch differences can alter the handoff feel | Repeat the full gesture check for both `?planet=left` and `?planet=right` |

---

## Validation Sign-Off

- [x] All tasks have automated verify or an explicit blocking human checkpoint
- [x] Sampling continuity: no 3 consecutive tasks without automated verify
- [x] Wave 0 covers all phase references
- [x] No watch-mode flags
- [x] Feedback latency stays under the phase target
- [x] `nyquist_compliant: true` set in frontmatter

**Approval:** pending

---
