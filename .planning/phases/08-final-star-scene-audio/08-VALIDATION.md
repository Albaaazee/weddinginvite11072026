---
phase: 08
slug: final-star-scene-audio
status: in_progress
nyquist_compliant: true
wave_0_complete: true
created: 2026-03-20
---

# Phase 08 - Validation Strategy

> Per-phase validation contract for the post-submit finale and audio layer on a static site.

---

## Test Infrastructure

| Property | Value |
|----------|-------|
| **Framework** | other (HTML/JS grep + `node --check` + local browser smoke + manual phone QA) |
| **Config file** | none - static HTML/CSS/JS project |
| **Quick run command** | `rg -n "data-finale|renderFinale|submissionCount|tel:|t\\.me|instagram\\.com|audio|muted|play\\(" index.html src/main.js styles.css src && node --check src/main.js` |
| **Full suite command** | `TMPDIR=$(mktemp -d) && python3 -m http.server 8123 > "$TMPDIR/server.log" 2>&1 & SERVER_PID=$!; sleep 1; curl -I "http://127.0.0.1:8123/index.html?planet=left"; curl -I "http://127.0.0.1:8123/index.html?planet=right"; kill $SERVER_PID; wait $SERVER_PID 2>/dev/null; rm -rf "$TMPDIR"` |
| **Estimated runtime** | ~10 seconds plus manual phone/audio verification |

---

## Sampling Rate

- **After every task commit:** Run the quick command
- **After every plan wave:** Run the full suite command
- **Before `$gsd-verify-work`:** Final scene and audio paths must be manually checked on phone
- **Max feedback latency:** 10 seconds plus manual device checks

---

## Per-Task Verification Map

| Task ID | Plan | Wave | Requirement | Test Type | Automated Command | File Exists | Status |
|---------|------|------|-------------|-----------|-------------------|-------------|--------|
| 08-01-01 | 01 | 1 | FINAL-01 | grep | `rg -n "data-finale-screen|data-finale-stars|data-finale-heading|data-finale-body" index.html` | yes | green |
| 08-01-02 | 01 | 1 | FINAL-02, FINAL-04 | grep | `rg -n "renderFinale|guestName|companionName|tel:|t\\.me|instagram\\.com" src/main.js src styles.css index.html` | yes | green |
| 08-01-03 | 01 | 1 | FINAL-01, FINAL-02, FINAL-04 | syntax | `node --check src/main.js` | yes | green |
| 08-02-01 | 02 | 2 | FINAL-03, AUDIO-01, AUDIO-02 | grep | `rg -n "submissionCount|data-audio|audio\\.play|muted|autoplay" src/main.js src index.html styles.css .planning/phases/07-rsvp-data-backbone/07-SHEETS-SETUP.md` | yes | green |
| 08-02-02 | 02 | 2 | FINAL-03, AUDIO-01, AUDIO-02 | smoke | `curl -I "http://127.0.0.1:8123/index.html?planet=left" && curl -I "http://127.0.0.1:8123/index.html?planet=right"` | yes | green |
| 08-02-03 | 02 | 2 | FINAL-01, FINAL-02, FINAL-03, FINAL-04, AUDIO-01, AUDIO-02 | human | `submit a real RSVP on phone, confirm finale opens, verify contact actions, and test audio autoplay-blocked fallback` | yes | pending |

*Status: pending / green / red / flaky*

---

## Manual-Only Verifications

| Behavior | Requirement | Why Manual | Test Instructions |
|----------|-------------|------------|-------------------|
| Finale opens after successful submit | FINAL-01 | Needs real browser state transition | Submit RSVP and confirm the final page/state replaces the inline completion stop |
| Named stars match attendance and companion branch | FINAL-02 | Visual correctness and branch logic are easiest to assess live | Test attending alone, attending with companion, and decline flow |
| Ambient stars degrade gracefully if count is unavailable | FINAL-03 | Fallback experience is qualitative | Load the finale with and without aggregate count support and compare behavior |
| Audio remains usable when autoplay is blocked | AUDIO-01, AUDIO-02 | Browser policy differs across devices | Test on mobile Safari/Chrome and confirm visible play/mute path |

---

## Validation Sign-Off

- [x] All tasks have automated verify or an explicit blocking human checkpoint
- [x] Sampling continuity is preserved
- [x] Wave 0 covers all phase references
- [x] No watch-mode flags
- [x] `nyquist_compliant: true` set in frontmatter

**Approval:** pending real phone QA for finale transition, contact taps, and audio fallback
