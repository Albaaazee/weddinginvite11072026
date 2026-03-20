# Phase 4: RSVP Interaction Polish - Research

**Researched:** 2026-03-19
**Domain:** Client-side RSVP validation, companion-field behavior, and end-to-end regression coverage for a static HTML/CSS/JS wedding invite
**Confidence:** HIGH

<user_constraints>
## User Constraints (from project state and completed phases)

### Locked Decisions
- Проект остается статичным HTML/CSS/JS лендингом без backend и без перехода на framework/runtime с build-step.
- Космическая art direction уже утверждена и не должна заменяться ради RSVP-полировки.
- Hero и основная continuation-часть уже приняты как рабочая база; Phase 4 не должна расползаться в редизайн уже согласованных сцен.
- Route CTA уже закрыт в `Phase 3`; в этой фазе его нужно только не сломать во время финального regression QA.
- RSVP сейчас остается front-end only: допустимы client-side validation, inline guidance и локальный payload flow, но не новая серверная отправка.

### Claude's Discretion
- Насколько явно подсвечивать invalid states у полей и fieldset-оберток, не ломая мягкий визуальный тон invite.
- Нужно ли добавлять минимальные semantic/ARIA связи для ошибок и companion-поля, если это улучшит читаемость и понятность.
- Какие smoke-checks и ручные шаги включить в финальный regression-план, чтобы покрыть `?planet=left` и `?planet=right` без лишнего scope creep.

### Deferred Ideas (OUT OF SCOPE)
- Persist/submit RSVP в backend, Telegram, Google Sheets или другую внешнюю систему
- Новые пользовательские сценарии RSVP beyond current fields
- Переработка hero timing, route CTA architecture или continuation layout beyond regression-safe touch-ups

</user_constraints>

<research_summary>
## Summary

Phase 4 лучше всего планировать как короткую завершающую фазу из двух планов: сначала укрепить именно client-side RSVP validation contract, затем отдельно прогнать финальный invite-flow QA по обеим guest-веткам с ручным checkpoint на реальном устройстве. Текущая база уже содержит почти все нужные сущности: `initRsvpForm()` в `src/main.js`, `data-rsvp-form` и `[data-error-for]` в `index.html`, а также `rsvp-*` selectors в `styles.css`. Поэтому правильный путь здесь не “строить новую форму”, а закрыть оставшиеся UX-щели: stale success/error states, более явная invalid-state связь с конкретными полями, companion toggle reset, и финальная regression проверка всего invite после Phase 3.

Практический вывод: основная логика уже есть, но сейчас validation скорее блокирует submit, чем ведет пользователя через исправление ошибок. Для `RSVP-01` стоит усилить именно feedback loop: сброс ошибок на change/input, явное состояние invalid у affected controls, и чистый возврат формы в valid-state без зависших сообщений. Это можно сделать внутри существующего `initRsvpForm()` без выноса в новые модули и без изменения payload contract.

Второй важный вывод: финальная фаза должна официально закрыть не только форму, но и общий landing regression risk. У проекта уже есть накопленные незавершенные roadmap-планы для Phase 1/2, поэтому Phase 4 plan имеет смысл явно включить final QA на обоих URL-ветках, hero handoff, continuation readability, route CTA, companion toggle и успешный/ошибочный RSVP path. Это даст контролируемый finish без незапланированного редизайна.

**Primary recommendation:** Планировать `Phase 4` двумя планами: `04-01` для client-side RSVP validation polish и `04-02` для end-to-end regression QA с blocking human checkpoint и только точечными post-QA фиксам.
</research_summary>

<standard_stack>
## Standard Stack

The established libraries/tools for this domain:

### Core
| Library | Version | Purpose | Why Standard |
|---------|---------|---------|--------------|
| Browser DOM APIs | built-in | RSVP field selection, validation state wiring, ARIA attribute updates | Already used in `src/main.js` and enough for this phase |
| `FormData` | built-in | Build RSVP payload after successful validation | Already the canonical payload path in the project |
| CSS selectors + media queries | built-in | Calm invalid/success styling and mobile readability | Current RSVP presentation already lives in `styles.css` |
| Static HTML semantics | built-in | Form grouping, legends, error nodes, data hooks | Existing markup already has the right validation anchors |

