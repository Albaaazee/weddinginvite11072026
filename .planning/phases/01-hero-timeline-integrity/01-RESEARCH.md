# Phase 1: Hero Timeline Integrity - Research

**Researched:** 2026-03-18
**Domain:** Static browser hero-scene orchestration with vanilla JS, CSS transforms, and requestAnimationFrame
**Confidence:** HIGH

<user_constraints>
## User Constraints (from CONTEXT.md)

### Locked Decisions
- На старте hero в кадре есть две большие планеты молодоженов и одна маленькая центральная планета.
- Две большие планеты участвуют в мягком орбитальном движении вокруг маленькой центральной планеты.
- До начала memory они должны пройти примерно пол-оборота, чтобы орбитальная система читалась как часть сюжета.
- Движение должно оставаться аккуратным и кинематографичным, без ощущения хаоса или декоративной перегрузки.
- Во время memory-сцены обе большие планеты остаются в кадре.
- Memory-сцена показывает детские фото внутри соответствующих планет молодоженов.
- Композиция memory не должна ломаться: планеты не должны хаотично пересекаться, перекрывать важный текст или спорить за главный фокус.
- Региональная идентичность планет и текущее визуальное наполнение сохраняются.
- После завершения memory гостевая сторона получает главный фокус.
- Гостевая планета — это одна из двух больших планет молодоженов, выбираемая персонализацией приглашения.
- Эта планета должна мягко выйти на передний план и композиционно закрыть собой остальные объекты сцены.
- Остальные планеты не должны исчезать преждевременно в memory; их уход в фон происходит только после memory и как часть фокусного перехода.
- Маленькая центральная планета не должна просто исчезать после фокусного перехода.
- Она должна плавно уйти вниз страницы и превратиться в кнопку "Открыть приглашение".
- Эта кнопка должна перелистывать пользователя к основному содержимому лендинга без ощущения отдельного заблокированного первого экрана.
- Hero и основной лендинг должны ощущаться как одна непрерывная страница.

### Claude's Discretion
- Точные численные тайминги стадий, если они сохраняют описанную сюжетную последовательность.
- Конкретная easing-кривая и скорость орбитального движения.
- Точная глубина перекрытия, scale и opacity у фоновых планет в момент гостевого фокуса.
- Насколько заметной остаётся центральная планета в короткий момент перед падением вниз, если это помогает композиции.

### Deferred Ideas (OUT OF SCOPE)
- В конце лендинга центральная планета должна раскрыться в большом масштабе как новая общая планета, созданная молодоженами.
- Вокруг этой финальной общей планеты должны собираться персональные именные звезды гостей.
- Этот финальный reveal относится к более поздней фазе построения общей драматургии лендинга, а не к текущей фазе фикса сценарной логики hero.

</user_constraints>

<research_summary>
## Summary

Для этой фазы не нужен новый стек или библиотека анимаций. Текущая кодовая база уже имеет правильное разделение ответственности: `src/main.js` оркестрирует сюжетные стадии hero, `src/core/orbit.js` отвечает за геометрию орбиты и переходы планет, а `styles.css` держит stage-driven композицию через `data-stage`. Лучший путь для planning и последующей реализации — усилить эту архитектуру, а не переносить анимационную логику в CSS-only или вводить новый runtime.

Стандартный подход для такого brownfield-hero на статическом сайте — держать один источник истины для времени сцен, вычислять все ключевые события от общих длительностей memory/orbit, а сами визуальные переходы делать только через `transform`, `opacity`, `filter` и `z-index`. Для этой фазы особенно важно, чтобы `collapseToSinglePlanet()` не мог отработать до окончания memory, а `?planet=left|right` влиял только на выбор финальной доминирующей планеты, а не на раннее скрытие второй.

В пределах roadmap Phase 1 стоит сфокусироваться на сценарной последовательности и предсказуемости тайминга. Scroll handoff и роль центральной планеты уже должны учитываться как будущая интеграция, но deliverable текущей фазы — правильная драматургия `two planets -> memory with both -> post-memory focus on guest planet` без преждевременного исчезновения или композиционных скачков.

**Primary recommendation:** Планировать Phase 1 вокруг одного timeline-controller в `src/main.js`, строгого guard-а на collapse после memory в `src/core/orbit.js`, и финальной QA-калибровки для `?planet=left` и `?planet=right`.
</research_summary>

<standard_stack>
## Standard Stack

The established libraries/tools for this domain:

### Core
| Library | Version | Purpose | Why Standard |
|---------|---------|---------|--------------|
| Browser DOM APIs | built-in | Querying nodes, class/state updates, scrolling | Already used throughout the project and sufficient for this scope |
| `requestAnimationFrame` | built-in | Orbit motion loop tied to browser paint | Correct primitive for smooth transform-based animation |
| CSS transforms/transitions | built-in | Planet positioning, depth, focus and fade transitions | Lowest-friction way to keep GPU-friendly motion in a static site |

