---
name: taste
description: Apply a clear design standard to a product UI, page or visual. Use for new surfaces, redesigns, polish passes and visible front-end changes.
---

# Taste

Aim for a polished, calm product that feels substantial and remains accessible. Use confident type, real materials, deliberate motion and direct copy. Avoid streaks, badges, confetti, points and cartoon rewards. Study public references for craft without copying their brand systems.

## Load first

1. `reference/house.md`: spacing, type, surfaces, browser kit and bans.
2. If available, the `impeccable` skill and its craft floor. This skill remains usable without it.
3. As needed: `reference/teardown.md` for public design references, `reference/motion-and-materials.md` for web and SwiftUI recipes, and `reference/toolkit.md` for library evaluation. `reference/audit-2026-10.md` is a reusable audit template.
4. For web work, check Vercel's Web Interface Guidelines against the changed files. Keep headings and buttons in sentence case and avoid em dashes in customer copy.

## Peer bar

Use a strong real product as a side-by-side reference at the same width. On a marketing page, begin with these measurements and adapt with a written reason: generous section spacing, one two-line hero headline, one short subline, one primary action, a restrained accent, hairline borders and a consistent grid. Measure word count, section padding and type sizes. A useful reference is a homepage around 500 words, with cards that use a heading and about 20 words.

## The loop

1. **Before.** Screenshot at 390 and 1440 px in light and dark themes. Run `scripts/tellscan.js` in the page and record the tell count and a 1 to 10 score. Measure the hero font size, body word count and section top padding with computed styles.
2. **Direction.** For a new screen, redesign or landing page, run `unslop` first. For smaller work, choose two or three named reference screens or details. State what the visitor should believe, the product's personality lever and what pattern each reference contributes. Make two or three cheap directions for a new surface and pick one. For a landing page or hero, use `signature` to build one product-specific asset before polishing.
3. **Build to the floor.** Apply `house.md`, the product's own design tokens and the relevant rules in `teardown.md`. Remove extra fonts, accents, sections and decoration before adding new elements.
4. **Polish.** Check: one clear hero; tabular numbers; one meaningful reactive light surface at most; designed press, hover, focus, loading, empty and error states; favicon, share image, 404, selection and theme color; direct copy; performance on an older phone and slow connection.
5. **Verify.** Repeat screenshots at both widths, both themes and reduced motion. The tell count must be zero or each remaining tell needs a one-line reason. Ask an independent critic to score screenshots against `house.md` and `teardown.md` Parts 2 and 3 without seeing your reasoning. Pass at 8/10 or better. Below that, fix and repeat. After two flat passes, name the constraint and ask the owner to resolve it. If the page is clean but forgettable, return to `signature`.
6. **Report.** Give the owner before and after screenshots, score change and tell-count change. Follow the project's own release process for any deployment.

## Always

- Keep one palette per product in its design file and tokens. Define it before a new UI change if missing.
- Use one accent, at most two type families, one reactive light surface and one primary action per view.
- Design mobile first. Use 44 px touch targets and respect reduced motion and reduced transparency.
- Show real content and real numbers. Do not decorate with invented evidence.
- Spend enough effort on multiple directions, an independent critique and a second polish pass.