### Supporting
| Library | Version | Purpose | When to Use |
|---------|---------|---------|-------------|
| `CustomEvent` | built-in | Preserve local RSVP submit flow after validation passes | Keep current `"rsvp:submit"` contract intact |
| `URLSearchParams` | built-in | Re-check both `?planet=left|right` guest branches during final QA | Necessary for regression coverage, not for new features |
| `python3 -m http.server` | built-in | Local smoke server for branch verification on desktop and phone | Already used in previous phases and fits this static repo |

### Alternatives Considered
| Instead of | Could Use | Tradeoff |
|------------|-----------|----------|
| Existing `initRsvpForm()` | New form abstraction/module | More structure, but unnecessary scope for a final polish phase |
| Existing inline errors | Toasts/modal validation | More dramatic feedback, but too app-like for the invite tone |
| Manual + smoke regression checks | Full browser test framework | Stronger automation, but disproportionate setup cost for a static single-page invite at this stage |

**Installation:**
```bash
# No additional packages required for this phase
```
</standard_stack>

<architecture_patterns>
## Architecture Patterns

### Pattern 1: Keep RSVP Logic Centralized in `initRsvpForm()`
**What:** All RSVP validation, companion toggle handling, error state resets, and submit gating should stay inside the existing initializer.
**When to use:** Any change to required-field behavior, conditional companion logic, or success/error status text.
**Example:**
```js
form.addEventListener("submit", (event) => {
  event.preventDefault();
  clearErrors();
  // validation + payload
});
```

### Pattern 2: Use Existing Markup Hooks Instead of New Form Architecture
**What:** Reuse `[data-rsvp-form]`, `[data-companion-wrap]`, `[data-companion-input]`, and `[data-error-for]` instead of inventing new wrapper systems.
**When to use:** Any task that needs to connect JS validation to a visual error surface.
**Example:**
```html
<span class="rsvp-error" data-error-for="attendance" aria-live="polite"></span>
```

### Pattern 3: Express Validation Tone Through CSS, Not Louder Copy
**What:** Preserve current calm Russian copy and tune clarity through state styling, spacing, and invalid outlines/backgrounds.
**When to use:** Any improvement to form usability that could otherwise become too utilitarian or aggressive.
**Example:**
```css
.rsvp-error {
  color: rgba(255, 193, 198, 0.95);
}
```

### Anti-Patterns to Avoid
- **Building a fake backend flow:** out of scope and risks mixing product work into a polish phase
- **Adding sticky or modal RSVP UI:** conflicts with the existing calm landing-page tone
- **Using final QA to reopen earlier visual redesign work:** Phase 4 should regression-check, not restart hero/continuation design
- **Replacing existing form hooks with a new architecture:** unnecessary churn for a static page
</architecture_patterns>

<dont_hand_roll>
## Don't Hand-Roll

Problems that look simple but have existing solutions:

| Problem | Don't Build | Use Instead | Why |
|---------|-------------|-------------|-----|
| Conditional companion behavior | New reactive form layer | Existing `toggleCompanionField()` inside `initRsvpForm()` | The current code already models the dependency correctly |
| Submit success path | New API abstraction or queue | Existing local payload + `"rsvp:submit"` event dispatch | Satisfies current milestone without backend scope |
| Final route verification | New map service or deep-link helper | Existing `initRouteButtons()` and current Yandex URL | Already accepted in Phase 3 and should remain stable |

**Key insight:** Phase 4 is about tightening the feedback loop around the existing RSVP system and proving the full invite still works, not about introducing new platform or interaction layers.
</dont_hand_roll>

<common_pitfalls>
## Common Pitfalls

### Pitfall 1: Validation Blocks Submit but Does Not Help Recovery
**What goes wrong:** Users see an error after submit, but the form gives little immediate feedback while they correct the field.
**Why it happens:** Error nodes are cleared only on submit and not tied to field-level interaction.
**How to avoid:** Clear and re-evaluate relevant field errors on radio `change` and text `input`, and surface invalid state directly on the affected controls/group.
**Warning signs:** Error text lingers after the user has already corrected a field, or success state survives a new invalid edit.

### Pitfall 2: Companion Toggle Leaves Stale State Behind
**What goes wrong:** The companion name stays required, invalid, or visually highlighted after the user switches back to “Нет”.
**Why it happens:** Hidden-state reset is incomplete.
**How to avoid:** Clear value, `required`, error message, and invalid markers every time companion mode is turned off.
**Warning signs:** Hidden companion field still blocks submit or keeps showing old validation residue.

