# Phase 2: Guest Focus & Scroll Handoff - Research

**Researched:** 2026-03-18
**Domain:** Static browser hero narration, SVG/DOM star composition, text hierarchy, and scroll handoff in vanilla HTML/CSS/JS
**Confidence:** HIGH

<user_constraints>
## User Constraints (from CONTEXT.md)

### Locked Decisions
- В hero должны появиться яркие, премиальные и хорошо заметные на телефоне звезды.
- Созвездие должно занимать примерно всю ширину экрана, а не собираться в маленький локальный кластер.
- Геометрия созвездия должна строиться по ломаной живой траектории, как красивая звездная карта, а не по дуге.
- Все звезды должны ощущаться равнозначными; не должно быть одной ведущей звезды-лидера.
- Звезды появляются медленно, по одной, с ощущением кинематографического набора карты.
- После появления звезды соединяются тонкими световыми линиями в читаемое созвездие.
- Post-memory текст должен состоять из двух отдельных фраз, а не восприниматься как один плотный абзац.
- Первая фраза должна стоять выше и ближе к большой планете.
- Вторая фраза должна стоять ниже и работать как смысловой отклик.
- Вторая фраза может быть не меньше первой и может нести больший визуальный вес.
- Первая фраза может быть чуть ближе к левому краю, а вторая может начинаться чуть дальше, чтобы композиция ощущалась живой и сценической.
- Маленькая нижняя планета должна ясно читаться как кнопка.
- Рядом с ней должен быть прямой текст `Открыть приглашение`.
- Текст CTA не должен пересекаться с основным hero-текстом.
- После падения CTA-планета должна иметь деликатную живую анимацию, чтобы считывалась как активный элемент.
- После завершения движения планет первая фраза текста и появление звезд должны стартовать одновременно.
- Вторая фраза должна появляться только после полного построения созвездия.
- CTA-планета и текст `Открыть приглашение` должны становиться заметными только после появления второй фразы.
- После появления CTA сцена должна ещё немного “подышать”, прежде чем пользователь кликнет или начнет скролл.

### Claude's Discretion
- Точные интервалы между звездами и линиями, если остаётся ощущение медленной кинематографической сборки.
- Точная вертикальная дистанция между большой планетой, первой фразой, второй фразой и CTA.
- Конкретный вид деликатной анимации CTA-планеты после падения.
- Насколько агрессивно нужно ослабить фон и второстепенные эффекты в момент чтения текста.

### Deferred Ideas (OUT OF SCOPE)
- Большое финальное раскрытие общей планеты пары в конце лендинга.
- Сбор именных звезд гостей вокруг общей финальной планеты.
- Переход на структурированные данные гостей вместо текущих placeholder-механик.

</user_constraints>

<research_summary>
## Summary

Для Phase 2 не нужен новый runtime и не нужна смена архитектуры. Текущая связка `src/main.js` + `src/core/orbit.js` + `src/core/constellation.js` + `styles.css` уже подходит для реализации post-memory гостевой сцены, если усилить три вещи: надежность мобильного рендера звезд, stage-driven порядок появления narration/CTA и разделение композиционных зон по вертикали.

Главный практический вывод: звезды и линии нужно проектировать как самостоятельный надежный слой hero, который не зависит от “удачности” SVG-symbol рендера, слишком слабой opacity или неверной области размещения. Для планирования лучше считать, что `src/core/constellation.js` и `index.html` отвечают за структуру и тайминг созвездия, `styles.css` — за читаемость и композицию текста/CTA, а `src/main.js` — за строгий порядок `planets settle -> first line + stars -> full constellation -> second line -> CTA reveal`.

С точки зрения UX самая важная граница Phase 2 — это не просто “добавить звезды”, а сделать так, чтобы post-memory hero перестал быть набором отдельных оверлеев. Оставшаяся большая планета, две фразы текста, широкое созвездие и CTA-планета должны ощущаться одной сценой с ясным ритмом и понятным handoff в основной лендинг.

**Primary recommendation:** Планировать Phase 2 тремя блоками: 1) rebuild/strengthen constellation + text composition, 2) finalize CTA-planet and scroll handoff clarity, 3) run mobile-first calibration and left/right QA with human visual sign-off.
</research_summary>

<standard_stack>
## Standard Stack

The established libraries/tools for this domain:

