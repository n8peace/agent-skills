# Premium UI Teardown

Design reference research for product interfaces and public websites.
Brief: make polished, calm interfaces with responsive materials and broad accessibility.

Researched 2026-10-24. Confidence tags on every claim:
- **[P]** primary source (the company or designer's own post, docs, or code).
- **[S]** secondary source (reverse-engineered style guides, press, reviews). Treat numbers as approximate.
- **[O]** observed product behavior or established platform convention. Verify in the live product before copying exact values.

Read order: Part 2 (the premium floor) is the checklist. Part 3 is the anti-checklist. Part 1 is the evidence. Part 7 covers weight without gamification.

---

## Part 1. Teardowns

### Robinhood (app, Gold, Legend, 2024 rebrand)

What makes it feel expensive:
- **One number is the whole screen.** Portfolio value is the hero, set huge, with nothing competing above the fold except the chart. [O]
- **The chart is the interface.** Press and drag on the line to scrub. The hero number, the change, and the timestamp all update live under your finger, then snap back on release. Robinhood open-sourced the pattern as `spark` (sparkline with scrub listener and an optional dotted baseline for the previous close). [P] github.com/robinhood/spark
- **Numbers roll, they do not swap.** Robinhood open-sourced `ticker`, an odometer-style per-character roll that handles length changes (9999 to 10000) and takes the shortest path around the digit wheel. Drawn straight to canvas with transitions precomputed so the draw loop stays cheap. [P] github.com/robinhood/ticker
- **Whole-screen semantic color.** Green when the day is up, red-orange when down. The chart line, the buy button, and accents all follow. One state color at a time, never both. [O]
- **2024 rebrand by Porto Rocha:** "less is more" against fintech sameness. Black, white, mature neutrals, plus one accent, **Robin Neon** (electric yellow-green, about `#CCFF00`). Sans is **RH Phonic** (Schick Toikka, with small ink traps). Headlines in **Martina Plantijn** serif (Klim). Illustration became thin technical line graphics borrowed from financial charts. Photography became single still-life objects shot like luxury fashion (Lauren Bamford). [P] portorocha.com/robinhood
- **Gold is a material, not a color.** Gold tier shifts the app to black and gold. The physical Gold Card is 17 g stainless steel (a 36 g, 10k-gold version exists for top referrers). Sam Altman publicly cited it as a reference for great design. [P] robinhood.com/creditcard, [S] Benzinga
- **Legend (desktop, Oct 2024):** dense, dark, up to 8 charts, sub-second data, widget layout. Same brand restraint applied to a pro tool. [P] robinhood.com newsroom
- **Haptics:** light tick at scrub start and at discrete snaps, success notification on order fill. Not documented publicly. [O]
- **The cautionary tale:** Robinhood removed its confetti in March 2021 after regulators and Congress called it gamification. Replaced with subdued floating geometric shapes. Delight on money actions reads as manipulation. [P] CNBC, Bloomberg 2021-03-31

Steal: hero number + scrubbable chart, rolling digits, one accent, serif + sans pairing, materials as tiers, no confetti on consequential actions.

### Apple (iOS 26 Liquid Glass, Apple Card, Wallet)

- **Liquid Glass is a layer, not a skin.** Glass goes only on the navigation layer floating above content (tab bars, toolbars, sheets, menus, floating buttons). Content stays opaque. Never glass on glass. Never full-screen glass. [P/S] Apple newsroom 2025-06-09, LiquidGlassReference
- **Variants:** Regular (default, adaptive) and Clear (only over media, with a dimming layer, and bold bright foreground). Do not mix them. Tint only to carry meaning (primary action, state), never as decoration. [S]
- **Light that responds to movement.** Apple: Liquid Glass "dynamically reacts to movement with specular highlights." Highlights come from a light source modeled near the top-left and shift as the device tilts. This is the canonical "reflexive glow." Reduce Motion dials the parallax back. [P] Apple newsroom, [S] AppleMagazine
- **Concentric corners.** Controls now nest concentrically with the hardware and window corners. Child radius = parent radius minus the padding between them. Capsule radius = height / 2. [P/S]
- **Springs, not curves.** SwiftUI's default animation is a spring defined by two numbers: duration and bounce. Presets: `.smooth` (bounce 0), `.snappy` (bounce about 0.15), `.bouncy` (bounce about 0.3), default duration 0.5 s. Springs retarget mid-flight, so every animation is interruptible. [P] WWDC23 "Animate with springs"
- **iOS sheet curve on the web:** `cubic-bezier(0.32, 0.72, 0, 1)` over 500 ms (Ionic's match, used by Vaul). [P] Emil Kowalski
- **Apple Card is design by subtraction.** Titanium, unibody. No number, expiry, CVV, or signature on the card. Front holds only an etched logo and your name, aligned to the chip baseline. The logo is a V-shaped channel so the walls catch light as the card moves. First physical use of a rounded San Francisco. Chip contacts are six pills, concentric with their frame. [P] arun.is/blog/apple-card
- **Wallet/Card app:** spending is color-coded by category, and the digital card's gradient reflects your spending mix. Data becomes material. [O]
- **Type scale (Dynamic Type defaults, pt/leading):** Large Title 34/41, Title1 28/34, Title2 22/28, Title3 20/25, Headline 17/22 semibold, Body 17/22, Callout 16/21, Subhead 15/20, Footnote 13/18, Caption1 12/16, Caption2 11/13. SF optical sizing tightens tracking as size grows. [O] HIG
- **Haptics:** Selection for detents and pickers, Impact (light/medium/heavy/soft/rigid) for collisions and snaps, Notification (success/warning/error) for outcomes. Scale intensity to significance, sync to the visual frame, never the only signal, call `prepare()` before. [O] HIG / UIKit

Steal: glass only on the floating layer, specular light tied to motion, concentric radii, springs with bounce 0 to 0.15, subtraction until only the name remains.

### Linear

- **Color from three inputs.** The 2024 redesign moved theme generation from HSL to **LCH** (perceptually uniform) and cut each theme from **98 variables to 3**: base, accent, contrast. Elevation (background, panel, dialog, modal) is computed from the same space. Contrast is a user dial up to very high. [P] linear.app/now/how-we-redesigned-the-linear-ui
- **Type:** Inter Display for headings, Inter for everything else. [P]
- **Chrome recedes.** Later refresh: warmer, less saturated grays (too warm reads muddy), sidebar "a few notches dimmer" than content, softer dividers, fewer and smaller icons, colored team-icon backgrounds removed, compact rounded tab bar. [P] linear.app/now/behind-the-latest-design-refresh
- **Two quotable rules:** "Don't compete for attention you haven't earned." "Structure should be felt not seen." [P]
- **Process:** about 6 weeks, 3 designers, hundreds of explored screens, stress-tested on the busiest real views (Inbox, Triage, Roadmap) before shipping behind a flag. [P]
- **Speed is the brand.** Keyboard-first, optimistic updates, near-zero animation on frequent actions. [O]
- **Warning:** Linear's 2021 marketing look (black, glowing gradient orbs, gradient text) is now the most copied template on the internet. Copy its restraint and its color math, not its hero. [O]

### Stripe (site and dashboard)

- **Accessible color by math.** Brand colors converted to CIELAB, lightness curves aligned across hues so every hue has the same contrast at the same level. Rule: **5 levels apart passes small text, 4 levels apart passes icons and large text.** Badges shift background and text up one level together. [P] stripe.com/blog/accessible-color-systems
- **Type:** custom variable Söhne at light display weights (about 300) with tight tracking. Open-source stand-in: Inter 300 with `ss01`. Accent indigo about `#635BFF`. [S]
- **One wow moment per page.** The animated WebGL mesh gradient is the single expressive element. Everything under it is calm white, precise grids, and real product UI rendered in code. [S/O]
- **Dashboard:** dense tables, tabular figures, muted chrome, color reserved for status. [O]

### Mercury

- **Dark as positioning.** Three-step background elevation: `rgb(15,15,20)` base, `rgb(25,25,32)` surface, `rgb(38,38,48)` elevated. Text in three steps: `rgb(237,237,243)`, `rgb(170,170,185)`, `rgb(120,120,140)`. Borders are white at 8%. [S]
- **Off-grid weights.** Custom Arcadia / Arcadia Display on a variable axis: headings about 480, body about 420. A deliberate non-default number signals intent. [S]
- **Money is its own type style.** Balances about 28 px / 500 / -0.5 px tracking / line-height 1.0. Labels above them 12 px / 500 / +0.5 px tracking, secondary color. Body line-height 1.625 on dark. [S]
- **Desaturated semantic colors** so green/red/amber sit inside the palette instead of shouting. [S]
- **Cinematic commissioned photography,** cool shadows, warm highlights, vignette. No stock. [S]
- Shimmer is the cheapest way to make an object look premium (UX Planet on Mercury). [S]

### Ramp

- Near-black on warm sand, one yellow or chartreuse CTA, TWK Lausanne at essentially one weight. [S]
- Bakkenbaeck built a "Bento box" product-graphic grid, defined motion expressions, and type scales for internal teams. [P] bakkenbaeck.com/case/ramp
- Lesson: one weight, one accent, one grid. Confidence through fewer decisions. [O]

### Family wallet (Benjamin Hall, "Family Values", benji.org, July 2024)

Three principles: simplicity, fluidity, delight. [P] benji.org/family-values
- **Dynamic tray:** transient actions live in trays that overlay the current screen (context preserved). One focus or one primary action per tray. Each successive tray has a different height so you feel the step change. Header = title + icon that closes or steps back. Trays theme to context (dark in dark flows).
- **"We fly instead of teleport."** Every transition shows the path from A to B. Tabs slide in the direction you tapped. Elements that persist across screens travel, they are never duplicated or re-faded.
- **Text morphs.** "Continue" becomes "Confirm" by keeping the shared "Con" and morphing the rest. Counts update in place. Empty-state text keeps the unchanged words still and swaps only the changed part.
- **Delight-impact curve:** delight potential rises as frequency falls. Frequent paths stay quiet and fast. Rare paths (backup complete, trash, wallet creation) get the flourish.
- **Polish the rare screens too.** One unpolished corner makes the whole product feel unfinished.
- Chart scrub flips the up/down arrow with the value. Stealth mode shimmers to show hidden balances still update.

### Rauno Freiberg (rauno.me, interfaces.rauno.me, Devouring Details)

"Invisible Details of Interaction Design" [P] rauno.me/craft/interaction-design:
- Lightweight actions trigger **mid-gesture**. Destructive ones commit **on release** only. Allow peek without commit.
- Apply gesture deltas immediately, then animate past a threshold. Lag at the start reads as broken.
- Everything interruptible. iOS Settings back-swipe that cannot be interrupted feels worse than the app switcher.
- Spatial consistency: things return to where they came from.
- **Frequency kills animation.** Command menus used hundreds of times a day should not animate. macOS context menus appear instantly and flash the accent on select. Removing motion from a bookmarking app made it feel faster even after the motion was made snappier.
- Keyboard input needs less motion than touch.
- Fidgetability: some surfaces should invite play (AirPods case).
- Fitts: corners are infinite targets. Radial menus equalize distance.
- Don't cancel a slider drag when the finger drifts off the track.

Web Interface Guidelines [P] interfaces.rauno.me:
- Interaction animations **≤ 200 ms**. Dialogs scale from **~0.8**, buttons press to **0.96 to 0.9**, never from 0.
- **No font weights below 400.** Medium headings at **500 to 600**. Never change weight on hover or selected (layout shift).
- Fluid headings, e.g. `clamp(48px, 5vw, 72px)`. `tabular-nums` for tables and timers.
- `pointer-events: none` on decorative glows and gradients. Prefer **radial gradients over blurred shapes** (banding, GPU cost).
- Update real-time values through refs, not React re-renders.
- Focus rings with `box-shadow` so they follow the radius. Hover styles only under `@media (hover: hover)`. Inputs ≥ 16 px on iOS.
- Toggles apply instantly. Optimistic updates with rollback. Feedback appears next to its trigger (inline checkmark after copy).

### Emil Kowalski (emilkowal.ski, Sonner, Vaul, animations.dev)

- **Under 300 ms** for UI animation. A 180 ms select feels better than 400 ms. [P] "7 practical animation tips"
- **ease-out** for enter/exit, `ease` for elegant slow pieces. Built-in CSS curves are too weak; use custom curves (a common pick is `cubic-bezier(0.23, 1, 0.32, 1)`). [P/O]
- Press: `scale(0.97)` on `:active`. Enter from `scale(0.93)` or higher, never 0. [P]
- Tooltips: 125 ms ease-out from `scale(0.97)`, and once one is open, siblings open instantly (0 ms). [P]
- Origin-aware: popovers scale from the trigger (`transform-origin: var(--transform-origin)`). [P]
- Crossfades that look janky: add `filter: blur(2px)` mid-transition. [P]
- Animate only `transform` and `opacity`. Prefer CSS transitions (interruptible, retarget) over keyframes. [P] "great animations"
- Reduced motion: replace movement with a 0.2 s fade, keep the information. [P]
- Review animations the next day with fresh eyes. [P]
- **Sonner:** enter `transform 400ms ease`, stacked toasts offset 14 px per index and scale `1 - 0.05 * index`, swipe dismiss at velocity > 0.11 px/ms with friction past bounds, 4 s auto-dismiss paused on hover and when tab hidden. [P] "building a toast component"
- **Vaul:** `cubic-bezier(0.32, 0.72, 0, 1)` 500 ms, background radius tracks drag progress, 100 ms drag lockout after scrolling to top. [P] "building a drawer component"

### Vercel / Geist

- Geist Sans + Geist Mono. Tokens are named by role and size: `heading-72..14`, `label-20..12` (single line, pairs with icons), `copy-24..13` (multi-line), `button-16/14/12`. Label 14 is the workhorse menu style, Copy 14 the workhorse paragraph. Mono for numbers and code. [P] vercel.com/geist/typography
- Web Interface Guidelines [P] vercel.com/design/guidelines:
  - Hit targets ≥ 24 px (≥ 44 px mobile). Inputs ≥ 16 px on mobile.
  - Spinners/skeletons: show-delay 150 to 300 ms, minimum visible 300 to 500 ms (no flash).
  - Mutations under 500 ms. Never `transition: all`.
  - **At least two shadow layers.** Child radius ≤ parent and concentric. APCA over WCAG 2. Hover/active/focus have more contrast than rest.
  - `color-scheme: dark` on dark themes, `theme-color` meta matches background.
  - Skeletons match final dimensions. `tabular-nums` for comparison. Real `…`, curly quotes, `10&nbsp;MB`, no widows.
  - Currency decimals consistent within a context (0 or 2, never mixed).

### Raycast

- Icon is a **keycap**: the literal thing you press. Red glow (`#FF6363`) plus aluminum texture that nods to Apple hardware. Material metaphor that means something. [P] raycast.com launch week, press kit
- Keyboard-first, instant results, no motion on the hot path, motion reserved for onboarding and extensions store. [O]

### Things 3 (Cultured Code)

- Two Apple Design Awards. Calm white canvas, one blue accent, generous row height, type does all the hierarchy. [P/S]
- **Magic Plus:** a single floating button you can drag to the exact place a new item should go (into a list, onto a day). One control, many outcomes, physical. [S] MacStories
- Completing a task is a small, satisfying check animation with a short delay before the row leaves, so you see the result before it moves. [O]

### Arc / Dia (The Browser Company)

- Color as a stance: the window frame is scenery, tinted by your space, not a gray container. Onboarding treated as an "unboxing." [S] Inverse interview
- Tinted background washes separate panes instead of borders. [S]
- Lesson: personality lives in the frame and the first-run, the content area stays neutral. [O]

### Teenage Engineering

- Hard constraint first: OP-1 is a 2.4 in screen and four encoders, all four parameters always visible and mapped to the knobs. Shallow depth, no menus in menus. [S]
- One type family everywhere, labels small, uppercase, tracked, tabular figures. Five-ish colors, one functional accent (safety orange). 0 radius, no shadows, thin gridlines instead of cards. Fast 100 ms state changes. Exposed mechanism as ornament. [S]
- Lesson: precision reads as luxury when nothing is decorative.

### Paco Coursey

- Built `cmdk` (with Rauno) and `next-themes`. Site paco.me: small type, wide margins, almost no color, writing and work only. The restraint is the portfolio. [O]

### Amie

- "Joyful productivity." Fifteen event color scales as the main navigation aid, todos drag onto the calendar timeline, everything reachable by keyboard. Playful, but the playfulness is in the drag and drop, not in decoration. [S]

### Cash App (Dec 2025 design language)

- Custom **Cash Sans**, the green pushed to fluorescent, a commissioned library of 650+ 3D icons and assets with its own 3D guidelines, 150+ improvements shipped together. [S] Abduzeedo, Design Compass
- Lesson: owning your type and your illustration system is what separates a brand from a template.

### Revolut (Ultra and site)

- Aeonik Pro at weight 500 for all headings, no bold anywhere. Billboard sizes with about -2% tracking. Near-black `#191C1F` + white, pill buttons. Inter body with slight positive tracking. [S]
- Lesson: one heading weight, size does the hierarchy.

### Aesop and luxury editorial web

- Suisse Int'l, deliberately small (h1 about 36 px, body about 12 to 14 px), warm ivory canvas, charcoal text, 0 radius, no shadows, no gradients, no second accent. [S]
- The inversion matters: mass-market shouts with 96 px heroes, luxury whispers and lets photography and space carry the page.

---

## Part 2. The premium floor (checkable rules)

Each rule is pass/fail. A screen that fails 3 or more reads as vibecoded.

### Type
1. **Two families max.** One workhorse sans plus at most one display face (serif or display cut). Pair is chosen on purpose and named in the tokens. (Robinhood: Phonic + Plantijn. Linear: Inter + Inter Display.)
2. **Weights:** body 400 (or a deliberate 420), UI labels 500, headings 500 to 600. Nothing below 400 at body sizes. No 800/900 except one deliberate display moment. Never change weight on hover/selected.
3. **Tracking by size.** Display (≥ 32 px): -1% to -2.5%. Body (14 to 18 px): 0. Small labels (≤ 12 px): +0.5% to +4%, and only uppercase labels get wide tracking.
4. **Line height by size.** Display 1.0 to 1.15. Headings 1.15 to 1.3. Body 1.5 to 1.65 (1.6+ on dark). Labels single-line 1.2 to 1.4.
5. **Scale has 6 to 8 steps total,** ratio about 1.2 to 1.25 for product UI, up to 1.333 for editorial. iOS uses Dynamic Type styles, not hand-picked sizes.
6. **Body text ≥ 16 px web, 17 pt iOS.** Inputs ≥ 16 px so iOS does not zoom.
7. **Every number that changes or compares uses `tabular-nums`** (or a mono). Money gets its own style: larger, medium weight, tighter tracking, small muted label above.
8. **Measure 60 to 75 characters** for prose. Set long-form essays near 65ch.
9. **Real typography characters:** curly quotes, `…`, non-breaking space between number and unit, no widows on headings (`text-wrap: balance`) and no orphans in paragraphs (`text-wrap: pretty`).

### Space and layout
10. **4 px base, 8 px rhythm.** Allowed spacing values: 4, 8, 12, 16, 24, 32, 48, 64, 96, 128. No 13, 18, 22.
11. **Section spacing on marketing pages ≥ 96 px desktop, ≥ 64 px mobile,** and it varies with content weight. Identical padding on every section is a tell.
12. **Left-aligned by default.** Center only short single statements (a hero line, an empty state). Never center paragraphs.
13. **One primary action per view.** Secondary actions are visually quieter (ghost or text). Family: one focus per tray.
14. **Touch targets ≥ 44 pt iOS, ≥ 24 px desktop pointer** (pad the hit area if the visual is smaller).

### Shape and surface
15. **Radius scale has 3 to 4 values** (e.g. 6, 10, 16, full), assigned by element size. Nested corners are concentric: inner = outer minus padding. Pills only for pills (tags, segmented controls, capsule buttons).
16. **Elevation is a system of 3 to 4 surface steps** (base, raised, overlay, modal) computed in a perceptual space (LCH/OKLCH), each step a small lightness change (about 3 to 6 L).
17. **Shadows have at least two layers** (a tight contact shadow + a soft ambient one), neutral or tinted toward the background hue, never pure black at high opacity. On dark UI, prefer a 1 px top highlight (white 6 to 10%) over shadows.
18. **Borders are hairlines:** 1 px at 6 to 12% foreground opacity. If you can see the border before the content, it is too strong ("felt not seen").
19. **No pure `#000` or `#FFF` surfaces for large areas** unless it is a deliberate brand choice (TE). Use near-black (L about 5 to 10) and warm or cool off-white.

### Color
20. **Neutrals + one accent.** Accent covers under 10% of pixels and marks action or the key value only. Status colors (success/warn/error) are desaturated to sit inside the palette.
21. **Contrast by rule, not eyeball:** body text APCA Lc ≥ 75 (WCAG ≥ 4.5:1), secondary text Lc ≥ 60, never use 40% gray body on dark. Stripe's rule: 5 levels apart for small text, 4 for icons and large text.
22. **One semantic state at a time per screen** (Robinhood green or red day), never rainbow dashboards.
23. **Dark mode is designed, not inverted:** separate tokens, lower-chroma accents, `color-scheme: dark`, `theme-color` matches.

### Motion
24. **Durations:** micro (press, hover, toggle) 100 to 150 ms. Small UI (tooltip, dropdown, popover) 150 to 250 ms. Sheets and page transitions 300 to 500 ms. Nothing user-triggered over 500 ms.
25. **Easing:** ease-out for enter, ease-in (faster) for exit, ease-in-out for on-screen movement. Default custom curve `cubic-bezier(0.23, 1, 0.32, 1)`. Sheets `cubic-bezier(0.32, 0.72, 0, 1)`. No bounce or elastic on UI chrome.
26. **Springs for anything gesture-driven,** bounce 0 to 0.15 (SwiftUI `.smooth`/`.snappy`), and they must be interruptible and inherit gesture velocity.
27. **Never animate from zero.** Press 0.97, popover enter 0.93 to 0.96, dialog 0.9 to 0.95 plus fade. Scale from the trigger's origin.
28. **Frequency budget:** actions used many times a day get 0 to 150 ms or no animation. Rare milestones may get a flourish. Money actions never get confetti.
29. **Only `transform`, `opacity`, `filter` animate.** Never `transition: all`. Real-time values update through refs.
30. **Reduced motion keeps meaning:** swap movement for a 150 to 200 ms fade, disable parallax and tilt glows entirely.

### Reflexive light (the "glow that follows you")
31. **Max one reactive light surface per screen** (the hero card, the primary CTA, the Gold card). Everything else is still.
32. **Glow is light, not color:** a radial gradient highlight at 6 to 18% opacity (white, or the material's own hue: gold on gold), 1.5 to 3x the element's short side in diameter, clipped to the element or its 1 px border, `pointer-events: none`, `mix-blend-mode: plus-lighter` or `soft-light`.
33. **Input mapping:** web follows the pointer via CSS variables (`--mx`, `--my`) set on `pointermove` with a ref and smoothed by a spring or lerp (factor about 0.15 per frame), fading out over 200 ms on leave. iOS maps device attitude (CoreMotion roll/pitch, clamped to ±15°) to highlight offset, low-pass filtered so it never jitters, at 30 to 60 Hz. Optional 1 to 3° tilt on the card itself.
34. **Light source is consistent:** top-left by default, as Liquid Glass does. Highlights move opposite to the tilt like real specular reflection.
35. **No reactive light on touch web** (no pointer, no gyroscope without permission prompts). Static highlight instead.

### Data, states, copy
36. **Hero number pattern for any metric screen:** one big tabular number, one change line (signed, colored), one scrubbable chart. Scrubbing updates the hero number live, selection haptic on start, release snaps back.
37. **Numbers animate by rolling digits** (ticker/odometer, 300 to 600 ms, per-digit stagger 20 to 40 ms), never by fading the whole value.
38. **Loading:** delay spinners and skeletons 150 to 300 ms, keep them ≥ 300 ms once shown, skeletons match final layout to the pixel. Optimistic UI for anything that usually succeeds.
39. **Empty states** are one sentence of what will be here, one action to make it happen. No cartoon illustration unless it is your own system.
40. **Copy is specific and calm:** sentence case, verbs on buttons ("Send $40", not "Submit"), numbers over adjectives, no exclamation marks in UI, no "Unlock", "Supercharge", "Seamless". Haptics: selection for detents, light impact for snaps, success notification only on completed consequential actions.

---

## Part 3. Vibecoded tells (2025 to 2026) and fixes

Sources: Adrian Krebs scored 1,590 Show HN sites (22% hit 4+ tells), Hallmark's 42-pattern catalog, prg.sh, 925 Studios, Noqta, Robots on Payroll, plus our own audits.

| # | Tell | Fix |
|---|---|---|
| 1 | Indigo/violet-to-blue gradient hero, `bg-indigo-500` buttons (Tailwind default; Adam Wathan publicly apologized for it in Aug 2025) | Neutrals + one accent derived from something true about the product. Ban purple unless it is the brand. |
| 2 | Inter (or Geist, Space Grotesk) for everything, same face for display and body | Pick a display face with a point of view, or at least use the display optical cut and a second family for headings. |
| 3 | Serif italic accent word inside a sans hero ("Build *beautiful* apps") | One family per line. If you use a serif, use it for the whole headline. |
| 4 | Gradient text (`background-clip: text`) on headlines | Solid text. Let weight and size carry hierarchy. |
| 5 | Aurora blobs, floating orbs, big colored glows behind everything | No ambient glow. Reactive light only, on one object, tied to input (rules 31 to 35). |
| 6 | Glassmorphism soup: blurred translucent cards over gradients, glass on glass | Glass only on a floating nav layer over real content, never stacked, opaque content. |
| 7 | Centered everything, full-viewport hero with badge above H1 ("✨ New: AI-powered") | Left-aligned hero, specific headline, no pill badge unless something is actually new this week. |
| 8 | Eyebrow label on every section (small caps "FEATURES", "HOW IT WORKS") | Use eyebrows at most once per page, or never. A good heading does not need a caption. |
| 9 | Three identical feature cards with icon-on-top, then repeated | Vary the rhythm: one large proof (real screenshot), then a list, then a quote. Content dictates layout. |
| 10 | Lucide icon soup: a thin line icon next to every label, mixed icon sets | Icons only where they speed recognition (nav, actions). One set, one stroke width, sized to cap height. |
| 11 | Emoji as icons or in nav and headings | Remove. Use type or a real icon. Emoji belong in user content only. |
| 12 | Generic shadcn defaults: zinc palette, `rounded-md` everywhere, default ring, default shadows, untouched | Keep the primitives, replace the tokens: your radii, surfaces, shadows, focus ring, type. |
| 13 | Same large radius on everything (cards 24 px, buttons 24 px, inputs 24 px) | Radius scale by element size, concentric nesting. |
| 14 | Soft gray drop shadow on every floating card (0.1 opacity, one layer) | Flat cards separated by space or a hairline. Two-layer shadows only on true overlays. |
| 15 | Colored left or top border stripe on cards | Remove. Status goes in a small label or icon. |
| 16 | Card inside card inside card | One container level. Use spacing and type to group inside it. |
| 17 | Fake stats banner ("10,000+ users", "99.9% uptime", "4.9★") and fake logos | Only real numbers with a source. If there are none yet, show the product instead. |
| 18 | Placeholder names and brands (Jane Doe, Acme, Pulse) and lorem-quality copy | Real, specific sample data from the domain (real ballot measures, real headlines). |
| 19 | Weightless headline: "Build faster. Ship smarter." "Your all-in-one platform" | A line only this product could say, with a concrete noun. |
| 20 | Numbered "1, 2, 3" steps section with circles | Show the actual flow (a short looping video or real screens). |
| 21 | Permanent dark mode with medium-gray body and low contrast | Designed light and dark themes, body contrast APCA Lc ≥ 75. |
| 22 | Fade-up-on-scroll on every block, bounce or elastic easing | One orchestrated entrance at load, then stillness. Ease-out curves, no bounce on chrome. |
| 23 | Fake browser/phone frames drawn in CSS around screenshots | Real device frames from Apple, or frameless screenshots with a hairline and radius. |
| 24 | Pulsing "Live" dots and "New" badges that are always on | Status indicators only when true. |
| 25 | Tables and prices without tabular figures, mixed decimals | `tabular-nums`, consistent decimals, right-aligned numeric columns. |
| 26 | Hover-only affordances, no focus states, `outline: none` | Visible focus ring (`box-shadow`, follows radius), touch-safe affordances. |
| 27 | Straight quotes, `...`, `--`, `z-index: 9999`, `100vw` overflow | Typographic characters, a z-index scale, `100%`/`dvw`. |
| 28 | Uniform section padding and identical page macrostructure (hero, logos, features, testimonials, pricing, FAQ, CTA) | Structure the page around the one thing you want the visitor to believe. Drop sections you cannot fill truthfully. |

Root cause: unconstrained generation returns the statistical median. The fix is always the same: write the tokens and the bans down once (a design.md), feed it to every session, and audit against it.

---

## Part 4. Billionaire, then democratize

What luxury UI looks like when it is for everyone.

1. **Calm is the luxury.** Rich people buy silence: fewer notifications, fewer choices, more space. Ship one primary action per screen, no badges, no streaks, no countdown timers. Calm costs nothing to give away.
2. **Real materials, honestly rendered.** Metal catches light, glass refracts, paper has grain. Use one material per product and let it respond to the user (the reactive glow), but never fake depth that is not in the hierarchy. A $0 user gets the same titanium as the $1M user, it is just pixels.
3. **Precision you can feel.** Aligned baselines, concentric corners, tabular numbers, 16 ms input response, springs that keep your finger's velocity. Nobody notices any single one. Everyone notices when they are missing. Precision is the cheapest luxury to scale.
4. **Generous space, honest density.** Marketing and onboarding breathe (96 px+ sections, 65ch measure). Tools that get used daily (Legend, Linear) are dense but quiet. Luxury is choosing the right density, not maximum whitespace everywhere.
5. **Restraint in delight.** Frequent paths are instant and silent. Rare, meaningful moments (first ballot saved, first briefing played, backup complete) earn one beautiful flourish. Never celebrate spending, trading, or anything with risk. Robinhood's confetti is the line we do not cross.
6. **No dark patterns, ever.** Cancellation as easy as signup. No pre-checked upsells, no fake scarcity, no confirmshaming, no guilt copy. Prices shown in full with consistent decimals. Paywalls are a clear offer, dismissible in one tap. Trust is the premium feature.
7. **Accessibility is part of the finish.** Dynamic Type, Reduce Motion, Reduce Transparency, Increased Contrast, VoiceOver labels, 44 pt targets. The glow turns off, the meaning stays. A luxury product that excludes someone is not finished.
8. **Speak like a concierge, not a growth team.** Short, specific, warm, confident. "Your briefing is ready." not "🎉 Your AI-powered briefing is here!" No jargon, no hype verbs, no exclamation marks. A calm, direct product voice fits this naturally.
9. **Own one thing nobody can copy.** A typeface choice, an illustration system, a photographic style, a signature interaction (Family's tray, Things' Magic Plus, Robinhood's scrub). Templates are copyable. A point of view is not.
10. **Fast on a cheap phone.** The billionaire has the newest iPhone. Everyone else has a 4-year-old Android on a bad connection. Budget: LCP < 2.0 s on mid-tier mobile, no WebGL hero unless it degrades to a static image, glows built from gradients not blur filters. Polish that only works on flagships is not democratized.

---

## Part 5. Reference library

Open these when designing. One line on what to steal.

1. **Rauno, Invisible Details of Interaction Design**: https://rauno.me/craft/interaction-design. Gesture thresholds, interruptibility, frequency vs. novelty.
2. **Rauno, Web Interface Guidelines**: https://interfaces.rauno.me. The checklist for weights, motion scale values, glows with `pointer-events: none`.
3. **Vercel Web Interface Guidelines**: https://vercel.com/design/guidelines. Hit targets, loading timing, layered shadows, APCA, typographic hygiene.
4. **Geist typography**: https://vercel.com/geist/typography. Role-based type tokens (heading, label, copy, button) instead of h1 to h6.
5. **Emil Kowalski, 7 practical animation tips**: https://emilkowal.ski/ui/7-practical-animation-tips. Press scale, origin-aware popovers, tooltip instant-follow, blur crossfade.
6. **Emil Kowalski, great animations**: https://emilkowal.ski/ui/great-animations. What to animate, what never to, reduced motion.
7. **Emil, building a toast (Sonner)**: https://emilkowal.ski/ui/building-a-toast-component. Stacking math, swipe velocity, pausing timers.
8. **Emil, building a drawer (Vaul)**: https://emilkowal.ski/ui/building-a-drawer-component. iOS sheet curve and drag physics on the web.
9. **animations.dev**: https://animations.dev. Emil's course. Spring and easing intuition.
10. **Family, Family Values**: https://benji.org/family-values. Dynamic trays, "fly instead of teleport", text morph, delight-impact curve.
11. **Linear, How we redesigned the Linear UI**: https://linear.app/now/how-we-redesigned-the-linear-ui. LCH theming from 3 variables.
12. **Linear, Behind the latest design refresh**: https://linear.app/now/behind-the-latest-design-refresh. Receding chrome, "structure felt not seen".
13. **Stripe, Designing accessible color systems**: https://stripe.com/blog/accessible-color-systems. Perceptual color levels and the 5-step contrast rule.
14. **Porto Rocha, Robinhood**: https://www.portorocha.com/robinhood. Neutrals + one neon accent, serif/sans pairing, luxury still-life art direction.
15. **robinhood/ticker**: https://github.com/robinhood/ticker. Rolling-digit number animation, shortest-path per character.
16. **robinhood/spark**: https://github.com/robinhood/spark. Scrubbable sparkline with baseline, the Robinhood chart in miniature.
17. **Apple, Animate with springs (WWDC23)**: https://developer.apple.com/videos/play/wwdc2023/10158/. Duration + bounce as the only two spring knobs.
18. **Apple HIG, Materials and Liquid Glass**: https://developer.apple.com/design/human-interface-guidelines/materials. Where glass goes, variants, accessibility fallbacks.
19. **LiquidGlassReference**: https://github.com/conorluddy/LiquidGlassReference. Practical do/don't list and SwiftUI glass APIs.
20. **Apple HIG, Playing haptics**: https://developer.apple.com/design/human-interface-guidelines/playing-haptics. Which haptic for which moment.
21. **Arun Venkatesan, The design of Apple's credit card**: https://arun.is/blog/apple-card/. Subtraction, light-catching engraving, concentric details.
22. **Hallmark AI UI anti-patterns**: https://instagit.com/Nutlope/hallmark/hallmark-anti-patterns-detected.md. 42 tells with severity, use as an audit list.
23. **Adrian Krebs, Scoring Show HN pages for design slop**: https://adriankrebs.ch/blog/design-slop/. Deterministic DOM checks for AI tells, model for our own audit script.
24. **Devouring Details**: https://devouringdetails.com. Rauno's interactive manual with React components for interaction details.
25. **Mobbin**: https://mobbin.com. Real flows from Robinhood, Family, Revolut, Cash App to study screen by screen. Reportedly has an MCP server too, so an agent can pull real screens as context. Check before relying on it.
26. **Design Spells**: https://designspells.com. Micro-interactions and tiny UI details. Steal the one signature moment from here.
27. **recent.design**: https://recent.design. OG images, icons and launch videos. Use it for browser surfaces and launch kits.
28. **Brand Guidelines**: https://brandguidelines.net. Real brand identities and design systems. Open it before writing a DESIGN.md.
29. **deck.gallery**: https://deck.gallery. Well-designed pitch and report decks. Use it for investor decks and release notes as slides.

### Additional design methods

- Give an agent two or three named visual references and the product's design file before a UI edit. A vague request produces generic work.
- Use one warm accent to mark the current state in a dashboard.
- For agent-assisted dashboards, make suggestions visible but secondary to the data and controls.
- For election graphics, pair a calm timeline with inline race bars and clear source labels.
- When matching a supplied Figma file or screenshot, match its layout first, then apply the product's design rules.

## Part 6. Applying the rules

For each product, make a design file with its tokens, bans and one signature interaction. On web projects, add an automated tell scan. On media apps, keep playback and scrub as the main action. On civic information screens, use restrained color and never add delight to a consequential choice. On paid tiers, show value as a material and keep upgrade prompts easy to dismiss.

## Part 7. Weight without gamification

Study the following public references for material, restraint and honest interaction. Do not copy their reward mechanics.

### Apple (beyond Part 1: product pages, keynotes, packaging)

- **One idea per section.** Product pages open with a 2 to 4 word headline at poster scale (about 80 to 96 px, bold, tracking about -0.02em), then the object, then space. Sections alternate black and pale gray. One blue for links. Chrome stays thin; product imagery does the expressive work. [S] Refero and Kombai style references, [O] apple.com
- **Scroll moves the object, not the words.** Scroll-linked sequences rotate or take apart one hero product inside a pinned section. No text column chasing it, no charts. On phones it falls back to stacked stills. [S] scrollytelling analysis, [O]
- **Keynote grammar.** Philosophy before product, benefit before spec, one idea per slide, one sentence the audience can repeat. Since 2020 the events are films: slow camera moves, real places, presenters who never hurry. [S]
- **Packaging as controlled friction.** The box lid falls slowly because the gap between lid and base lets air meter the speed. For the iPod, designers filled a room with prototype boxes and tested pull-tab variants for the exact pulling force. Weight is designed into the first ten seconds. [S] Lashinsky via SlashGear, AppleMagazine
- **How Apple signals weight:** things decelerate as if they have inertia, materials are named plainly ("titanium", "aluminum"), prices are stated once without apology, almost no exclamation marks, and large empty space reads as confidence. [O]
- **Where Apple gamifies:** Fitness has Activity rings (a goal, fine), plus award badges, monthly challenges, and 7-day Activity competitions (the gamified layer, skip). [O]
- Steal: one idea per section, the object as hero, one slow reveal on first run, benefit-first copy.

### WHOOP

- **No screen on the object.** 5.0 and MG (May 2025) are screenless, about 26.5 g, 7% smaller than 4.0. Nothing on the wrist competes for attention; the app is the one surface. [S] the5krunner
- **Three numbers own the home.** Sleep, Recovery, Strain as three dials at the top, each opening its own deep dive (2023 home redesign). Three tiers of disclosure: overview with no charts, trends, then deep data. [P] WHOOP Locker, [S] 925 Studios
- **Color is data, never decoration.** From WHOOP's own guidelines: brand is black and white only. Recovery green `#16EC06` (67 to 100%), yellow `#FFDE00` (34 to 66%), red `#FF0026` (0 to 33%). Strain `#0093E7`. Sleep `#7BA1BB`. Teal `#00F19F` for actions. Background gradient `#283339` to `#101518`. [P] WHOOP Brand & Design Guidelines (developer.whoop.com)
- **Words and numbers get different faces.** Proxima Nova for words (headlines bold, uppercase, 10% tracking). DIN Pro bold for numbers. The numbers look engineered. [P] same
- **Dark by function.** Near-black so colored data pops and a 6 a.m. check is gentle on the eyes. [S] 925 Studios
- **Photography:** athletes mid-effort, dark grade, real training spaces, no smiling stock. [O]
- **Where it gamifies:** Teams with strain, recovery, and sleep leaderboards [P]. Performance Profile streaks for green recovery days, 10+ strain days, and sleep above 70% [P]. April 2026 profile refresh added levels, milestone badges, and cards like "Runner's High" and "Green Monster" [S] Gadgets & Wearables. WHOOP itself says staying green every day is not realistic, which is exactly why a green-day streak is a bad mechanic: it rewards something the body does not fully control.
- Steal: the screenless object, a three-number home, color only as meaning, a separate numeric face, membership framing. Skip: streaks, levels, badges, leaderboards.

### Superhuman

- **Speed is the luxury.** Every action targets under 100 ms, the threshold where people perceive "instant." Keystrokes are pipelined so fast typing never creates duplicate drafts. [S] crm.org, [P] Superhuman blog
- **Keyboard first, Cmd+K teaches.** The command palette shows the shortcut for every action, so the beginner path trains the expert path. [P]
- **"Game design, not gamification."** Rahul Vohra: adding "points, levels, trophies, and badges" "didn't work." Instead: a concrete goal (Inbox Zero), deliberate emotions, rapid controls, toys (a time parser that accepts "in a fortnight"), and flow (archiving shows the next email). [P] blog.superhuman.com/game-design-not-gamification
- **The only reward is beauty.** Reaching Inbox Zero shows a serene full-bleed image meant to evoke calm and awe. No score, no count. [P] same
- **2025 to 2026 identity.** Grammarly renamed itself Superhuman (late 2025), identity by Smith & Diction. Custom family **Super** (Sans, Serif, Mono, drawn as siblings) replaced Inter. Warm cream navigation like paper on a desk, with the content canvas raised above it by an elevation system. Purple was pulled out of selected states because "when it appears on every selected row or tab, it stops feeling like a brand moment." 500+ custom icons. Canvas changes were made cautiously: "The canvas is the user's space." [P] blog.superhuman.com/docs-new-visual-identity, [S] Design Week
- **Watch:** the new identity also adds a friendly "Hero" mascot. That is the part we do not copy. [S] Design Week
- Steal: a 100 ms budget, concierge first run, a Cmd+K that teaches, one beautiful completion state, a scarce accent, a type family with siblings.

### Peloton

- **Hardware as furniture.** 2025 Cross Training Series: swivel screen on every machine, Sonos-tuned speakers, a form-tracking camera on Plus models. [P] onepeloton.com blog
- **Emotion through people, not UI.** Classes are shot in broadcast studios with full camera and lighting rigs. Instructors and licensed music carry the feeling; the UI's job is to get out of the way. [S] Daily Hive, Reviewed
- **Type:** marketing uses a lightly customized MNKY George, first commissioned by Collins, now kept in-house. [S] Fonts In Use
- **Photography:** since the 2023 relaunch, real members in real homes; the bike is no longer the hero. [S] The Clip Out
- **Where it gamifies (heavily):** live output leaderboard, high fives, daily and weekly streak badges up to 10 years, milestone badges up to 10,000 workouts, Club Peloton points and levels, on-air shout-outs. Members report feeling let down when a milestone ride gets too few high fives. Critics call the stack habit-forming. [S] Pelobuddy, Anne Helen Petersen
- **Lesson:** take Peloton's production values and human warmth. Never its scoreboard. A leaderboard turns a private practice into a public ranking. A streak turns one missed day into a loss.

### Weight, not gamification (checkable rules)

Each rule is pass/fail. Weight comes from mass, restraint, and trust, never from rewards.

1. **Mass in motion.** Everything decelerates. Spring bounce 0 to 0.1 on chrome. Large surfaces (sheets, cards) move slower than small ones (chips, toggles). Nothing pops, wobbles, or pulses for attention.
2. **100 ms or it is broken.** Every frequent action responds within 100 ms, optimistic where it usually succeeds. Speed is the first luxury.
3. **One idea per screen.** One hero object or number, one primary action, then space.
4. **Color is meaning.** Brand lives in neutrals. Color appears only to encode data or action. If it encodes nothing, remove it.
5. **Numbers get their own face.** A dedicated numeric style (tabular, engineered or mono) for every metric. No decorative counters.
6. **Plain nouns, no hype.** Copy names what a thing is and does. No superlatives, no exclamation marks, no "Crushed it."
7. **One slow reveal.** First run may have one unhurried, controlled-friction moment. Every later visit is instant.
8. **Concierge first run.** Onboarding asks what the person needs, delivers one real outcome in the first session, and says so honestly when the product is the wrong fit.
9. **Completion is quiet beauty.** Finishing shows a settled state: one sentence, a check, or a still image. Never a score.
10. **Progress is reflection, not reward.** Trends show what changed and why. Nothing counts consecutive days or awards anything.
11. **Private by default.** You are compared with your past self. Groups are opt-in, chosen by you, and never ranked publicly.
12. **Promise only what you keep.** Price, upgrade, and cancellation terms are written once and honored. Silent edits to a promise are a severity-one bug.
13. **The user's space carries no brand.** No logo on the canvas, no watermark on exports, accent kept out of routine selected states.
14. **Sound and haptics are rare and low.** One haptic on commit, none on routine taps. No celebration sounds. Silence is the default.
15. **Complete before beautiful.** Fundamentals ship first. A premium surface over a missing basic reads as pretension.

### Ban list: gamified and cheap patterns

| Banned | Why it cheapens | Dignified alternative |
|---|---|---|
| Streaks and "don't break your streak" | Turns rest into failure, one miss into a loss | A weekly reflection ("4 sessions this week"), rest days shown as normal |
| Badges, trophies, achievement walls | Extrinsic rewards crowd out the real reason (Vohra) | At a true milestone, one written line, once ("A year of briefings. Thank you.") |
| Points, XP, levels for usage | Turns behavior into currency | Show the outcome itself (time saved, measures understood) |
| Leaderboards, public rankings, like counts on private activity | Comparison and social debt | Private trends against your own past; opt-in groups without ranks |
| Confetti, fireworks, emoji bursts | Reads as manipulation on anything consequential (Robinhood 2021) | A settled state: check mark, one sentence, a still image |
| Cartoon mascots and "buddy" characters | Infantilizes the user | The product's own plain voice, real photography |
| Progress bars as rewards ("Profile 60% complete!") | Manufactured incompleteness | Ask only what you need, then stop. Bars only for real work (uploads, required setup) |
| FOMO timers, countdown offers, "only 3 left" | Fake scarcity, pressure | A fixed price that stays. Real end dates stated once, no ticking clock |
| Red badges and unread counts on non-urgent items | Manufactured anxiety | A quiet in-app digest. Badges only for messages from a person |
| Guilt pushes ("We miss you!", "Your streak is at risk") | Guilt as a retention tool | One user-scheduled notification, silence otherwise |
| Spin-to-win, mystery boxes, variable rewards | Slot-machine mechanics | Predictable value, every time |
| Confirmshaming ("No thanks, I hate saving") | Disrespect | "Not now" |
| Hype copy ("Level up!", "Unlock", "Supercharge") | Sounds like a growth team | "Done." "Saved." "Ready." |

### Built for the elites, shared with everyone

- **Pricing pages:** every tier gets the same materials (type, motion, polish). Tiers differ by capacity, never by dignity. Full prices with consistent decimals, monthly and annual shown honestly side by side. No "most popular" ribbons, no fake strike-through anchors. What paid adds is listed in plain nouns. The cancel path is visible on the pricing page itself. Membership framing (WHOOP) where it is true: you pay for the service, not for features held hostage.
- **Onboarding:** concierge for everyone, automated. One to three questions, then one real outcome in the first session (Superhuman's Inbox Zero). A top tier may add a human call; the free path follows the same script, written as carefully. One slow reveal, then speed.
- **Free tiers:** complete and generous for one job, not a crippled demo. No nags, no countdowns, no watermarks. An upgrade prompt appears only at a real limit, once, dismissible in one tap. Test: a free user should be able to recommend it without embarrassment.
    - Welcome screen: Wabi. Search: Corner ("Where to tonight?" plus one ask box). Onboarding: Duolingo (pacing only, not the mascot).
    - Tab bar: GO Club (floating pill tab bar over a photo card). Paywall: Opal ("Your first week" timeline before the price).
    - Slider: Her 75 (ruler slider with a live date range). Notifications: Rainbow (permission ask that lists what you get).
    - Streak: Dudel Draw (banned pattern, see it only to do the dignified version). Progress: Waterllama (one big number over a fill shape).
    - Buttons: Yazio. Code input: Bump (four boxes, number shown above).
