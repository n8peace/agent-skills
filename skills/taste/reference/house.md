# House design standard

Use one shared quality floor. Let each product choose its own display face, accent and material. A stricter product design file wins.

## Skeleton

**Spacing.** Use a 4 px base: 4, 8, 12, 16, 24, 32, 48, 64, 96, 128. Start with 96 px section padding on desktop and 64 px on phones for marketing pages. Use a 16 px phone gutter and a 60 to 70ch prose measure.

**Type scale.** 12, 14, 16, 20, 24, 32, 48, 64, 96 px. iOS uses Dynamic Type styles. Use no more than two families: one sans for UI and body, plus a display face. Body weight 400, labels 500, headings 500 to 600. Reserve 700+ for one display moment. Track display type at -1% to -2.5% and uppercase labels at +2% to +4%. Use tabular figures for numbers that change or compare.

**Radii.** Use 0, 8, 16 or a full pill. Keep nested corners concentric.

**Surfaces.** Prefer near-black and warm off-white over pure black or white on large areas. Use three elevation steps. Borders are 1 px hairlines at 6 to 12% ink. Flat content needs no shadow. Use a contact and ambient shadow on overlays only.

**Color.** Neutrals plus one product accent, under 10% of pixels, for action or key values. Design light and dark modes. Keep body text at APCA Lc 75+ or WCAG 4.5:1+.

**Motion.** Content appears on first paint. Motion explains state changes. Use 100 to 150 ms for micro feedback, 150 to 250 ms for small UI and 300 to 500 ms for sheets. Use springs for gestures. Avoid animating from zero or using `transition: all`. Reduced motion uses a short fade.

**Reflexive light.** One reactive surface per screen at most. Use pointer tracking on desktop, tilt on native iOS and a static highlight on touch web. Keep it subtle and disable motion under reduced-motion settings. See `motion-and-materials.md`.

## Browser kit

Every web product needs a branded favicon set, a 1200 x 630 share image, a designed 404, selection color, visible focus ring, theme-color metadata and a usable scrollbar. Use the product's real imagery and a consistent footer signature if the product family has one.

## Build floor

- Give icon-only buttons accessible labels and visible focus rings.
- Make touch targets at least 44 px with 8 px between them. Do not depend on hover.
- Use SVG icons rather than emoji. Avoid sideways phone scrolling and never disable pinch zoom.
- Reserve media space before it loads so layout shift stays under 0.1.
- Compose smaller components instead of boolean props that switch a component's behavior.

## Personality card

Fill this in per product in its own design file:

| Product | Display face | Accent | Material or signature | Public reference |
|---|---|---|---|---|
| <your product> | <face> | <hex and role> | <one product-specific moment> | <reference and what you borrow> |

Geist and Hanken Grotesk are useful web sans options. Match the chosen font to the product, not this skill.

## Hard bans

Purple defaults, gradient text, aurora blobs, glass on glass, centered paragraphs, three identical icon cards, emoji in UI chrome, fake stats or logos, placeholder names, weightless taglines, fade-up on every block, always-on urgency badges, `outline: none` without a replacement, confetti on money or risk, and dark patterns. Show progress as a calm fact, not a reward.
