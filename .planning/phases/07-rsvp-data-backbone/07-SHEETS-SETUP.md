# Phase 7: Google Sheets / Apps Script Setup

**Goal:** connect the static RSVP form to Google Sheets through one Google Apps Script web app endpoint.

## 1. Create the target Google Sheet

1. Create a new Google Sheet for RSVP responses.
2. Name the first tab `RSVP`.
3. Put these headers in row 1, in this exact order:

```text
submittedAt
schemaVersion
guestPlanet
guestName
attendance
attendanceBranch
isAttending
hasCompanion
companionName
drinks
earlyArrival
note
userAgent
source
```

4. Copy the spreadsheet ID from the sheet URL.

Example:

```text
https://docs.google.com/spreadsheets/d/SPREADSHEET_ID/edit
```

## 2. Create the Apps Script project

1. Open [script.google.com](https://script.google.com/).
2. Create a new standalone Apps Script project.
3. Replace the default file contents with the script below.
4. Replace:
   - `PASTE_SPREADSHEET_ID_HERE`
   - `RSVP`

```javascript
const SPREADSHEET_ID = "PASTE_SPREADSHEET_ID_HERE";
const SHEET_NAME = "RSVP";

function jsonResponse(data) {
  return ContentService.createTextOutput(JSON.stringify(data)).setMimeType(ContentService.MimeType.JSON);
}

function normalizeRow(payload) {
  return [
    payload.submittedAt || new Date().toISOString(),
    payload.schemaVersion || "rsvp-v1",
    payload.guestPlanet || "",
    payload.guestName || "",
    payload.attendance || "",
    payload.attendanceBranch || "",
    Boolean(payload.isAttending),
    Boolean(payload.hasCompanion),
    payload.companionName || "",
    Array.isArray(payload.drinks) ? payload.drinks.join(", ") : "",
    payload.earlyArrival || "",
    payload.note || "",
    payload.userAgent || "",
    payload.source || "wedding-invite"
  ];
}

function validatePayload(payload) {
  if (!payload || typeof payload !== "object") {
    return "Payload is missing.";
  }

  if (!payload.guestName || String(payload.guestName).trim().length < 2) {
    return "Guest name is required.";
  }

  if (payload.attendance !== "yes" && payload.attendance !== "no") {
    return "Attendance value is invalid.";
  }

  if (payload.isAttending && payload.hasCompanion && String(payload.companionName || "").trim().length < 2) {
    return "Companion name is required when companion is enabled.";
  }

  return "";
}

function doPost(e) {
  try {
    const rawBody = e && e.postData && e.postData.contents ? e.postData.contents : "";
    const payload = JSON.parse(rawBody || "{}");
    payload.userAgent = payload.userAgent || "";

    const validationError = validatePayload(payload);
    if (validationError) {
      return jsonResponse({
        ok: false,
        error: validationError
      });
    }

    const sheet = SpreadsheetApp.openById(SPREADSHEET_ID).getSheetByName(SHEET_NAME);
    if (!sheet) {
      return jsonResponse({
        ok: false,
        error: "Sheet not found."
      });
    }

    sheet.appendRow(normalizeRow(payload));

    return jsonResponse({
      ok: true,
      rowAppended: true
    });
  } catch (error) {
    return jsonResponse({
      ok: false,
      error: error && error.message ? error.message : "Unknown server error"
    });
  }
}

function doGet() {
  try {
    const sheet = SpreadsheetApp.openById(SPREADSHEET_ID).getSheetByName(SHEET_NAME);
    if (!sheet) {
      return jsonResponse({
        ok: false,
        error: "Sheet not found."
      });
    }

    const lastRow = Math.max(1, sheet.getLastRow());
    const submissionCount = Math.max(0, lastRow - 1);

    return jsonResponse({
      ok: true,
      submissionCount
    });
  } catch (error) {
    return jsonResponse({
      ok: false,
      error: error && error.message ? error.message : "Unknown server error"
    });
  }
}
```

## 3. Deploy as a web app

Google Apps Script web apps require a `doPost(e)` or `doGet(e)` entrypoint and a web app deployment.

For this project:

1. Click `Deploy` → `New deployment`
2. Select `Web app`
3. Description: `Wedding RSVP endpoint`
4. Execute as: `Me`
5. Who has access: `Anyone`
6. Deploy
7. Copy the deployed `/exec` URL

Use the deployed `/exec` URL in the invite.

Notes:
- `/dev` is useful for owner testing
- `/exec` is the public URL for the live site

## 4. Wire the endpoint into the invite

Open [index.html](/Users/albaaazee/Desktop/wedding%20invite2/index.html) and set the `data-rsvp-endpoint` attribute on the RSVP form:

```html
<form class="rsvp-form" data-rsvp-form data-rsvp-endpoint="PASTE_EXEC_URL_HERE" novalidate>
```

## 5. Test the endpoint

### Browser test

1. Start the local site
2. Open the invite
3. Submit one `attendance = yes`
4. Submit one `attendance = no`
5. Confirm both show a success state in the browser

### Sheet test

Check that Google Sheets now receives rows with:

- guest name
- attendance value
- attendance branch
- companion state
- companion name when relevant
- drinks list
- early arrival choice
- note
- timestamp

## 6. Expected row behavior

### Attending guest

- `attendance`: `yes`
- `attendanceBranch`: `attending`
- `isAttending`: `TRUE`
- `hasCompanion`: `TRUE` or `FALSE`
- `earlyArrival`: preserved

### Declining guest

- `attendance`: `no`
- `attendanceBranch`: `declined`
- `isAttending`: `FALSE`
- `hasCompanion`: `FALSE`
- `companionName`: empty
- `drinks`: empty
- `earlyArrival`: empty

## 7. Important notes

- Keep using JSON POST bodies instead of query-string style field submission.
- The Apps Script web app guide notes that some parameter names are reserved by the system, including `c` and `sid`, so do not build the integration around arbitrary URL parameters.
- Keep row mapping centralized inside Apps Script. Do not duplicate spreadsheet column order in multiple frontend locations.

## 8. Ready-for-checkpoint definition

Phase 7 can pass the persistence checkpoint only when:

- the `/exec` endpoint is configured in `index.html`
- at least one real browser submission succeeds
- at least one real row is visible in Google Sheets
- both `attendance = yes` and `attendance = no` produce sane row data

## 9. Phase 8 count-read contract for ambient finale density

Phase 8 reads a tiny public summary from the same `/exec` URL to scale the ambient finale stars.

Use this exact Apps Script shape:

```javascript
function getSubmissionCount_() {
  const sheet = SpreadsheetApp.openById(SPREADSHEET_ID).getSheetByName(SHEET_NAME);
  if (!sheet) {
    return 1;
  }

  return Math.max(1, sheet.getLastRow() - 1);
}

function getAcceptedCount_() {
  const sheet = SpreadsheetApp.openById(SPREADSHEET_ID).getSheetByName(SHEET_NAME);
  if (!sheet) {
    return 0;
  }

  const rows = sheet.getDataRange().getValues().slice(1);
  return rows.reduce((count, row) => count + (String(row[4] || "") === "yes" ? 1 : 0), 0);
}

function doGet(e) {
  return ContentService.createTextOutput(JSON.stringify({ ok: true, submissionCount: getSubmissionCount_(), acceptedCount: getAcceptedCount_() })).setMimeType(ContentService.MimeType.JSON);
}
```

acceptedCount is supplemental only; the browser uses only submissionCount for FINAL-03 ambient density.

Notes:

- Keep the response tiny and public; it should expose only counts, not guest names.
- The frontend already falls back to a local `submissionCount = 1` if `doGet(e)` is unavailable or returns no valid `submissionCount`.
- If you update the Apps Script code, redeploy the same web app so the `/exec` URL serves both `doPost(e)` and `doGet(e)`.
