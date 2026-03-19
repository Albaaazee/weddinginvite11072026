# Pitfalls Research

**Domain:** Premium static wedding invite upgrade
**Researched:** 2026-03-19
**Confidence:** HIGH

## Critical Pitfalls

### Pitfall 1: Competing Scroll Authorities

**What goes wrong:**
The page feels magnetized, pauses between sections, or stops responding briefly at the end of the page.

**Why it happens:**
Scripted smooth scrolling, viewport-sized hero constraints, and gesture input all try to control scroll at the same time.

**How to avoid:**
Limit forced scrolling to explicit invitation-opening moments, remove lingering locks after hero handoff, and test upward/downward gestures on iPhone and desktop separately.

**Warning signs:**
The bug disappears after a pause, only reproduces after hero interaction, or is worse on mobile Safari and trackpads than with simple wheel scrolling.

**Phase to address:**
Phase 5

---

### Pitfall 2: Premium Visuals That Hurt Performance

**What goes wrong:**
The new look becomes heavy, noisy, or sluggish instead of expensive and calm.

**Why it happens:**
Large background images, too many filters, and global animated effects can overload mobile rendering.

**How to avoid:**
Apply the Van Gogh-inspired treatment only to the main body, preserve dedicated animation slides, and favor restrained layered backgrounds over brute-force full-page repaint.

**Warning signs:**
Stutter increases after the visual refresh, text contrast drops, or borders feel decorative instead of structural.

**Phase to address:**
Phase 6

---

### Pitfall 3: Public Google Sheets Integration Without a Contract

**What goes wrong:**
Rows become inconsistent, submissions fail silently, or the public endpoint becomes hard to evolve when new questions are added.

**Why it happens:**
The frontend posts ad-hoc fields with no normalized schema, versioning, or server-side validation.

**How to avoid:**
Define a stable payload shape, include timestamps and attendance branch in every row, and keep the Apps Script response small and explicit.

**Warning signs:**
Manual spreadsheet cleanup becomes necessary after only a few test submissions, or adding one new field breaks older rows.

**Phase to address:**
Phase 7

---

### Pitfall 4: Finale Depends Too Much on Live Backend Data

**What goes wrong:**
Guests finish the form but the final page feels empty or delayed because it waits for a network read.

**Why it happens:**
The design tries to render all shared guest stars immediately instead of using the just-submitted payload first.

**How to avoid:**
Render the current guest and companion locally from the submission result, and treat aggregate star count as an enhancement.

**Warning signs:**
Success state becomes blank when network is slow, or finale complexity starts blocking RSVP completion.

**Phase to address:**
Phase 8

---

### Pitfall 5: Audio Control Fights Browser Policy

**What goes wrong:**
Music never starts, guests think the feature is broken, or the page auto-plays unexpectedly without an obvious way to mute it.

**Why it happens:**
Autoplay policies differ by browser and often reject audible playback without prior interaction.

**How to avoid:**
Attempt autoplay as progressive enhancement, keep a visible mute/unmute control, and clearly handle the blocked state without breaking the invitation flow.

**Warning signs:**
Playback works only on one browser, or the control appears only after an error.

**Phase to address:**
Phase 8

## Technical Debt Patterns

| Shortcut | Immediate Benefit | Long-term Cost | When Acceptable |
|----------|-------------------|----------------|-----------------|
| Keep all new logic inside `main.js` | Faster first patch | Harder debugging across scroll, RSVP, audio, and finale flows | Only for tiny glue code, not full feature ownership |
| Use one-off DOM text swaps for every RSVP branch | Quick visible result | Hard to extend when more questions are added | Acceptable only for very small copy changes |
| Hardcode spreadsheet column order in multiple places | Simple first test | Breaks easily when schema evolves | Never; centralize the row mapping |

## Integration Gotchas

