# Phase 3: Mobile Detail Stability - Research

**Researched:** 2026-03-19
**Domain:** Mobile-first continuation layout, readable content density, calm CTA hierarchy, and route/RSVP stability in a static HTML/CSS/JS wedding invite
**Confidence:** HIGH

<user_constraints>
## User Constraints (from CONTEXT.md)

### Locked Decisions
- Основная часть сайта после hero должна ощущаться как один связанный мобильный поток, а не набор независимых экранов.
- Секции должны читаться мягко и цельно, но между ними всё же должны ощущаться понятные границы.
- Текст в основной части должен быть воздушным и премиальным, а не уплотнённым ради сокращения скролла.
- Блоки даты, локации, тайминга, dress code и RSVP должны быть мягко выделены, но не превращаться в тяжёлые карточки.
- Практические CTA ниже hero должны оставаться спокойными и ненавязчивыми.
- Кнопка `Как добраться` и путь к RSVP должны быть понятными, но не должны спорить с атмосферой и storytelling тоном лендинга.

### Claude's Discretion
- Точные мобильные отступы между секциями, заголовками, текстом и медиа
- Насколько смягчать рамки, glow, фоновые подложки и panel shadow в continuation-блоках
- Точная типографическая шкала внутри секций на телефоне
- Финальный баланс между читаемостью RSVP и спокойным визуальным тоном страницы

### Deferred Ideas (OUT OF SCOPE)
- Добавление новых смысловых секций или нового контента вне уже существующих story/date/location/timing/dress code/RSVP блоков
- Backend для RSVP или сохранение данных вне текущего client-side сценария
- Новая IA или перестройка основной структуры лендинга

</user_constraints>

<research_summary>
## Summary

Для этой фазы не нужен новый слой архитектуры и не нужен новый UI-contract документ, потому что continuation-часть уже имеет зрелую структуру в `index.html` и единый визуальный язык в `styles.css`. Наиболее эффективный путь — не проектировать “новую страницу”, а донастроить текущие continuation-паттерны под мобильную читаемость: ритм секций, мягкость панелей, поведение CTA и сохранение цельного storytelling-потока после hero.

Главный практический вывод: почти все риски Phase 3 находятся не в разметке, а в плотности и иерархии. Сейчас база уже содержит правильные сущности — `section-header`, `story-panel`, `media-panel`, `timing-panel`, `rsvp-form`, `location-route-button` — но на мобильных ширинах им нужен более тонкий контроль вертикального ритма, panel weight и текста, чтобы continuation выглядел не просто “влезшим”, а действительно премиальным.

Для planning лучше разделить работу на два блока: 1) визуальная стабилизация и мобильная композиция существующих continuation sections, 2) поведенческая и regression-проверка route/RSVP detail flow в обоих guest-сценариях. Это покрывает и `INFO-01`, и `RSVP-02`, не расползаясь на будущую Phase 4 с validation polish.

**Primary recommendation:** Планировать Phase 3 двумя планами: сначала выровнять мобильный ритм, spacing и мягкие панели для всех continuation sections, затем отдельно прогнать route/event-detail behavior и guest-flow QA с фокусом на `?planet=left|right`, route CTA и общей непрерывности лендинга.
</research_summary>

<standard_stack>
## Standard Stack

The established libraries/tools for this domain:

### Core
| Library | Version | Purpose | Why Standard |
|---------|---------|---------|--------------|
| Browser DOM APIs | built-in | Continuation rendering, form wiring, route button hydration | Already used throughout the project and fully sufficient for this phase |
| CSS layout + media queries | built-in | Mobile spacing, panel treatment, typography, and CTA emphasis | Primary mechanism already used for the continuation section |
| Static HTML semantics | built-in | Section grouping, headers, media blocks, RSVP form structure | Existing markup already maps well to the required mobile polish |

### Supporting
| Library | Version | Purpose | When to Use |
|---------|---------|---------|-------------|
| `URLSearchParams` | built-in | Preserve `?planet=left|right` guest branch behavior | Keep for checking both story branches through the same continuation flow |
| `scrollIntoView` | built-in | Hero-to-content handoff | Already implemented and should remain the only page-transition mechanic |
| `FormData` | built-in | Existing RSVP payload creation | Keep unchanged in this phase except for presentation stability needs |