### Supporting
| Library | Version | Purpose | When to Use |
|---------|---------|---------|-------------|
| Web Animations API | built-in | Memory flip on planet shells | Use for localized flip/keyframe effects already present in `orbit.js` |
| `URLSearchParams` | built-in | Resolve `?planet=left|right` | Use for branch selection without introducing app state tooling |
| `matchMedia` | built-in | Reduced motion handling | Use for motion-safe fallback without adding accessibility dependencies |

### Alternatives Considered
| Instead of | Could Use | Tradeoff |
|------------|-----------|----------|
| Native timeline + RAF | GSAP / Motion library | Overkill for a small static site and adds bundle/maintenance cost |
| `data-stage` + CSS variables | Fully JS-set inline styles for all hero elements | Harder to reason about and easier to regress compositionally |
| Current module split (`main.js` + `orbit.js`) | One monolithic hero controller | Faster short-term edits, but much worse maintainability and verification |

**Installation:**
```bash
# No additional packages required for this phase
```
</standard_stack>

<architecture_patterns>
## Architecture Patterns

### Recommended Project Structure
```text
src/
├── main.js              # Hero timeline orchestration, URL branching, handoff hooks
└── core/
    ├── orbit.js         # Planet orbit geometry, memory flips, collapse/focus transitions
    └── constellation.js # Guest star reveal timing
```

### Pattern 1: Timeline-Orchestrator in `main.js`
**What:** Keep all named story milestones in one place and schedule stage transitions from those derived checkpoints.
**When to use:** Any change that affects when hero scenes begin/end or how guest branches diverge.
**Example:**
```js
const memoryEnd =
  memoryStart +
  ORBIT_CONFIG.memoryFlipDelay +
  ORBIT_CONFIG.memoryFlipDuration * 2 +
  ORBIT_CONFIG.memoryPauseDuration +
  ORBIT_CONFIG.memoryResumeDelay;

const focusStart = memoryEnd + 140;
```

### Pattern 2: Motion Engine in `orbit.js`
**What:** Keep orbit math, depth, scale, opacity, and collapse/focus layouts isolated from copy and page-flow logic.
**When to use:** Any change that affects where planets move, how they overlap, or how they retain visibility through memory.
**Example:**
```js
if (hasCollapsedToSingle || isMemorySequenceActive) {
  return;
}

setPlanetState(chosenPlanet, x, y, scale, opacity, blur, zIndex);
```

### Pattern 3: Scene Hierarchy through `data-stage`
**What:** Use stage-specific CSS variables to soften or intensify background, text support, and constellation emphasis without introducing parallel JS style ownership.
**When to use:** Any change that affects composition, text readability, or guest-focus clarity.
**Example:**
```css
.hero-stage[data-stage="memory"] {
  --hero-focus-opacity: 0.2;
  --hero-constellation-opacity: 0.08;
}
```

### Anti-Patterns to Avoid
- **Scattered timeouts without named checkpoints:** makes it easy for collapse and memory to drift apart.
- **Two owners for the same visual state:** avoid having both `main.js` and CSS classes independently decide when a planet is hidden.
- **Layout animation through `top`, `left`, `width`, or `height`:** unnecessary repaint cost for a hero already rich in layered visuals.
- **Immediate `opacity: 0` disappearance at memory boundary:** reads like a bug instead of a scripted scene transition.
</architecture_patterns>

<dont_hand_roll>
## Don't Hand-Roll

Problems that look simple but have existing solutions:

| Problem | Don't Build | Use Instead | Why |
|---------|-------------|-------------|-----|
| Hero timing state | A second custom scene manager | Existing `heroTimeline` + named checkpoints in `main.js` | Current structure already fits the job with less churn |
| Motion interpolation | Manual interval-based animation | RAF loop + CSS transitions already in `orbit.js` | Intervals drift and look rough on mobile |
| Scroll gating | Separate overlay/router layer for intro | Native `scrollIntoView` and continuous DOM flow | Keeps the landing as one page and avoids lock-state bugs |

**Key insight:** The codebase already contains the correct primitives. Research supports strengthening timing contracts and ownership boundaries, not introducing a new animation system.
</dont_hand_roll>

<common_pitfalls>
## Common Pitfalls

### Pitfall 1: Collapse Fires Before Memory Fully Ends
**What goes wrong:** The secondary planet leaves too early, usually during or immediately after the first flip.
**Why it happens:** `focus` delay is derived independently from the actual memory end calculation.
**How to avoid:** Compute `memoryEnd` once from `ORBIT_CONFIG` and derive `focusStart` strictly from that value.
**Warning signs:** One of the large planets disappears while the memory backface is still visible.

### Pitfall 2: Guest Branch Selection Leaks into Opening Composition
**What goes wrong:** `?planet=left|right` changes the opening orbit or hides one branch too early.
**Why it happens:** Guest selection is applied before the shared two-planet story has finished.
**How to avoid:** Use `guestPlanet` only when collapse/focus begins after memory; opening orbit and memory remain symmetric.
**Warning signs:** `?planet=right` and `?planet=left` differ before the post-memory focus moment.