| Integration | Common Mistake | Correct Approach |
|-------------|----------------|------------------|
| Apps Script Web App | Deploying without verifying access and execution settings | Explicitly test public POST access from the live invite URL |
| Google Sheets | Appending variable field order | Normalize payload server-side before `appendRow` |
| Audio | Assuming autoplay success means the same behavior everywhere | Treat autoplay success as optional and keep controls visible |

## Performance Traps

| Trap | Symptoms | Prevention | When It Breaks |
|------|----------|------------|----------------|
| Large painterly backgrounds on every screen | Scroll drops and delayed paints | Scope heavy art direction to the middle content sections | Usually visible first on iPhone |
| Too many simultaneous filters and glows | Battery drain and flicker | Reserve glow intensity for meaningful focal moments | Breaks earlier on older phones |
| Re-rendering finale scene on every small state change | Success page jitters | Render once from submission result, then enhance | Becomes noticeable immediately |

## Security Mistakes

| Mistake | Risk | Prevention |
|---------|------|------------|
| Exposing secret-like configuration in the browser | Abuse of the submission endpoint | Keep only the public Apps Script URL client-side and validate rows server-side |
| Trusting all client fields blindly | Spam or malformed data in Sheets | Sanitize and validate in Apps Script before append |
| Treating contact links as plain text only | Broken guest support flow | Use actionable `tel:` and social links on the final page |

## UX Pitfalls

| Pitfall | User Impact | Better Approach |
|---------|-------------|-----------------|
| Premium redesign that reduces readability | Guests admire visuals but miss key info | Keep the visual system restrained and content-first |
| Final page that feels disconnected from the RSVP answers | Completion feels generic | Personalize stars and copy from the submitted data |
| Decline path that feels like an error | Guests feel awkward after answering honestly | Use a softer alternate message, not a failure tone |

## "Looks Done But Isn't" Checklist

- [ ] **Scroll fix:** verify both downward and upward drag behavior after pauses and after fast flicks
- [ ] **Google Sheets:** verify rows are actually written with the expected columns, not just returned as success
- [ ] **Audio:** verify blocked-autoplay fallback still leaves a usable mute/play control
- [ ] **Finale:** verify no-attendance and companion branches render the right copy and stars
- [ ] **Visual refresh:** verify the first and last animated slides are excluded from the Van Gogh-style background treatment

## Recovery Strategies

| Pitfall | Recovery Cost | Recovery Steps |
|---------|---------------|----------------|
| Competing scroll authorities | MEDIUM | Disable extra scripted scroll paths, simplify locks, and retest gestures on device |
| Bad Sheets schema | MEDIUM | Freeze a row contract, migrate test data if needed, and redeploy Apps Script |
| Empty finale after submit | LOW | Fall back to local payload rendering and treat aggregate count as optional |
| Blocked audio confusion | LOW | Show explicit play/mute state and default to silent if policy rejects autoplay |

## Pitfall-to-Phase Mapping

| Pitfall | Prevention Phase | Verification |
|---------|------------------|--------------|
| Competing scroll authorities | Phase 5 | Manual phone + desktop gesture QA |
| Premium visuals that hurt performance | Phase 6 | Compare readability and motion smoothness before/after |
| Public Google Sheets integration without a contract | Phase 7 | Confirm row structure from multiple submit paths |
| Finale depends too much on live backend data | Phase 8 | Test success state with slow or failed aggregate read |
| Audio control fights browser policy | Phase 8 | Test autoplay success and blocked fallback separately |

## Sources

- https://developer.mozilla.org/en-US/docs/Web/API/Element/scrollIntoView
- https://developer.mozilla.org/en-US/docs/Web/CSS/overscroll-behavior
- https://developer.mozilla.org/en-US/docs/Web/Media/Guides/Autoplay
- https://developers.google.com/apps-script/guides/web
- Local code review and user-reported behavior from the current session

---
*Pitfalls research for: premium static wedding invite upgrade*
*Researched: 2026-03-19*
