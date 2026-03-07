# F1 2026 Suzuka Prep Site — Prioritized Improvements

This document synthesizes findings from three domain analysts (mobile-ux, content-ia, visual-motion) who independently reviewed the F1 2026 Suzuka info site. Each finding was stress-tested by a challenger agent. The target user is an **F1 newbie on a smartphone**, prepping for the **Suzuka GP (March 26-28, 2026)** and likely browsing on spotty circuit WiFi. Improvements are ranked by **impact x effort** for that specific persona.

---

## Top 10

**1. Render-blocking Google Fonts @import causes blank screen on slow WiFi**
Five Google Font families loaded via a single `@import` in CSS block all rendering — users on congested Suzuka circuit WiFi could stare at a blank screen for 5-10+ seconds before any content appears. Japanese fonts (Shippori Mincho B1, Zen Old Mincho) can be 2-4MB each. Switch to `<link rel="preload">` with `font-display: swap` and consider subsetting Japanese glyphs to only those actually used.
— Files: `app/styles/app.css:1`, all HTML `<head>` sections
— Impact: **H** / Effort: **M**
— Proposed by: **mobile-ux**

**2. Oshi quiz does not scroll to top on question advance**
The marquee interactive feature (推し診断) never scrolls the viewport after advancing questions. On a 375px phone, the question text + 4 options exceed the viewport — after tapping an answer near the bottom, the new question renders off-screen. Users think the quiz is broken. Fix is a single `scrollIntoView()` call.
— Files: `app/scripts/pages/oshi.js:109-118`
— Impact: **H** / Effort: **L**
— Proposed by: **mobile-ux**

**3. Results page has no fetch timeout or offline fallback**
`fetchJson()` uses no `AbortController` timeout and has no offline detection. On race weekend at Suzuka (80,000+ fans sharing WiFi), the skeleton loader animates forever with no error message or retry prompt. This is the page users will most want during the actual event.
— Files: `app/scripts/pages/results.js:24-34`, `app/styles/app.css:1713`
— Impact: **H** / Effort: **M**
— Proposed by: **mobile-ux**

**4. "ルール解剖" uses 2025 data while site targets 2026 season**
The rules page teaches 2025-specific component limits (e.g., MGU-H: 4 units) — but MGU-H is eliminated in 2026. A newbie absorbing these "rules" before attending a 2026 race will have internalized outdated and misleading information. No cross-reference to the 2026 regulations page exists.
— Files: `src/data/f1-rules/f1-rules.md:26-37`, `src/data/regulations-2026/regulations-2026.md`
— Impact: **H** / Effort: **M**
— Proposed by: **content-ia**

**5. 13 flat nav items with no grouping overwhelm newbies**
The hamburger menu lists 13 undifferentiated Japanese labels — from introductory ("F1の魅力") to deeply technical ("タイミング画面解剖") — as equal peers. A first-time visitor faces decision paralysis with no sense of where to start. Group into 2-3 labeled sections (e.g., "F1を知る" / "レースを理解する" / "鈴鹿に備える").
— Files: `app/scripts/base-layout.js:4-18`
— Impact: **H** / Effort: **M**
— Proposed by: **content-ia**

**6. Multiple interactive elements have touch targets under 44px**
`.btn` (~32px), `.filter-pill` (~23px), `.chip` (~23px), and `.oshi-back` (~27px) all fall below Apple HIG / WCAG 44px minimum. With cold hands at an outdoor March circuit, small targets cause frustrating mis-taps. Add `min-height: 44px` to these elements.
— Files: `app/styles/app.css:638, 682, 924, 527`
— Impact: **H** / Effort: **L**
— Proposed by: **mobile-ux**

**7. No guided reading order or "start here" for newbies**
Every content page is a dead-end — no "next page" / "previous page" links. The site never communicates a logical learning path (F1の魅力 → ルール解剖 → 戦略 → チーム図鑑 → 鈴鹿 → タイミング → 推し診断). Newbies browse randomly or give up after 1-2 pages. Add sequential navigation at page bottoms.
— Files: All `app/pages/*.html`, `app/scripts/base-layout.js`
— Impact: **H** / Effort: **M**
— Proposed by: **content-ia**