### Alternatives Considered
| Instead of | Could Use | Tradeoff |
|------------|-----------|----------|
| Existing soft-panel system | Hard-card redesign | Would fight the user's request for soft, premium, low-pressure sections |
| Single mobile stylesheet pass | Component-by-component redesign | Higher effort and more visual drift risk for a static brownfield invite |
| Existing route CTA | New sticky navigation controls | More obvious utility, but conflicts with the calm narrative tone chosen for this phase |

**Installation:**
```bash
# No additional packages required for this phase
```
</standard_stack>

<architecture_patterns>
## Architecture Patterns

### Pattern 1: Continuation Rhythm Through Shared Containers
**What:** Keep all post-hero content flowing through `section.page-content` and `.continuation-inner`, using spacing and shared section classes to shape the mobile reading rhythm.
**When to use:** Any change that affects how “separate” or “continuous” the main content feels on phones.
**Example:**
```css
.continuation-inner {
  gap: var(--continuation-section-gap);
  padding: 0.55rem 0.35rem 0;
}
```

### Pattern 2: Shared Soft-Panel Visual Language
**What:** Reuse `story-panel`, `media-panel`, `timing-panel`, and `rsvp-form` as one family, then tune border/shadow/radius/spacing rather than creating divergent per-section styles.
**When to use:** Any change to the visual weight of date, location, dress code, timing, or RSVP sections.
**Example:**
```css
.story-panel,
.timing-panel,
.media-panel,
.rsvp-form {
  border: 1px solid var(--continuation-panel-border);
  background: var(--continuation-panel-bg);
}
```

