---
phase: 07
slug: rsvp-data-backbone
status: complete
nyquist_compliant: true
wave_0_complete: true
created: 2026-03-20
---

# Phase 07 - Validation Strategy

> Per-phase validation contract for RSVP normalization and Google Sheets persistence on a static site.

---

## Test Infrastructure

| Property | Value |
|----------|-------|
| **Framework** | other (HTML/JS grep + `node --check` + browser smoke + manual Google Sheets verification) |
| **Config file** | none - static HTML/CSS/JS project |
| **Quick run command** | `rg -n "guestName|companionName|attendance|hasCompanion|submittedAt|fetch\\(|Google Sheets|Apps Script" src/main.js index.html styles.css && node --check src/main.js` |
| **Full suite command** | `TMPDIR=$(mktemp -d) && python3 -m http.server 8123 > "$TMPDIR/server.log" 2>&1 & SERVER_PID=$!; sleep 1; curl -I "http://127.0.0.1:8123/index.html?planet=left"; curl -I "http://127.0.0.1:8123/index.html?planet=right"; kill $SERVER_PID; wait $SERVER_PID 2>/dev/null; rm -rf "$TMPDIR"` |
| **Estimated runtime** | ~10 seconds plus real Apps Script / Google Sheets verification |

---

## Sampling Rate

- **After every task commit:** Run the quick command
- **After every plan wave:** Run the full suite command
- **Before phase closure:** Verify at least one real submission writes a correct row to Google Sheets
- **Max feedback latency:** 10 seconds plus external setup

---

## Per-Task Verification Map

| Task ID | Plan | Wave | Requirement | Test Type | Automated Command | File Exists | Status |
|---------|------|------|-------------|-----------|-------------------|-------------|--------|
| 07-01-01 | 01 | 1 | RSVP-03 | grep | `rg -n "guestName|name=\\\"guestName\\\"|rsvp-error-guestName" index.html src/main.js` | yes | green |
| 07-01-02 | 01 | 1 | RSVP-04, RSVP-05, DATA-02 | grep | `rg -n "companionName|attendance|decline|payload|submittedAt" src/main.js index.html` | yes | green |
| 07-01-03 | 01 | 1 | RSVP-03, RSVP-04, RSVP-05 | syntax | `node --check src/main.js` | yes | green |
| 07-02-01 | 02 | 2 | DATA-01 | grep | `rg -n "fetch\\(|Apps Script|SpreadsheetApp|appendRow|openById|endpoint" src main.js index.html .planning/phases/07-rsvp-data-backbone` | yes | green |
| 07-02-02 | 02 | 2 | DATA-01, DATA-02 | smoke | `curl -I "http://127.0.0.1:8123/index.html?planet=left" && curl -I "http://127.0.0.1:8123/index.html?planet=right"` | yes | green |
| 07-02-03 | 02 | 2 | DATA-01 | human | `submit a real RSVP to the deployed Apps Script endpoint and verify a correct row appears in Google Sheets` | yes | green |

*Status: pending / green / red / flaky*

---

## Manual-Only Verifications

| Behavior | Requirement | Why Manual | Test Instructions |
|----------|-------------|------------|-------------------|
| Decline path feels intentional and soft | RSVP-05 | Tone and branch behavior are qualitative | Submit with `attendance = no` and verify the completion state copy |
| Companion flow remains clean | RSVP-04 | Hidden-field residue is easiest to catch live | Toggle companion yes/no before submit and verify final payload/result |
| Google Sheet row is correct | DATA-01 | Real external write is required | Submit a test response and confirm the exact row order and values in the sheet |

---

## Validation Sign-Off

- [x] All tasks have automated verify or an explicit blocking human checkpoint
- [x] Sampling continuity is preserved
- [x] Wave 0 covers all phase references
- [x] No watch-mode flags
- [x] `nyquist_compliant: true` set in frontmatter

**Approval:** passed - real Apps Script writes verified for both attendance branches on 2026-03-19

---
