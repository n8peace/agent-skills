---
name: liquid-glass
description: Use translucent materials legibly in SwiftUI and on the web, and write concise data cards in standard notation. Use for glass controls, video overlays, charts and data chips.
---

# Liquid Glass and card notation

Use translucent material only where it improves hierarchy, and convey data with standard notation instead of long sentences.

Two rules in one skill, because they always ship together: the card's material, and the card's words.

## Part 1. The material

### What Apple says (primary sources, read Nov 25, 2026)
- Liquid Glass is a floating layer for controls and navigation. It blurs what is behind it, picks up its color and light, and reacts to touch. developer.apple.com/documentation/technologyoverviews/adopting-liquid-glass
- HIG Materials: "Don't use Liquid Glass in the content layer." Use it sparingly. Don't stack glass on glass. developer.apple.com/design/human-interface-guidelines/materials
- Two variants. **Regular** blurs and adjusts luminosity for legibility; use it when there is a lot of text. **Clear** is highly see-through; use it only over rich media (photos, video).
- Over bright content under clear glass, add a **35% dark dimming layer**. Use vibrant label colors. Never the quaternary label level on glass.
- Reduce Transparency, Increase Contrast and Reduce Motion change the effect. iOS 26.1+ also lets people pick Clear or Tinted glass. Test custom glass under each.

### Our reading
- A data card over the host video is a floating panel, not page content. We treat it like Apple treats a sheet over video: **regular-style glass** (blur plus a luminosity and tint layer), because it carries text and numbers. Clear glass only for small controls with an icon or one word (the chip, Ask, CC).
- Glass is the material, not decoration. One glass layer at a time. No glass inside glass, no gradient borders, no glow.
- Legibility beats translucency. If a frame makes text fail contrast, the tint gets darker; the text never gets thinner or dimmer.

### SwiftUI (iOS 26+)
```swift
if #available(iOS 26, *) {
    card.glassEffect(.regular.tint(.black.opacity(0.35)), in: .rect(cornerRadius: 17))
} else {
    card.background(.ultraThinMaterial, in: .rect(cornerRadius: 17))
        .background(Color.black.opacity(0.35), in: .rect(cornerRadius: 17))
}
```
- `glassEffect(_:in:)` defaults to `.regular` in a capsule. `Glass.clear`, `.tint(_:)`, `.interactive()` for things you touch.
- Several glass views: wrap them in `GlassEffectContainer(spacing:)` (Apple: best performance). Morph with `glassEffectID(_:in:)` and a `@Namespace`.
- Apply `glassEffect` after other look modifiers. Text on glass uses `.primary` / `.secondary` (vibrant), never custom grays.
- If your app supports an iOS version before 26, keep the `#available` fallback.

### Web (the honest version)
iPhone Safari cannot do Apple's lensing. SVG displacement in `backdrop-filter: url()` renders nothing in Safari while `@supports` still says yes, and Safari won't run SVG filters on live video. So the web card is blur plus saturate plus tint, and we say "glass look", not "Liquid Glass", in anything public.

```css
.glass {
  background: rgba(16, 15, 13, 0.52);            /* tint: the legibility layer */
  -webkit-backdrop-filter: blur(22px) saturate(160%);
  backdrop-filter: blur(22px) saturate(160%);    /* write values directly, never var() (iOS 18.0-18.2 bug) */
  border: 1px solid rgba(255, 255, 255, 0.16);
  box-shadow: inset 0 1px 0 rgba(255, 255, 255, 0.22),  /* top edge highlight */
              0 8px 24px rgba(0, 0, 0, 0.28);
}
@supports not ((backdrop-filter: blur(1px)) or (-webkit-backdrop-filter: blur(1px))) {
  .glass { background: rgba(20, 20, 24, 0.88); }
}
@media (prefers-reduced-transparency: reduce) { .glass { background: rgba(20, 20, 24, 0.9); } }
@media (prefers-contrast: more) { .glass { background: rgba(10, 10, 12, 0.94); border-color: rgba(255,255,255,.5); } }
```
- Safari does not support `prefers-reduced-transparency`. So the default must already pass contrast on its own; the media query is a Chromium extra.
- Performance over video: at most two glass surfaces on screen, none nested, never animate the blur radius. Animate transform and opacity only.
- Start numbers (tune by measurement): blur 16 to 24 px, saturate 130 to 180%, tint 0.45 to 0.6 dark, 1 px white border at 0.12 to 0.2.

### The contrast check (required, it can fail)
1. Capture the card over the **brightest** and the **darkest** frame of the real video (or a white and a black stand-in frame).
2. For each text color, compute the effective background: the blurred frame pixels under the text box, composited with the tint. Use the worst (lightest) pixel in the box, not the average.
3. Pass: 4.5:1 for body text, 3:1 for text 24 px+ or 19 px+ bold and for chart lines and up/down marks against the glass.
4. Repeat with the no-backdrop fallback and with reduced transparency on.
5. Fail means darker tint. Log the numbers with the screenshots.

## Part 2. The words: standard notation

Cards say it with numbers and marks people already read, not sentences.

| Card | Write | Not |
|---|---|---|
| Market | `S&P 500  6,512.3  ▼ −41.2 (−0.63%)` | "The S&P 500 closed lower than its previous close." |
| Weather | `Austin  72° / 54°F  ☀︎  Rain 10%` (H/L when space is short: `H 72° L 54°`) | "Sunny with a high of 72." |
| Calendar | `9:30 AM  Standup · 30 min` | "You have a standup at nine thirty." |
| Score | `Lakers 112  Celtics 108  Final` (winner bold) | "The Lakers beat the Celtics." |
| Rate / econ | `Fed funds  4.25-4.50%  ▬ hold` | "The Fed kept rates the same." |
| Topic | one figure plus a short label: `Unemployment  4.1%  ▲ 0.1 pt` | a summary sentence |

Rules:
- **Real minus sign** `−` (U+2212), never a hyphen. Plus sign shown on gains: `+12.4 (+0.19%)`.
- **Never color alone.** Up is green plus `▲` and `+`; down is red plus `▼` and `−`; flat is muted plus `▬`. Colors must still pass 3:1 on the glass.
- Change in parentheses as a percent; points or pts outside. Two decimals for percent, the source's precision for levels.
- **Tabular numbers** everywhere (`font-variant-numeric: tabular-nums`; SwiftUI `.monospacedDigit()`).
- Units people know: `°F`/`°C`, `%`, `H`/`L`, `Rain 10%`, `min`, `pt`. Time in the viewer's locale.
- **Locales:** format with `Intl.NumberFormat` / `DateTimeFormat` (web) or `FormatStyle` (Swift) using the show's locale. Spanish: `6.512,3  ▼ −41,2 (−0,63 %)`, `72° / 54 °F`, `9:30 a. m.` Never hand-build separators.
- The one-line sentence becomes a 1 to 3 word label (`Close`, `Today`, `Final`, `Next up`), or goes away when the numbers say it.
- Every number on a card comes from the source data the card already carries. Notation never adds a number we don't have. Story-visuals' truth rules still apply.

## Never
- Glass on glass, or glass for a whole page background.
- Calling the web version "Liquid Glass" in public copy.
- Thinner or lighter text to "feel glassy".
- A card filled with made-up or guessed numbers to have something on screen. No real data means the chip only.
