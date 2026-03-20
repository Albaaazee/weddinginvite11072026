---
phase: 06
slug: premium-visual-system
status: approved
nyquist_compliant: true
wave_0_complete: true
created: 2026-03-19
---

# Phase 06 - Validation Strategy

> Per-phase validation contract for premium visual refresh without destabilizing the page.

---

## Test Infrastructure

| Property | Value |
|----------|-------|
| **Framework** | other (CSS/HTML grep + browser smoke + manual visual QA) |
| **Config file** | none - static HTML/CSS/JS project |
| **Quick run command** | `rg -n "\\.page|\\.page-content|\\.continuation-inner|\\.story-panel|\\.media-panel|\\.timing-panel|\\.rsvp-form|dresscode" styles.css index.html && node --check src/main.js` |
| **Full suite command** | `TMPDIR=$(mktemp -d) && python3 -m http.server 8123 > "$TMPDIR/server.log" 2>&1 & SERVER_PID=$!; sleep 1; curl -I "http://127.0.0.1:8123/index.html?planet=left"; curl -I "http://127.0.0.1:8123/index.html?planet=right"; kill $SERVER_PID; wait $SERVER_PID 2>/dev/null; rm -rf "$TMPDIR"` |
| **Estimated runtime** | ~10 seconds plus human visual review |

---

## Sampling Rate

- **After every task commit:** Run `rg -n "\\.page|\\.page-content|\\.continuation-inner|\\.story-panel|\\.media-panel|\\.timing-panel|\\.rsvp-form|dresscode" styles.css index.html && node --check src/main.js`
- **After every plan wave:** Run the full suite command
- **Before phase closure:** Human visual approval on phone and desktop is required
- **Max feedback latency:** 10 seconds plus review

---

## Per-Task Verification Map

| Task ID | Plan | Wave | Requirement | Test Type | Automated Command | File Exists | Status |
|---------|------|------|-------------|-----------|-------------------|-------------|--------|
| 06-01-01 | 01 | 1 | VISUAL-01 | grep | `rg -n "\\.page|\\.page-content|background|continuation-inner" styles.css` | yes | green |
| 06-01-02 | 01 | 1 | VISUAL-02 | grep | `rg -n "continuation-title|continuation-block p|section-header|story-panel|media-panel" styles.css` | yes | green |
| 06-01-03 | 01 | 1 | VISUAL-03 | grep | `rg -n "story-panel|timing-panel|media-panel|rsvp-form|border|box-shadow" styles.css` | yes | green |
| 06-02-01 | 02 | 2 | VISUAL-04 | grep | `rg -n "dresscode|dresscode-photo|dresscode-section" styles.css index.html` | yes | green |
| 06-02-02 | 02 | 2 | VISUAL-01, VISUAL-02, VISUAL-03, VISUAL-04 | human | `review phone and desktop appearance of the premium body and dress code section` | yes | green |
| 06-02-03 | 02 | 2 | VISUAL-01 through VISUAL-04 | smoke | `curl -I "http://127.0.0.1:8123/index.html?planet=left" && curl -I "http://127.0.0.1:8123/index.html?planet=right"` | yes | green |

*Status: pending / green / red / flaky*

---

## Manual-Only Verifications

| Behavior | Requirement | Why Manual | Test Instructions |
|----------|-------------|------------|-------------------|
| Middle sections feel premium without becoming noisy | VISUAL-01 / VISUAL-02 | This is aesthetic and proportional, not purely structural | Review the body on phone and desktop after scroll opens into the content |
| Borders feel expensive, not like heavy cards | VISUAL-03 | Requires qualitative judgment | Compare story, media, timing, and RSVP blocks for consistency and restraint |
| Dress code art feels integrated | VISUAL-04 | Depends on composition and framing, not only selector presence | Review the dress code section in sequence with the other media sections |

---

## Validation Sign-Off

- [x] All tasks have automated verify or an explicit blocking human checkpoint
- [x] Sampling continuity is preserved
- [x] Wave 0 covers all phase references
- [x] No watch-mode flags
- [x] `nyquist_compliant: true` set in frontmatter

**Approval:** approved

---