**8. Hero sub-labels fail WCAG AA contrast**
`--text-dim` at `rgba(255,255,255,0.4)` on dark backgrounds (~#08080c) yields ~4.0:1 contrast — below the 4.5:1 WCAG AA threshold for text under 18px. Affected labels carry meaningful info: "KM/H", "SOFT"/"MED", "ICE"/"Electric", "2026 Power Unit". Bump to `rgba(255,255,255,0.55)` or use `--text-muted`.
— Files: `app/styles/app.css:2089, 2236, 2243, 2283`
— Impact: **M** / Effort: **L**
— Proposed by: **visual-motion**

**9. Infinite animation loops drain battery and distract**
Three heroes run forever: start-light sequence loops via `createTimeline({ loop: true })`, timing tower re-randomizes every 2.2s via uncleaned `setInterval`, and power-split seam pulses via CSS `infinite` keyframe. On a phone at Suzuka where battery conservation matters, these are wasteful. Cap to 3-4 cycles or pause off-screen with IntersectionObserver.
— Files: `app/scripts/heroes.js:212, 259`, `app/styles/app.css:2215`
— Impact: **M** / Effort: **L**
— Proposed by: **visual-motion**

**10. Four heroes are invisible (opacity:0) without JavaScript**
`.flag`, `.tire`, `.grid-bar`, and `.power-ring` default to `opacity: 0` in CSS, relying on JS to animate them in. If JS fails (network hiccup, script error on bad WiFi), 4 of 9 pages show a blank hero gap. Set `opacity: 1` as CSS default and only hide via a `.js-ready` class added by JS.
— Files: `app/styles/app.css:2142, 2268, 2397, 2171`
— Impact: **M** / Effort: **L**
— Proposed by: **visual-motion**

---

## Honorable Mentions

- **Triple-stacked SVG drop-shadow filters on power arcs** — 3 chained `drop-shadow()` per arc create 6 GPU blur passes during animation. Collapse to single drop-shadow for nearly identical visual at 1/3 cost. (visual-motion, M/L)

- **Advanced pages lack difficulty signals or prerequisites** — Strategy and timing pages assume prior knowledge but nav gives no difficulty indication. Add "この記事は〇〇を読んだ後がおすすめ" labels. (content-ia, M/L)

- **Suzuka page lacks "attending the GP" bridging content** — Revised after challenger feedback: not a full travel guide, but a short "当日に向けて" section (~15 lines) linking education to live experience. (content-ia, M/L)

- **Content overlap between "ルール解剖" and "レース運営"** — ~30-40% overlap on SC/VSC/flags/penalties. Draw a clear boundary: rules = what they ARE, operations = who enforces and HOW. (content-ia, M/M)

- **Teams grid animation outlier at 700ms** — Revised after challenger feedback: only the teams grid is too fast (700ms vs. 900-2600ms siblings). Bump to ~1000ms. Other heroes' metaphor-matched easings are correct. (visual-motion, L/L)

- **No viewport-fit=cover causes letterboxing on notched iPhones** — Revised after challenger feedback: purely cosmetic. iOS automatically prevents content from going behind the notch without `viewport-fit=cover`. Dark-theme letterbox bars are noticeable but not a usability issue. (mobile-ux, L/L)

---

## Unresolved Disagreements

- **visual-motion tasks were not formally locked.** All 5 visual-motion findings (#6, #8, #9, #11, #13) remained in "pending" status and were never marked completed — the agent did not confirm responses to challenger feedback. The findings are included based on their original + revised descriptions, but they did not go through the full defend-or-revise cycle that mobile-ux and content-ia completed. Tasks #8 (drop-shadows) and #13 (animation timing) were revised in subject line only; the challenger's specific critique may not have been fully addressed.

- **#16 scope (Suzuka visit info)** was significantly narrowed after challenger feedback (from "full travel guide" to "10-15 line bridging section"). The original content-ia proposal called this "the biggest content gap" — the revised version is more modest but better scoped.