### Pitfall 3: Visual Ownership Split Between JS and CSS
**What goes wrong:** One file sets opacity/transform inline while another stage class tries to counteract it, causing flicker or unpredictable depth.
**Why it happens:** Composition and motion states are edited without respecting the current stage-driven model.
**How to avoid:** Keep JS responsible for planet transforms and CSS responsible for scene-wide hierarchy variables.
**Warning signs:** The same element has both stage-based and inline state changes fighting during focus/settled transitions.
</common_pitfalls>

<code_examples>
## Code Examples

Verified patterns from project source:

### Derive Story Events from Shared Durations
```js
// Source: src/main.js
const memorySequenceEndDelay =
  memorySequenceDelay +
  ORBIT_CONFIG.memoryFlipDelay +
  ORBIT_CONFIG.memoryFlipDuration * 2 +
  ORBIT_CONFIG.memoryPauseDuration +
  ORBIT_CONFIG.memoryResumeDelay;
```

### Guard Collapse Until Memory Is Safe to Exit
```js
// Source: src/core/orbit.js
if (hasCollapsedToSingle || isMemorySequenceActive) {
  return;
}
```

### Keep Scene Composition in CSS Variables per Stage
```css
/* Source: styles.css */
.hero-stage[data-stage="focus"],
.hero-stage[data-stage="settled"] {
  --hero-constellation-opacity: 0.42;
  --hero-text-support-opacity: 0.28;
}
```
</code_examples>

## Validation Architecture

### Practical Test Strategy for This Repo
- There is no package manager, test runner, or build pipeline in the project.
- The fastest reliable automated feedback is JavaScript syntax checking plus lightweight HTTP smoke checks.
- Visual correctness for this phase is still partially manual because the core acceptance criteria are cinematic timing and composition.

### Recommended Commands
- **Quick command:** `node --check src/main.js && node --check src/core/orbit.js && node --check src/core/constellation.js`
- **Full command:** `TMPDIR=$(mktemp -d) && python3 -m http.server 8123 > \"$TMPDIR/server.log\" 2>&1 & SERVER_PID=$!; sleep 1; curl -I \"http://127.0.0.1:8123/index.html?planet=left\"; curl -I \"http://127.0.0.1:8123/index.html?planet=right\"; kill $SERVER_PID; wait $SERVER_PID 2>/dev/null; rm -rf \"$TMPDIR\"`

### What Must Be Checked Manually
- Both large planets remain visible for the full memory scene.
- The chosen guest planet becomes the only dominant large planet after memory.
- The wrong planet does not remain after `?planet=left` or `?planet=right`.
- The transition from orbit to memory to post-memory focus feels continuous rather than abrupt.

### Why This Is Enough for Phase Planning
- Phase 1 is mostly timing/state correctness in an already-rendered static hero.
- Automated coverage can catch syntax and route regressions.
- Final acceptance still needs browser observation, which is best handled in the last plan via a human-verify checkpoint.

<open_questions>
## Open Questions

1. **How strong should the frontmost guest-planet overlap be?**
   - What we know: The chosen planet should visually cover the others after memory.
   - What's unclear: The exact scale/offset that feels premium without crushing text on smaller screens.
   - Recommendation: Leave the numeric layout flexible and calibrate in the final regression plan after both guest branches are viewed.

2. **Should central-planet downward motion be implemented in this phase or preserved as a clean hook for Phase 2?**
   - What we know: User intent clearly wants the center planet to become the invitation affordance.
   - What's unclear: Phase 1 roadmap scope is hero timing, while roadmap Phase 2 owns scroll handoff.
   - Recommendation: Phase 1 should preserve the center-planet handoff path and avoid blocking it, but keep full flow/CTA handoff delivery aligned with Phase 2 requirements if scope pressure appears during execution.
</open_questions>

<sources>
## Sources

### Primary (HIGH confidence)
- Local codebase analysis — `src/main.js`, `src/core/orbit.js`, `styles.css`, `index.html`
- `.planning/ROADMAP.md` — Phase 1 goal, requirements, and success criteria
- `.planning/phases/01-hero-timeline-integrity/01-CONTEXT.md` — locked user decisions for this phase

### Secondary (MEDIUM confidence)
- `.planning/PROJECT.md` and `.planning/REQUIREMENTS.md` — project-level constraints and requirement mapping

### Tertiary (LOW confidence - needs validation)
- None — this research was satisfied by local code and planning artifacts
</sources>

<metadata>
## Metadata

**Research scope:**
- Core technology: static HTML/CSS/JS hero orchestration
- Ecosystem: native browser APIs only
- Patterns: timeline orchestration, orbit geometry ownership, stage-driven CSS hierarchy
- Pitfalls: premature collapse, guest-branch leakage, split ownership of state

**Confidence breakdown:**
- Standard stack: HIGH - no external dependencies or unstable libraries involved
- Architecture: HIGH - existing code already demonstrates the intended module split
- Pitfalls: HIGH - directly observed in current timeline/orbit integration
- Code examples: HIGH - sourced from current repo

**Research date:** 2026-03-18
**Valid until:** 2026-04-17
</metadata>

---