### Core
| Library | Version | Purpose | Why Standard |
|---------|---------|---------|--------------|
| Browser DOM APIs | built-in | Querying nodes, toggling classes, attaching click/keyboard handlers | Already used throughout the project and sufficient for phase scope |
| CSS transforms/transitions | built-in | Composition shifts, reveal motion, CTA settling, opacity/blur changes | Keeps the hero GPU-friendly and lightweight |
| SVG + inline DOM generation | built-in | Render stars and connecting lines in a responsive hero overlay | Best fit for precise, art-directed star maps without adding a canvas runtime |

### Supporting
| Library | Version | Purpose | When to Use |
|---------|---------|---------|-------------|
| `requestAnimationFrame` | built-in | Existing orbit timing and smooth state transitions | Keep for planet motion only; no need to replace it |
| Web Animations API | built-in | Localized bounce/fall behavior on CTA planet | Use where CSS-only timing would be too rigid |
| `scrollIntoView` | built-in | Smooth handoff into page content | Keep for continuous-landing feel and low implementation cost |

### Alternatives Considered
| Instead of | Could Use | Tradeoff |
|------------|-----------|----------|
| Inline SVG stars/lines | Canvas/WebGL star layer | More power, but unnecessary complexity and harder text/DOM integration for a static invite |
| Existing stage orchestration | Scroll-driven hero narrative | Risks reintroducing lock/layer feelings that the user explicitly dislikes |
| CTA planet + text | Separate HTML button unrelated to hero art | Easier technically, but breaks the story contract of the central planet becoming the invite affordance |

**Installation:**
```bash
# No additional packages required for this phase
```
</standard_stack>

<architecture_patterns>
## Architecture Patterns

### Pattern 1: Post-Memory Scene Order in `main.js`
**What:** Keep the final hero narrative explicitly sequenced through named checkpoints derived from already-settled planet timing.
**When to use:** Any change affecting when stars, lines, second copy, or CTA become visible.
**Example:**
```js
const narrativeStart = settledStart + 120;
const constellationStartDelay = narrativeStart;
const secondLineRevealStart = constellationBuiltAt + 240;
const ctaRevealStart = secondLineRevealStart + 420;
```

### Pattern 2: Dedicated Constellation Layer
**What:** Treat stars and lines as one visual system with its own DOM structure and deterministic reveal order.
**When to use:** Any change to star density, width, sequencing, or line geometry.
**Example:**
```js
starsLayer.replaceChildren(...starConfigs.map(createStarNode));
linesLayer.replaceChildren(...connections.map(createLineNode));
```

### Pattern 3: Vertical Zone Separation
**What:** Reserve distinct vertical zones for 1) wide constellation, 2) dominant large planet, 3) two-line narration, 4) CTA-planet.
**When to use:** Any change to hero readability on phones.
**Example:**
```css
.constellation-wrap { top: clamp(...); }
.intro-text { top: calc(50% + ...); }
.planet-cta { bottom: clamp(...); }
```

### Anti-Patterns to Avoid
- **Stars rendered in a layer that is too faint or too high:** looks like the feature is broken on mobile.
- **One dense text block under the planet:** removes the intended cinematic rhythm.
- **CTA revealed before the scene resolves:** steals attention from the emotional beat of the second phrase.
- **Fallback to a separate CTA detached from the planet:** weakens the story-to-scroll handoff.
</architecture_patterns>

<dont_hand_roll>
## Don't Hand-Roll

Problems that look simple but have existing solutions:

| Problem | Don't Build | Use Instead | Why |
|---------|-------------|-------------|-----|
| Hero overlay sequencing | A second ad-hoc timeout tree | Existing named hero checkpoints in `src/main.js` | Keeps narrative ordering readable and branch-safe |
| Star map responsiveness | Random CSS pseudo-elements scattered across the page | Single dedicated SVG/DOM constellation layer | Easier to position, animate, and verify on mobile |
| Scroll handoff affordance | A new floating button unrelated to the scene | Existing central planet + `scrollIntoView` affordance | Preserves narrative continuity and reduces UX drift |

**Key insight:** Phase 2 is not about inventing a new hero system. It is about making the current one legible, emotional, and dependable on phones.
</dont_hand_roll>

<common_pitfalls>
## Common Pitfalls

### Pitfall 1: Stars Exist in Code but Are Invisible in Practice
**What goes wrong:** Star elements are technically created, but they are too small, too faint, clipped, or hidden under the background/planet stack.
**Why it happens:** The constellation layer is treated like a decorative afterthought instead of a compositional layer with its own readable footprint.
**How to avoid:** Plan explicit width, top position, z-index, mobile sizes, and opacity thresholds for the constellation layer.
**Warning signs:** User sees text and planet but reports “звезд нет” despite successful DOM generation.