### Pattern 3: Behavior in `main.js`, Tone in `styles.css`
**What:** Keep interaction behavior such as RSVP validation and route CTA hydration in `src/main.js`, while Phase 3 visual polish happens mainly in `styles.css`.
**When to use:** Any change that might tempt mixing presentational fixes into JS logic.
**Example:**
```js
button.href = `https://yandex.ru/maps/?ll=48.646774%2C54.438278&mode=routes&rtext=~${destination}&rtt=auto&z=16`;
```

### Anti-Patterns to Avoid
- **Turning every section into a heavy card:** breaks the chosen “soft sections” tone.
- **Over-compressing text for short scroll:** undermines the explicitly requested premium breathing room.
- **Introducing loud or sticky CTA behavior below hero:** would pull the page toward utilitarian UI instead of wedding storytelling.
- **Editing structure when spacing is the real issue:** most Phase 3 risks are hierarchy and density, not missing markup.
</architecture_patterns>

<dont_hand_roll>
## Don't Hand-Roll

Problems that look simple but have existing solutions:

| Problem | Don't Build | Use Instead | Why |
|---------|-------------|-------------|-----|
| Mobile section organization | New page-level component system | Existing continuation section classes in `index.html` + `styles.css` | The structure is already expressive enough for this phase |
| Route CTA behavior | New click-handler abstraction | Existing `initRouteButtons()` in `src/main.js` | Keeps route behavior centralized and regression-friendly |
| RSVP interaction logic | New validation flow | Existing `initRsvpForm()` validation and conditional companion logic | Phase 3 needs presentation stability, not a new RSVP engine |

**Key insight:** Phase 3 is a refinement phase. The repo already has the right semantic sections, CTA hooks, and RSVP logic. Planning should focus on tightening mobile composition and verifying the existing behaviors under both guest branches.
</dont_hand_roll>

<common_pitfalls>
## Common Pitfalls

### Pitfall 1: Panels Become “Product UI” Instead of Wedding Storytelling
**What goes wrong:** Borders, shadows, and padding stack up until every section feels like a separate app card.
**Why it happens:** Designers optimize for clarity only and lose the calm atmospheric tone.
**How to avoid:** Keep one soft-panel family, reduce hard contrast, and let spacing — not heavy chrome — separate sections.
**Warning signs:** The continuation area feels like a dashboard or form wizard instead of a narrative invite.

### Pitfall 2: Airy Layout Turns Into Weak Hierarchy
**What goes wrong:** Adding breathing room without controlling sequence makes the page feel scattered rather than premium.
**Why it happens:** Vertical rhythm is increased, but heading/content/CTA relationships are not tightened.
**How to avoid:** Keep clear header-to-panel pairing and consistent section cadence, especially on mobile.
**Warning signs:** Guests feel like they are “jumping” between unrelated blocks.

### Pitfall 3: Practical CTA Clarity Gets Lost in the Atmosphere
**What goes wrong:** `Как добраться` and RSVP remain beautiful but feel slightly hidden or passive on phones.
**Why it happens:** The calm/non-pushy requirement is over-applied and utility suffers.
**How to avoid:** Keep CTA tone soft, but verify target size, contrast, spacing, and placement in real mobile flows.
**Warning signs:** Users hesitate before tapping route or do not notice the next practical action.
</common_pitfalls>

<code_examples>
## Code Examples

Verified patterns from project source:

### Existing Route CTA Hydration
```js
// Source: src/main.js
const destination = encodedCoordinates || encodedAddress;
button.href = `https://yandex.ru/maps/?ll=48.646774%2C54.438278&mode=routes&rtext=~${destination}&rtt=auto&z=16`;
```

### Existing Shared Continuation Rhythm
```css
/* Source: styles.css */
.continuation-inner {
  gap: var(--continuation-section-gap);
  max-width: min(var(--continuation-content-max), 100%);
}
```

### Existing Mobile RSVP Compression Pattern
```css
/* Source: styles.css */
.rsvp-options-grid {
  grid-template-columns: 1fr;
  row-gap: 0.18rem;
}
```
</code_examples>

## Validation Architecture

### Practical Test Strategy for This Repo
- The project is still a static HTML/CSS/JS site with no package manager or formal test runner.
- Phase 3 needs a mix of quick structural/syntax checks and manual mobile verification because the key risks are readability, pacing, and CTA clarity.
- Both `?planet=left` and `?planet=right` should still be checked because the hero branch can influence how the continuation handoff feels.

### Recommended Commands
- **Quick command:** `node --check src/main.js && rg -n "continuation-inner|story-panel|media-panel|timing-panel|rsvp-form|location-route-button" styles.css index.html && rg -n "data-route-button|yandex.ru/maps" index.html src/main.js`
- **Full command:** `TMPDIR=$(mktemp -d) && python3 -m http.server 8123 > "$TMPDIR/server.log" 2>&1 & SERVER_PID=$!; sleep 1; curl -I "http://127.0.0.1:8123/index.html?planet=left"; curl -I "http://127.0.0.1:8123/index.html?planet=right"; kill $SERVER_PID; wait $SERVER_PID 2>/dev/null; rm -rf "$TMPDIR"`

### What Must Be Checked Manually
- Story, date, location, timing, dress code, and RSVP sections remain readable on common phone widths without cramped wrapping or broken rhythm.
- Section transitions feel like one soft continuous landing, not isolated hard cards.
- `Как добраться` remains obvious enough to use, while still feeling calm and non-aggressive.
- RSVP block stays readable and stable after the visual spacing/panel changes.

### Why This Is Enough for Phase Planning
- The highest-value risks in Phase 3 are visual pacing and mobile readability, which cannot be fully validated by grep alone.
- But route CTA hydration, markup presence, and structural regressions can still be caught cheaply with syntax and smoke checks between tasks.

<open_questions>
## Open Questions

1. **Should the timing section remain a placeholder panel or be visually down-weighted until real schedule content exists?**
   - What we know: It must remain readable and part of the flow.
   - What remains on discretion: whether to treat it as a peer panel or a gentler “coming soon” beat.

2. **How soft can the panel treatment become before RSVP clarity suffers?**
   - What we know: Panels should be softly emphasized, not heavy cards.
   - What remains on discretion: exact lower bound of border/shadow contrast that still preserves usability.
</open_questions>

<sources>
## Sources

### Primary (HIGH confidence)
- Local codebase analysis — `index.html`, `styles.css`, `src/main.js`
- `.planning/ROADMAP.md` — Phase 3 goal, success criteria, and plan slots
- `.planning/phases/03-mobile-detail-stability/03-CONTEXT.md` — locked user decisions for this phase

### Secondary (MEDIUM confidence)
- `.planning/PROJECT.md` and `.planning/REQUIREMENTS.md` — project constraints and requirement mapping

### Tertiary (LOW confidence - needs validation)
- Real-device perception of pacing, softness, and CTA clarity after mobile CSS tuning
</sources>

---
