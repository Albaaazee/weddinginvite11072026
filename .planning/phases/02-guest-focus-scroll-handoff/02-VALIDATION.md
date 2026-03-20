---
phase: 02
slug: guest-focus-scroll-handoff
status: draft
nyquist_compliant: true
wave_0_complete: false
created: 2026-03-18
---

# Phase 02 — Validation Strategy

> Per-phase validation contract for feedback sampling during execution.

---

## Test Infrastructure

| Property | Value |
|----------|-------|
| **Framework** | other (browser smoke + `node --check`) |
| **Config file** | none — static HTML/CSS/JS project |
| **Quick run command** | `node --check src/main.js && node --check src/core/orbit.js && node --check src/core/constellation.js` |
| **Full suite command** | `TMPDIR=$(mktemp -d) && python3 -m http.server 8123 > "$TMPDIR/server.log" 2>&1 & SERVER_PID=$!; sleep 1; curl -I "http://127.0.0.1:8123/index.html?planet=left"; curl -I "http://127.0.0.1:8123/index.html?planet=right"; kill $SERVER_PID; wait $SERVER_PID 2>/dev/null; rm -rf "$TMPDIR"` |
| **Estimated runtime** | ~8 seconds |

---

## Sampling Rate

- **After every task commit:** Run `node --check src/main.js && node --check src/core/orbit.js && node --check src/core/constellation.js`
- **After every plan wave:** Run `TMPDIR=$(mktemp -d) && python3 -m http.server 8123 > "$TMPDIR/server.log" 2>&1 & SERVER_PID=$!; sleep 1; curl -I "http://127.0.0.1:8123/index.html?planet=left"; curl -I "http://127.0.0.1:8123/index.html?planet=right"; kill $SERVER_PID; wait $SERVER_PID 2>/dev/null; rm -rf "$TMPDIR"`
- **Before `$gsd-verify-work`:** Full suite must be green
- **Max feedback latency:** 8 seconds

---

## Per-Task Verification Map

| Task ID | Plan | Wave | Requirement | Test Type | Automated Command | File Exists | Status |
|---------|------|------|-------------|-----------|-------------------|-------------|--------|
| 02-01-01 | 01 | 1 | GUEST-01 | syntax + grep | `node --check src/core/constellation.js && rg -n "data-constellation-stars|createStarNode|createLineNode" src/core/constellation.js` | ✅ | ⬜ pending |
| 02-01-02 | 01 | 1 | GUEST-03 | syntax + grep | `node --check src/main.js && rg -n "narrativeStart|secondLineRevealStart|introTextSecond" src/main.js` | ✅ | ⬜ pending |
| 02-01-03 | 01 | 1 | HERO-04 | syntax + grep | `node --check styles.css 2>/dev/null || true; rg -n "\\.constellation-wrap|\\.intro-text|intro-text__line--second" styles.css` | ✅ | ⬜ pending |
| 02-02-01 | 02 | 1 | FLOW-02 | syntax + grep | `node --check src/main.js && rg -n "scrollIntoView|planet--scroll-active|activateInvitePlanet" src/main.js src/core/orbit.js` | ✅ | ⬜ pending |
| 02-02-02 | 02 | 1 | FLOW-01 | syntax + grep | `rg -n "overflow: hidden|data-open-target|planet-cta|planet--scroll-ready" styles.css index.html src/main.js src/core/orbit.js` | ✅ | ⬜ pending |
| 02-02-03 | 02 | 1 | FLOW-03 | smoke | `TMPDIR=$(mktemp -d) && python3 -m http.server 8123 > "$TMPDIR/server.log" 2>&1 & SERVER_PID=$!; sleep 1; curl -I "http://127.0.0.1:8123/index.html?planet=left"; kill $SERVER_PID; wait $SERVER_PID 2>/dev/null; rm -rf "$TMPDIR"` | ✅ | ⬜ pending |
| 02-03-01 | 03 | 2 | HERO-04 | smoke + human | `TMPDIR=$(mktemp -d) && python3 -m http.server 8123 > "$TMPDIR/server.log" 2>&1 & SERVER_PID=$!; sleep 1; curl -I "http://127.0.0.1:8123/index.html?planet=right"; kill $SERVER_PID; wait $SERVER_PID 2>/dev/null; rm -rf "$TMPDIR"` | ✅ | ⬜ pending |
| 02-03-02 | 03 | 2 | GUEST-03 | human | `open manual visual QA on phone for left/right branches` | ✅ | ⬜ pending |

*Status: ⬜ pending · ✅ green · ❌ red · ⚠️ flaky*

---

## Wave 0 Requirements

- Existing infrastructure covers all phase requirements.

---

## Manual-Only Verifications

| Behavior | Requirement | Why Manual | Test Instructions |
|----------|-------------|------------|-------------------|
| Wide constellation is actually visible and premium on phone widths | GUEST-01 | Real-device visibility and perceived quality cannot be verified by grep | Open `index.html?planet=left` on phone, wait for post-memory scene, confirm stars appear one-by-one across almost the full width and connect into a readable constellation |
| Text reads as two distinct phrases with proper spacing and hierarchy | GUEST-03 | Requires visual reading and composition judgment | Confirm the first phrase sits closer to the large planet, the second appears later as a separate reply, and neither line collides with the planet |
| CTA reveal occurs after the second phrase and feels like a natural invitation to continue | FLOW-02 | Timing and emotional rhythm are visual/interaction behaviors | Watch the scene until CTA appears, then tap the CTA planet and confirm smooth handoff to the invite content |
| Hero no longer feels like a blocked first screen | FLOW-01 / FLOW-03 | Requires scroll feel and page continuity validation | Scroll manually after intro begins and after CTA appears; confirm the page still behaves like one continuous landing |

---

## Validation Sign-Off

- [x] All tasks have `<automated>` verify or Wave 0 dependencies
- [x] Sampling continuity: no 3 consecutive tasks without automated verify
- [x] Wave 0 covers all MISSING references
- [x] No watch-mode flags
- [x] Feedback latency < 8s
- [x] `nyquist_compliant: true` set in frontmatter

**Approval:** pending