### Pitfall 2: Text and CTA Compete in the Same Vertical Band
**What goes wrong:** The lower CTA and the main narration feel crowded, especially on phone heights.
**Why it happens:** Vertical spacing is driven by relative guesses rather than a staged zone system.
**How to avoid:** Lock text and CTA to separate zones and reveal CTA only after the second phrase.
**Warning signs:** CTA text overlaps narration or the bottom planet reads as accidental blur/noise.

### Pitfall 3: Post-Memory Hero Feels Like Separate Overlays
**What goes wrong:** The planet, text, stars, and CTA seem independently slapped on top of each other instead of one scene.
**Why it happens:** Timing and hierarchy are not coordinated; elements reveal in the wrong order or all at once.
**How to avoid:** Treat the scene as a cinematic sequence with explicit beats and pauses.
**Warning signs:** User describes the scene as messy, disconnected, or not premium.
</common_pitfalls>

<code_examples>
## Code Examples

Verified patterns from project source:

### Stage-Orchestrated Narrative Timing
```js
// Source: src/main.js
const focusStart = memoryEnd;
const guestRevealStart = memoryEnd + 520;
const settledStart = guestRevealStart + 1100;
```

### Existing Handoff Hook Through the CTA Planet
```js
// Source: src/main.js
target.scrollIntoView({
  behavior: reduceMotion ? "auto" : "smooth",
  block: "start"
});
```

### Existing CTA Planet Activation
```js
// Source: src/core/orbit.js
activePlanet.classList.add("planet--scroll-active");
centerPlanet.classList.add("planet--scroll-ready");
```
</code_examples>

## Validation Architecture

### Practical Test Strategy for This Repo
- There is still no package manager or test runner; fastest automated feedback remains syntax checks and lightweight HTTP smoke.
- Phase 2 also requires real-device visual QA because the core risks are composition, readability, and perceived continuity on mobile.
- Both `?planet=left` and `?planet=right` must still be tested because the dominant planet branch affects final hero layout.

### Recommended Commands
- **Quick command:** `node --check src/main.js && node --check src/core/orbit.js && node --check src/core/constellation.js`
- **Full command:** `TMPDIR=$(mktemp -d) && python3 -m http.server 8123 > "$TMPDIR/server.log" 2>&1 & SERVER_PID=$!; sleep 1; curl -I "http://127.0.0.1:8123/index.html?planet=left"; curl -I "http://127.0.0.1:8123/index.html?planet=right"; kill $SERVER_PID; wait $SERVER_PID 2>/dev/null; rm -rf "$TMPDIR"`

### What Must Be Checked Manually
- Звезды действительно видны и читаются на телефоне.
- Созвездие тянется почти на всю ширину экрана и строится по ломаной живой траектории.
- Первая и вторая фразы читаются как две отдельные сцепленные реплики, а не как один абзац.
- CTA-планета и текст `Открыть приглашение` появляются только после второй фразы и не спорят с narration.
- Тап по CTA-планете или её подписи плавно уводит к `data-open-target`, и страница продолжает ощущаться единым лендингом.

### Why This Is Enough for Phase Planning
- Основные acceptance criteria завязаны на сценический UX и mobile readability, что нельзя полностью закрыть только grep- или syntax-проверками.
- Но архитектурные регрессии и route/syntax проблемы всё ещё можно ловить быстрыми автоматическими проверками между задачами.

<open_questions>
## Open Questions

1. **Нужно ли оставлять явный текстовый CTA всегда видимым, или только после “дыхательной” паузы?**
   - Что известно: CTA должен читаться как кнопка и не пересекаться с narration.
   - Что остаётся на discretion: точная длина паузы и интенсивность reveal.

2. **Нужен ли отдельный fallback-режим звезд для мобильного Safari?**
   - Что известно: текущая логика уже должна быть mobile-safe.
   - Что остаётся на discretion: стоит ли планом закладывать HTML/CSS fallback, если SVG снова окажется нестабильным на реальном устройстве.

3. **Насколько сильным должен быть визуальный вес второй фразы?**
   - Что известно: она может быть не меньше первой и смыслово важнее.
   - Что остаётся на discretion: делать её только чуть сильнее или заметно доминирующей.
</open_questions>
