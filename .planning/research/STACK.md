# Stack Research

**Domain:** Premium static wedding invite upgrade
**Researched:** 2026-03-19
**Confidence:** HIGH

## Recommended Stack

### Core Technologies

| Technology | Version | Purpose | Why Recommended |
|------------|---------|---------|-----------------|
| HTML/CSS/JavaScript | Current browser platform | Keep the invite static, fast, and easy to ship | The project already works as a lightweight landing without a build step; the new milestone adds behavior, not a framework need |
| Google Apps Script Web App | Current Apps Script runtime | Receive RSVP submissions and proxy them into Google Sheets | This is the simplest backend-like path for a static site and matches the user's request for an easy Google Sheets workflow |
| Google Sheets | Current Google Workspace service | Persist RSVP answers in a shareable table | Gives the couple an immediately readable response log without building admin tooling |
| HTMLMediaElement audio controls | Current browser platform | Background music with mute/unmute | Native browser media support is enough for one ambient track and a small control surface |

### Supporting Libraries

| Library | Version | Purpose | When to Use |
|---------|---------|---------|-------------|
| None by default | n/a | Keep the current site dependency-free | Recommended for this milestone because the stack is already static and small |
| Google Apps Script `SpreadsheetApp` | Current | Open the target spreadsheet and append rows | Use inside the web app endpoint that receives RSVP payloads |
| Google Apps Script `ContentService` | Current | Return JSON responses from the web app | Use when the frontend needs a simple success/error contract |

### Development Tools

| Tool | Purpose | Notes |
|------|---------|-------|
| Browser DevTools remote inspection | Investigate iPhone scroll blocking and media behavior | Important for reproducing gesture conflicts and viewport issues |
| Manual phone QA | Verify scroll continuity, audio fallback, and finale flow | This milestone has multiple mobile-only behaviors that need live confirmation |
| Static HTTP server | Serve the invite locally during iteration | The current project already uses this workflow successfully |

## Installation

```bash
# Core
# No package install required for milestone v1.1

# External setup
# 1. Create a Google Sheet
# 2. Create an Apps Script project bound or standalone
# 3. Deploy as a web app and store the endpoint URL in the site config
```

## Alternatives Considered

| Recommended | Alternative | When to Use Alternative |
|-------------|-------------|-------------------------|
| Google Apps Script Web App | Netlify/Vercel serverless function | Use alternative only if the project later needs secrets, auth, or non-Google integrations |
| Native audio element | Third-party audio player library | Use alternative only if the product later needs playlists, waveform UI, or analytics |
| CSS/art-directed background treatment | Full-screen raster reproduction everywhere | Use alternative only if a high-quality licensed image is approved and performance stays acceptable on phones |

## What NOT to Use

| Avoid | Why | Use Instead |
|-------|-----|-------------|
| Framework migration during this milestone | Adds risk and delays while solving problems the current stack does not have | Keep static HTML/CSS/JS and add isolated modules |
| Direct browser writes to Google Sheets APIs with embedded credentials | Unsafe for public pages and harder to maintain | Route writes through Google Apps Script |
| Autoplay-only music with no mute or fallback | Browsers may block playback and guests need control | Use progressive enhancement with visible mute/unmute control |

## Stack Patterns by Variant

**If the finale only needs the current guest immediately after submit:**
- Render it from the successful form payload locally
- Because it avoids blocking the success experience on a second network fetch

**If later the couple wants all guests' named stars in shared view:**
- Add a read endpoint from Apps Script or a separate published data source
- Because the current milestone only needs count-based ambient stars plus the current guest highlight

## Version Compatibility

| Package A | Compatible With | Notes |
|-----------|-----------------|-------|
| `scrollIntoView()` options | Modern Safari / Chromium / Firefox | Behavior is broadly supported, but smooth scrolling can still feel conflicting when paired with scripted stage locks |
| HTMLMediaElement autoplay rules | Modern Safari / Chromium | Expect policy differences; design for blocked autoplay fallback |
| Apps Script Web Apps | Google Sheets via `SpreadsheetApp` | Natural pairing for append-only RSVP capture |

## Sources

- https://developers.google.com/apps-script/guides/web - Apps Script web app deployment model
- https://developers.google.com/apps-script/reference/spreadsheet/spreadsheet-app#openById(String) - opening spreadsheets by ID
- https://developers.google.com/apps-script/reference/spreadsheet/sheet#appendrowrowcontents - appending submission rows
- https://developer.mozilla.org/en-US/docs/Web/Media/Guides/Autoplay - autoplay policy constraints and fallback expectations
- https://developer.mozilla.org/en-US/docs/Web/API/Element/scrollIntoView - scroll orchestration behavior

---
*Stack research for: premium static wedding invite upgrade*
*Researched: 2026-03-19*
