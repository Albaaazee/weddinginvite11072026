# Phase 8: Final Star Scene & Audio - Research

**Researched:** 2026-03-20
**Domain:** Static-site finale rendering, ambient star scaling, and browser-safe audio playback
**Confidence:** HIGH

<user_constraints>
## User Constraints (from milestone context)

### Locked Decisions
- The invite remains a static HTML/CSS/JS experience.
- The finale must build on the live RSVP payload and verified Google Sheets persistence from Phase 7.
- The current guest and optional companion should be the brightest named stars.
- Aggregate ambience should be count-based, not a full shared-name wall.
- Music must never make the invite feel broken if autoplay is blocked.
- The visual language should stay premium and cosmic, not turn into a generic success modal.

### Claude's Discretion
- Exact DOM and module split for final scene and audio controls
- Exact count-fetch enhancement contract
- Exact contact-card treatment and attendance-aware copywriting
- Exact fallback when audio file or aggregate count is unavailable

### Deferred Ideas (OUT OF SCOPE)
- Live multi-name star wall
- Admin editing for finale copy or music settings
- Multi-track audio system

</user_constraints>

<research_summary>
## Summary

Phase 8 should render the finale immediately from the just-submitted RSVP payload, then layer optional enhancements on top. The local payload is already trustworthy enough after Phase 7, so the final scene should never wait on a backend read before showing the guest's named stars and attendance-aware copy.

For aggregate ambience, the safest approach is to treat submission count as progressive enhancement. The static site can ask the Apps Script endpoint for a small `submissionCount` summary via `doGet(e)` or a similarly narrow read contract, but the final scene must still render if that count is unavailable.

For music, browser autoplay restrictions mean the implementation should attempt playback only as enhancement and then expose an explicit play/mute control if the browser blocks or pauses audible playback. The control must stay understandable even when no audio starts automatically.
</research_summary>

<architecture_patterns>
## Architecture Patterns

### Pattern 1: Immediate Local Finale Rendering
Render the final scene from the Phase 7 payload already in memory. This guarantees that the guest sees a complete finish state even if the network is slow or the aggregate count enhancement fails.

### Pattern 2: Optional Aggregate Count Enhancement
Use a small read boundary for total RSVP count, but keep it additive. A missing or failing count should reduce ambient star density only; it should never block the main guest/companion stars or copy.

### Pattern 3: Progressive Audio Control
Treat autoplay success as a bonus, not a requirement. The UI should show a clear playback control state whether the browser starts audio automatically, blocks it, or the asset is still unset.

### Recommended Code Split
- `src/features/finale.js` — final scene rendering, star generation, attendance-aware copy, contact-link hydration
- `src/features/audio.js` — audio element state, autoplay attempt, mute/play toggle, blocked-state messaging
- `src/main.js` — wire existing RSVP submit success into the finale and initialize count/audio enhancements

</architecture_patterns>

<common_pitfalls>
## Common Pitfalls

### Pitfall 1: Waiting on Backend Data Before Showing the Finale
If the final page waits on a read from Google Sheets before rendering anything meaningful, the guest may experience a blank or delayed success state.

### Pitfall 2: Heavy Star Rendering on Mobile
An over-ambitious starfield with too many animated nodes, filters, or layout recalculations can turn the emotional finale into mobile jank.

### Pitfall 3: Audio UI That Assumes Autoplay Worked
If the UI only makes sense after `audio.play()` resolves, blocked-autoplay browsers will make the feature look broken.

### Pitfall 4: Contact Actions Stored as Dead Copy
Contact info that is visually present but not wired as `tel:` / Telegram / Instagram actions fails the most practical part of the final page.

</common_pitfalls>

## Validation Architecture

### Practical Test Strategy for This Repo
- Verify final scene hooks, renderer functions, contact links, and audio controls with grep and `node --check`.
- Keep a local HTTP smoke test so the static invite still serves correctly after final-page changes.
- Require manual phone QA for submit → finale transition, decline branch, companion branch, and autoplay-blocked behavior.
- If aggregate count enhancement is added, verify it gracefully falls back when the endpoint does not provide count data.

### Recommended Commands
- **Quick command:** `rg -n "data-finale|renderFinale|submissionCount|tel:|t\\.me|instagram\\.com|audio|muted|play\\(" index.html src/main.js styles.css src`
- **Full command:** `TMPDIR=$(mktemp -d) && python3 -m http.server 8123 > "$TMPDIR/server.log" 2>&1 & SERVER_PID=$!; sleep 1; curl -I "http://127.0.0.1:8123/index.html?planet=left"; curl -I "http://127.0.0.1:8123/index.html?planet=right"; kill $SERVER_PID; wait $SERVER_PID 2>/dev/null; rm -rf "$TMPDIR"`

### What Must Be Checked Manually
- A successful RSVP opens a dedicated final page/state instead of stopping at inline status text.
- Attendance and decline payloads produce the right copy and star composition.
- Companion flow shows a second bright named star only when the payload includes a companion.
- Contact links open the right action targets.
- Audio control remains understandable both when autoplay succeeds and when it is blocked.

<sources>
## Sources

### Official / primary
- `https://developer.mozilla.org/en-US/docs/Web/Media/Guides/Autoplay` — autoplay restrictions and fallback expectations
- `https://developer.mozilla.org/en-US/docs/Web/API/HTMLMediaElement/play` — `play()` promise and blocked playback handling
- `https://developers.google.com/apps-script/guides/web` — Apps Script `doGet(e)` / `doPost(e)` web-app behavior

### Local
- `.planning/research/SUMMARY.md`
- `.planning/research/ARCHITECTURE.md`
- `.planning/research/PITFALLS.md`
- `.planning/research/STACK.md`
- `.planning/phases/07-rsvp-data-backbone/07-01-SUMMARY.md`
- `.planning/phases/07-rsvp-data-backbone/07-02-SUMMARY.md`
- `index.html`
- `src/main.js`
- `styles.css`

</sources>

---

*Research completed: 2026-03-20*
*Ready for planning: yes*