### Pitfall 3: Final QA Becomes a Scope Vacuum
**What goes wrong:** End-to-end QA becomes a pretext to reopen accepted hero and continuation design decisions.
**Why it happens:** Regression planning lacks a tight phase boundary.
**How to avoid:** Limit fixes to objective breakage, readability regressions, or validation-flow issues directly tied to `RSVP-01`.
**Warning signs:** Tasks start rewriting hero timing or continuation composition instead of closing validation and regression.
</common_pitfalls>

<code_examples>
## Code Examples

Verified patterns from project source:

### Existing RSVP Submit Gate
```js
// Source: src/main.js
if (hasError) {
  status?.classList.add("is-error");
  if (status) {
    status.textContent = "Пожалуйста, заполните обязательные поля.";
  }
  return;
}
```

### Existing Companion Toggle Contract
```js
// Source: src/main.js
companionWrap.hidden = !hasCompanion;
companionInput.required = hasCompanion;
```

### Existing RSVP Error Surface
```html
<!-- Source: index.html -->
<span class="rsvp-error" data-error-for="companionName" aria-live="polite"></span>
```
</code_examples>

## Validation Architecture

### Practical Test Strategy for This Repo
- The repo still has no formal browser/unit test harness, so Phase 4 should combine quick structural checks with targeted real-device QA.
- Validation logic is concentrated in `src/main.js`, which makes `node --check` plus grep verification effective for spotting most accidental regressions.
- Because the landing has personalized branches, final QA should still cover both `?planet=left` and `?planet=right`.

### Recommended Commands
- **Quick command:** `node --check src/main.js && rg -n "initRsvpForm|data-rsvp-form|data-error-for|companionName|attendance|hasCompanion|earlyArrival" src/main.js index.html && rg -n "rsvp-fieldset|rsvp-companion|rsvp-error|rsvp-status|rsvp-submit" styles.css`
- **Full command:** `TMPDIR=$(mktemp -d) && python3 -m http.server 8123 > "$TMPDIR/server.log" 2>&1 & SERVER_PID=$!; sleep 1; curl -I "http://127.0.0.1:8123/index.html?planet=left"; curl -I "http://127.0.0.1:8123/index.html?planet=right"; kill $SERVER_PID; wait $SERVER_PID 2>/dev/null; rm -rf "$TMPDIR"`

### What Must Be Checked Manually
- Invalid RSVP submissions show clear inline guidance without turning the form into a harsh error state.
- Companion toggle correctly reveals, requires, clears, and hides the companion field.
- Hero -> continuation -> route CTA -> RSVP still feels coherent on phone in both guest branches.
- Success path and error path of RSVP both read clearly on a real mobile screen.

### Why This Is Enough for Phase Planning
- The phase is front-end polish, so the highest risks are interaction feedback quality and regression across the existing landing.
- DOM/static checks can catch structural drift, while the manual checkpoint closes the UX gap that grep cannot prove.

<open_questions>
## Open Questions

1. **Should invalid state styling live mostly on field wrappers or directly on the native inputs?**
   - What we know: The user needs clearer inline guidance.
   - What remains on discretion: the exact balance between subtle wrapper emphasis and more direct input highlighting.

2. **Should final QA explicitly fold the still-open Phase 1/2 regression concerns into one last pass?**
   - What we know: Roadmap still shows `01-03` and `02-03` open.
   - What remains on discretion: whether to document them as superseded by the final regression plan or leave them as separate historical TODOs.
</open_questions>

<sources>
## Sources

### Primary (HIGH confidence)
- Local codebase analysis — `src/main.js`, `index.html`, `styles.css`
- `.planning/ROADMAP.md` — Phase 4 goal, success criteria, and plan slots
- `.planning/STATE.md` — current phase transition state and known blockers
- `.planning/REQUIREMENTS.md` — `RSVP-01` requirement definition

### Secondary (MEDIUM confidence)
- `.planning/phases/03-mobile-detail-stability/03-RESEARCH.md` and Phase 3 summaries — accepted continuation and CTA constraints carried into final QA

### Tertiary (LOW confidence - needs validation)
- Final perceived clarity of invalid/success states on a real phone after implementation
</sources>

---
