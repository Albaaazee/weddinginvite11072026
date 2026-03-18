---
phase: 01
slug: hero-timeline-integrity
status: draft
nyquist_compliant: false
wave_0_complete: false
created: 2026-03-18
---

# Phase 01 — Validation Strategy

> Per-phase validation contract for feedback sampling during execution.

---

## Test Infrastructure

| Property | Value |
|----------|-------|
| **Framework** | other (browser smoke + `node --check`) |
| **Config file** | none — static HTML/CSS/JS project |
| **Quick run command** | `node --check src/main.js && node --check src/core/orbit.js && node --check src/core/constellation.js` |
| **Full suite command** | `TMPDIR=$(mktemp -d) && python3 -m http.server 8123 > \"$TMPDIR/server.log\" 2>&1 & SERVER_PID=$!; sleep 1; curl -I \"http://127.0.0.1:8123/index.html?planet=left\"; curl -I \"http://127.0.0.1:8123/index.html?planet=right\"; kill $SERVER_PID; wait $SERVER_PID 2>/dev/null; rm -rf \"$TMPDIR\"` |
| **Estimated runtime** | ~8 seconds |

---

## Sampling Rate

- **After every task commit:** Run `node --check src/main.js && node --check src/core/orbit.js && node --check src/core/constellation.js`
- **After every plan wave:** Run `TMPDIR=$(mktemp -d) && python3 -m http.server 8123 > \"$TMPDIR/server.log\" 2>&1 & SERVER_PID=$!; sleep 1; curl -I \"http://127.0.0.1:8123/index.html?planet=left\"; curl -I \"http://127.0.0.1:8123/index.html?planet=right\"; kill $SERVER_PID; wait $SERVER_PID 2>/dev/null; rm -rf \"$TMPDIR\"`
- **Before `$gsd-verify-work`:** Full suite must be green
- **Max feedback latency:** 8 seconds

---

## Per-Task Verification Map

| Task ID | Plan | Wave | Requirement | Test Type | Automated Command | File Exists | Status |
|---------|------|------|-------------|-----------|-------------------|-------------|--------|
| 01-01-01 | 01 | 1 | HERO-01 | syntax + grep | `node --check src/main.js && rg -n "memoryEnd|focusStart|heroTimeline" src/main.js` | ✅ | ⬜ pending |
| 01-01-02 | 01 | 1 | GUEST-02 | syntax + grep | `node --check src/main.js && rg -n "getGuestPlanetFromUrl|collapseToSinglePlanet\\(\\{ guestPlanet \\}\\)" src/main.js` | ✅ | ⬜ pending |
| 01-02-01 | 02 | 1 | HERO-02 | syntax + grep | `node --check src/core/orbit.js && rg -n "isMemorySequenceActive|playMemorySequence" src/core/orbit.js` | ✅ | ⬜ pending |
| 01-02-02 | 02 | 1 | HERO-03 | syntax + grep | `node --check src/core/orbit.js && rg -n "collapseToSinglePlanet|getSinglePlanetLayout" src/core/orbit.js` | ✅ | ⬜ pending |
| 01-03-01 | 03 | 2 | HERO-01 | smoke | `TMPDIR=$(mktemp -d) && python3 -m http.server 8123 > \"$TMPDIR/server.log\" 2>&1 & SERVER_PID=$!; sleep 1; curl -I \"http://127.0.0.1:8123/index.html?planet=left\"; kill $SERVER_PID; wait $SERVER_PID 2>/dev/null; rm -rf \"$TMPDIR\"` | ✅ | ⬜ pending |
| 01-03-02 | 03 | 2 | GUEST-02 | smoke | `TMPDIR=$(mktemp -d) && python3 -m http.server 8123 > \"$TMPDIR/server.log\" 2>&1 & SERVER_PID=$!; sleep 1; curl -I \"http://127.0.0.1:8123/index.html?planet=right\"; kill $SERVER_PID; wait $SERVER_PID 2>/dev/null; rm -rf \"$TMPDIR\"` | ✅ | ⬜ pending |

*Status: ⬜ pending · ✅ green · ❌ red · ⚠️ flaky*

---

## Wave 0 Requirements

- Existing infrastructure covers all phase requirements.

---

## Manual-Only Verifications

| Behavior | Requirement | Why Manual | Test Instructions |
|----------|-------------|------------|-------------------|
| Two large planets remain visible for the full memory scene | HERO-02 | Requires visual confirmation of scene timing | Open `index.html?planet=left` and verify both large planets are still on screen throughout the memory flip sequence |
| Secondary planet leaves only after memory completes | HERO-03 | Requires visual confirmation of transition feel | Watch the post-memory focus transition and confirm the secondary planet recedes only after the memory scene has fully resolved |
| `?planet=left|right` keeps the correct remaining planet | GUEST-02 | Final correctness is visual and branch-specific | Compare `?planet=left` and `?planet=right`; confirm the chosen branch is the only dominant large planet after memory |

---

## Validation Sign-Off

- [ ] All tasks have `<automated>` verify or Wave 0 dependencies
- [ ] Sampling continuity: no 3 consecutive tasks without automated verify
- [ ] Wave 0 covers all MISSING references
- [ ] No watch-mode flags
- [ ] Feedback latency < 8s
- [ ] `nyquist_compliant: true` set in frontmatter

**Approval:** pending
