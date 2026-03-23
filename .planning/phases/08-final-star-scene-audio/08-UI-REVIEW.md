# UI Review — Invite Flow Audit

Date: 2026-03-21
Scope: current shipped invite experience with focus on hero, RSVP, and finale

## Score Summary

Overall: 15/24

| Pillar | Score | Notes |
|--------|-------|-------|
| Copywriting | 3/4 | Tone is warm and consistent, but some flow copy explains the UI instead of guiding it |
| Visuals | 2/4 | Art direction is strong, but hero and finale hierarchy lose focus at key conversion moments |
| Color | 3/4 | Palette is cohesive and premium enough; contrast risks are local, not systemic |
| Typography | 2/4 | Large display moments land, but hierarchy between headline, support copy, and controls is uneven |
| Spacing | 3/4 | General rhythm is good, though RSVP and finale become dense around the conversion area |
| Experience Design | 2/4 | The biggest gaps are interaction handoff, finale reveal, and audio timing |

## Top Findings

### 1. Hero loses the personalized payoff before the invite even opens

- `heroMinimalMode` is hardcoded to `true`, so the guest-name reveal and floating guest star are disabled in the hero timeline (`src/main.js`).
- `.guest-name` and `.floating-guest-star` are also force-hidden in CSS, which means the premium/personalized beat exists in code structure but never reaches the guest (`styles.css`).
- The visible `planet-cta` is presentation only, while the real action sits on the active planet, which makes the first click less self-explanatory.

Impact: the first screen looks atmospheric, but its conversion moment is passive and less memorable than the underlying concept.

### 2. RSVP still feels like a long form instead of a guided decision moment

- The form stacks several sections with equal visual weight, including a long drink grid, so the guest has to parse too much before reaching the submit moment (`index.html`).
- Required vs optional logic is mostly communicated only after validation fails, not before.
- After submit, status text says the finale is "below", but the code does not scroll or focus the finale, so the user has to discover the payoff on their own (`src/main.js`).

Impact: the RSVP block works functionally, but it does not feel light, guided, or rewarding.

### 3. Finale is not yet a true final screen

- The finale lives inside the RSVP article instead of becoming a clearly separate last scene (`index.html`).
- The only semantic heading is visually hidden, so the visible hierarchy starts with stars and body copy instead of a strong title (`index.html`, `styles.css`).
- The second large line is always used as a countdown, even on decline flow, so the emotional branch does not fully adapt to guest intent (`src/features/finale.js`).
- `acceptedCount` is loaded, but the render currently adds only named stars, so the "shared sky" promise is weaker than the roadmap intends (`src/features/finale.js`).

Impact: the finale contains good ingredients, but it still reads like an extended RSVP success state, not the destination.

### 4. Audio enters too early in the journey

- Audio controls are initialized on page boot and can become visible before the finale moment lands (`src/features/audio.js`).
- The fixed top-right pill competes with the hero instead of feeling like a reward unlocked by RSVP completion.

Impact: audio feels bolted onto the page flow rather than staged as part of the finale experience.

## Recommended Phase Plan

### Phase 09 — Hero Clarity & First Click Confidence

Goal: make the first screen clearly understandable, emotionally personal, and easier to open.

Deliverables:
- Restore one visible personalized hero beat: guest name, guest star, or both
- Shorten the passive wait before the invite can be opened
- Turn the CTA into an unambiguous interactive target instead of decorative support copy
- Keep the existing art system and orbit identity

### Phase 10 — RSVP Simplification & Conversion Handoff

Goal: make RSVP feel lighter and guide guests cleanly into the payoff.

Deliverables:
- Reframe RSVP into clearer chunks: attendance, companion, logistics, optional preferences
- Reduce or visually compress the drinks wall
- Mark optional fields explicitly before validation
- After submit, scroll and focus the finale automatically
- Add a clearer success/retry pattern when Sheets submission is uncertain

### Phase 11 — Finale as a Dedicated Destination

Goal: turn the post-submit state into a true closing scene.

Deliverables:
- Separate the finale visually from the form with its own section rhythm and entrance
- Add a visible headline and stronger text hierarchy
- Make attending/decline branches feel intentionally different
- Use `acceptedCount` to increase ambient star density
- Rebalance contacts so they support the scene instead of dominating it

### Phase 12 — Audio Timing & Multi-Device Polish

Goal: make sound feel intentional and verify the full emotional flow on real devices.

Deliverables:
- Reveal audio only when the finale is visible
- Improve blocked-autoplay messaging and toggle labeling
- Run phone QA for hero -> RSVP -> finale -> audio flow
- Tune type sizes and spacing for narrow screens after the finale restructure

## Best Next Move

Plan Phase 09 first. It has the highest leverage because the hero sets expectation for the whole premium invite, and it will define how the later RSVP-to-finale handoff should feel.
