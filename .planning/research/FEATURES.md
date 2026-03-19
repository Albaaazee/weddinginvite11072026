# Feature Research

**Domain:** Premium static wedding invite upgrade
**Researched:** 2026-03-19
**Confidence:** HIGH

## Feature Landscape

### Table Stakes (Users Expect These)

| Feature | Why Expected | Complexity | Notes |
|---------|--------------|------------|-------|
| Continuous, non-blocking scroll | Guests expect a wedding landing to scroll naturally without freezing or snapping unexpectedly | MEDIUM | This is the user's top bug and should be fixed before any visual refresh |
| Reliable RSVP persistence | The couple expects answers to be saved, not only shown locally | MEDIUM | Google Sheets is sufficient for this milestone |
| Clear response states | Guests need understandable outcomes for "attending" and "cannot attend" | LOW | Text can branch without redesigning the whole form |
| Mobile-safe media controls | Ambient audio must never trap or confuse the guest | LOW | Control must be small, discoverable, and optional |

### Differentiators (Competitive Advantage)

| Feature | Value Proposition | Complexity | Notes |
|---------|-------------------|------------|-------|
| Starry Night-inspired premium background | Gives the invite a stronger authored atmosphere beyond a generic wedding landing | MEDIUM | User wants this on main sections only, excluding first and last animated slides |
| Premium framing and alignment system | Makes the experience feel expensive, restrained, and intentional | MEDIUM | Needs spacing, border language, and content rhythm to move together |
| Final star scene with guest and companion names | Turns RSVP completion into a memorable emotional payoff | MEDIUM | Current guest stars can be rendered immediately from form data |
| Ambient stars scaled by total submissions | Gives the finale a sense of living participation without full real-time sync | MEDIUM | Count can come from the backend while names stay local for the current guest |

### Anti-Features (Commonly Requested, Often Problematic)

| Feature | Why Requested | Why Problematic | Alternative |
|---------|---------------|-----------------|-------------|
| Real-time multi-user star wall in v1.1 | Sounds magical and social | Adds read-sync, conflict, and caching complexity to a static site | Use count-based ambient stars now and defer full shared star data |
| Heavy global image repaint and parallax everywhere | Feels visually rich on paper | Can worsen scroll jank on iPhone and make premium design feel noisy | Use selective background treatment and restrained motion |
| Full RSVP admin system | Feels complete | Too much scope for the current milestone | Use Google Sheets as the first operational backend |

## Feature Dependencies

```text
Scroll stability -> premium visual refresh -> final page polish
Google Sheets persistence -> submission count for ambient stars
Guest name + companion name capture -> bright named stars on final page
Audio control -> safe autoplay fallback
```

### Dependency Notes

- **Scroll stability enables premium visual refresh:** visual polish will not read as premium if the page still sticks during scroll.
- **Google Sheets persistence supports ambient star count:** the final page needs a trusted submissions count if it is going to represent total responses.
- **Name capture drives bright named stars:** the finale cannot personalize itself unless the form explicitly collects names.
- **Audio depends on safe autoplay fallback:** browser policy means music must be designed as progressive enhancement.

## MVP Definition

### Launch With (v1.1)

- [ ] Scroll bug fixed across hero handoff, mid-page sections, and page end
- [ ] Premium content background and border system for the main site body
- [ ] Google Sheets RSVP saving with guest and companion names
- [ ] Final page after submit with bright current-guest stars and useful contacts
- [ ] Background music with mute/unmute and blocked-autoplay fallback

### Add After Validation (v1.1.x)

- [ ] Extra questionnaire questions once the base submission schema is stable
- [ ] Improved finale data readback if the couple wants live aggregate metadata beyond a simple count

### Future Consideration (v2+)

- [ ] Shared final page showing real stored names for many guests, not only the current submission
- [ ] Admin editing for questions, copy, and music without code edits

## Feature Prioritization Matrix

| Feature | User Value | Implementation Cost | Priority |
|---------|------------|---------------------|----------|
| Scroll lock fix | HIGH | MEDIUM | P1 |
| Premium layout and background refresh | HIGH | MEDIUM | P1 |
| Google Sheets persistence | HIGH | MEDIUM | P1 |
| Final RSVP success page | HIGH | MEDIUM | P1 |
| Audio with mute control | MEDIUM | LOW | P1 |
| Extra questionnaire questions | MEDIUM | MEDIUM | P2 |
| Shared multi-name star wall | MEDIUM | HIGH | P3 |

## Competitor Feature Analysis

| Feature | Competitor A | Competitor B | Our Approach |
|---------|--------------|--------------|--------------|
| RSVP persistence | Wedding platforms use hosted forms and dashboards | Generic invite sites use simple email/form capture | Keep the public site static but save to Google Sheets |
| Final confirmation state | Most sites stop at a flat thank-you message | Some use static confirmation screens | Use a themed animated finale tied to submitted names |
| Visual background | Many sites use standard photos or muted textures | Artistic invites use sectional illustration rather than one repeated wallpaper | Apply painterly treatment selectively so animation scenes keep their own identity |

## Sources

- User milestone discussion in current session
- https://developer.mozilla.org/en-US/docs/Web/API/Element/scrollIntoView
- https://developer.mozilla.org/en-US/docs/Web/Media/Guides/Autoplay
- https://developers.google.com/apps-script/guides/web

---
*Feature research for: premium static wedding invite upgrade*
*Researched: 2026-03-19*
