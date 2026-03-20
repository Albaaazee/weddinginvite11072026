---
phase: 08
slug: final-star-scene-audio
status: draft
shadcn_initialized: false
preset: none
created: 2026-03-20
---

# Phase 08 — UI Design Contract

> Visual and interaction contract for the final star scene and audio layer.

---

## Design System

| Property | Value |
|----------|-------|
| Tool | none |
| Preset | not applicable |
| Component library | none |
| Icon library | none (CSS / inline SVG only) |
| Font | `Great Vibes`, `Cormorant Garamond`, `Manrope` |

---

## Spacing Scale

Declared values (must be multiples of 4):

| Token | Value | Usage |
|-------|-------|-------|
| xs | 4px | Star-label offsets, inline icon gaps |
| sm | 8px | Button internals, compact copy gaps |
| md | 16px | Default control spacing |
| lg | 24px | Card padding, grouped controls |
| xl | 32px | Finale content stack gaps |
| 2xl | 48px | Major section separation |
| 3xl | 64px | Page-level breathing room |

Exceptions: none

---

## Typography

| Role | Size | Weight | Line Height |
|------|------|--------|-------------|
| Body | 16px | 500 | 1.65 |
| Label | 14px | 600 | 1.45 |
| Heading | 32px | 600 | 1.05 |
| Display | 56px | 500 | 0.95 |

---

## Color

| Role | Value | Usage |
|------|-------|-------|
| Dominant (60%) | `#040A1B` | Finale sky, deep background, screen fade |
| Secondary (30%) | `#0C1634` | Panels, chips, audio control surfaces |
| Accent (10%) | `#E1C38B` | Bright named stars, key outlines, primary contact emphasis |
| Destructive | `#E6A3AF` | Error or muted-disabled warning only |

Accent reserved for: named stars, the active audio control state, and the most important contact/action affordances only.

---

## Copywriting Contract

| Element | Copy |
|---------|------|
| Primary CTA | `Связаться с нами` |
| Empty state heading | `Новая звезда уже на нашем небе` |
| Empty state body | `Если дополнительные данные не загрузились, ваш ответ всё равно сохранён, а эта страница уже знает, что вы с нами.` |
| Error state | `Не удалось усилить финальную сцену`: `Показываем локальную версию без дополнительной подгрузки.` |
| Destructive confirmation | `Выключить музыку`: `Звук можно будет включить снова в один тап.` |

Attendance-aware finale copy contract:
- attending: warm anticipation, gratitude, shared-day tone
- declined: softer gratitude, belonging-without-pressure tone
- companion present: explicitly mention that two brightest stars now видны вместе

---

## Registry Safety

| Registry | Blocks Used | Safety Gate |
|----------|-------------|-------------|
| none | none | not required |

---

## Additional UI Rules

- The final scene must feel like a cinematic continuation of the invite, not a popup or admin success screen.
- Named stars should be clearly brighter and more legible than ambient stars.
- Contact actions must be thumb-friendly on phone and remain tappable over the star background.
- Audio controls must stay compact, explicit, and never overlap the named-star focal zone.
- The default state should remain visually complete even if aggregate count or autoplay enhancement fails.

---

## Checker Sign-Off

- [ ] Dimension 1 Copywriting: PASS
- [ ] Dimension 2 Visuals: PASS
- [ ] Dimension 3 Color: PASS
- [ ] Dimension 4 Typography: PASS
- [ ] Dimension 5 Spacing: PASS
- [ ] Dimension 6 Registry Safety: PASS

**Approval:** approved 2026-03-20
