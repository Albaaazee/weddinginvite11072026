# Phase 7: RSVP Data Backbone - Research

**Researched:** 2026-03-20
**Domain:** Static-site RSVP normalization and Google Sheets persistence through Google Apps Script web apps
**Confidence:** HIGH

<user_constraints>
## User Constraints (from milestone context)

### Locked Decisions
- The site remains a static HTML/CSS/JS invite.
- Google Apps Script + Google Sheets is the preferred persistence path.
- The guest must enter their own name in the RSVP flow.
- The companion name is conditional, not always shown.
- The `не смогу прийти` branch must use softer copy, not an error-like outcome.
- The final page will later render from the current RSVP payload first, so this phase must create a stable contract for it.

### Claude's Discretion
- Exact client module split for RSVP submission
- Exact normalized payload and sheet row order
- Exact setup artifact format for the Apps Script side
- Exact location for the public endpoint configuration in the static site

### Deferred Ideas (OUT OF SCOPE)
- Final star scene rendering
- Shared multi-guest star reads
- Music autoplay and controls
- Reworking approved visual design beyond what is necessary for new form fields

</user_constraints>

<research_summary>
## Summary

Phase 7 should separate two concerns that are currently fused inside `initRsvpForm()`: local form validation and transport/persistence. The safest plan is to first normalize the RSVP data contract on the frontend, including guest name, companion branch, and decline-aware completion messaging, and only then attach Google Sheets persistence through a narrow Apps Script web app adapter.

Official Google Apps Script docs confirm that a web app can expose `doPost(e)` and receive POST body data through `e.postData.contents`, then return `TextOutput` for JSON responses. The same docs also note that some parameter names are reserved and should not be used (`c`, `sid`), which is a good reason to prefer a JSON body contract over ad-hoc query-style parameters. Spreadsheet docs confirm that `SpreadsheetApp.openById()` is the standard server-side access path and `Sheet.appendRow()` appends a row array to the bottom of the current data region.

**Primary recommendation:** keep Phase 7 split into two plans. `07-01` restructures the form into a stable normalized payload and branch-aware UX. `07-02` adds the Apps Script boundary, setup guide/template, and real persistence verification against a deployed Google Sheet.
</research_summary>

<architecture_patterns>
## Architecture Patterns

### Pattern 1: Normalized Submit Contract Before Network
Create one submission object from the form state before any fetch call is made. This keeps validation, decline logic, future finale rendering, and persistence on the same contract.

### Pattern 2: Thin Integration Boundary
Keep Apps Script transport in a narrow adapter function or module instead of mixing `fetch()` and row-shape details throughout the UI logic.

### Pattern 3: Server-Side Row Mapping
Let Apps Script decide the final `appendRow()` array order from a named payload. This prevents the browser and the spreadsheet from drifting apart as fields evolve.

### Anti-Patterns to Avoid
- Posting raw `FormData` directly to Sheets with no normalized schema
- Hardcoding spreadsheet column order in multiple browser-side locations
- Treating decline as just another success message without a distinct branch
- Waiting for Phase 8 to introduce guest-name capture even though Phase 7 already needs the data contract

</architecture_patterns>

<common_pitfalls>
## Common Pitfalls

### Pitfall 1: Public endpoint with no schema discipline
If the browser posts arbitrary fields, the spreadsheet quickly becomes inconsistent and fragile to change.

### Pitfall 2: Client UX and saved row drift apart
If the payload used for UI copy differs from the payload sent to Apps Script, later finale logic becomes harder to trust.

### Pitfall 3: Apps Script deployment confusion
Testing `/dev` URLs is useful during setup, but public invite submissions should rely on a proper web app deployment URL and explicit execution settings.

### Pitfall 4: Hidden field residue
Companion logic already exists; adding guest-name and decline branching must not leave stale validation or irrelevant values behind in the final payload.

</common_pitfalls>

## Validation Architecture

### Practical Test Strategy for This Repo
- Use grep and `node --check` to ensure the new name field, branch logic, and integration boundaries exist where expected.
- Verify payload normalization from the live browser-side handler before enabling the network layer.
- Require a real Google Sheets write test before closing the phase.
- Keep final-page work out of scope; Phase 7 ends at successful persistence plus coherent completion copy.

### Recommended Commands
- **Quick command:** `rg -n "guestName|companionName|attendance|hasCompanion|submittedAt|fetch\\(|Apps Script|Google Sheets" src/main.js index.html styles.css`
- **Full command:** `TMPDIR=$(mktemp -d) && python3 -m http.server 8123 > "$TMPDIR/server.log" 2>&1 & SERVER_PID=$!; sleep 1; curl -I "http://127.0.0.1:8123/index.html?planet=left"; curl -I "http://127.0.0.1:8123/index.html?planet=right"; kill $SERVER_PID; wait $SERVER_PID 2>/dev/null; rm -rf "$TMPDIR"`

### What Must Be Checked Manually
- Guest can complete the form with a coherent name + attendance flow
- Decline path feels intentional, not broken
- A live test submission actually writes the expected row into Google Sheets
- The same normalized data would be sufficient for the future final page

<sources>
## Sources

### Official sources
- `https://developers.google.com/apps-script/guides/web` — web apps, `doPost(e)`, deployment, permissions, reserved parameters
- `https://developers.google.com/apps-script/reference/spreadsheet/spreadsheet-app#openById(String)` — open spreadsheet by ID on the server side
- `https://developers.google.com/apps-script/reference/spreadsheet/sheet#appendrowrowcontents` — append normalized rows to a sheet
- `https://developers.google.com/apps-script/concepts/deployments` — head vs versioned deployments and deployment workflow

### Local sources
- `.planning/research/SUMMARY.md`
- `.planning/research/ARCHITECTURE.md`
- `.planning/research/PITFALLS.md`
- `.planning/phases/07-rsvp-data-backbone/07-CONTEXT.md`
- `index.html`
- `src/main.js`
- `styles.css`

</sources>

---

*Research completed: 2026-03-20*
*Ready for planning: yes*
