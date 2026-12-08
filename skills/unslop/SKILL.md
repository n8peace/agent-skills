---
name: unslop
description: Give an app or site a distinctive visual concept, explore three directions, render at real device size and critique generic design tells. Use for new screens, redesigns and pages that look templated.
---

# Unslop

A polished screen can still look generic. Start with a world that belongs to the product, then explore, render, critique and refine. Use `taste` for the quality floor, `references/tells.md` for the audit and `signature` when the world needs a hero asset.

## Component libraries

Use kits such as shadcn blocks or Ruixen for craft parts inside the chosen world: an accessible accordion, spring or haptic tap. Restyle them fully. Do not take an entire hero, pricing section or feature grid as the page layout.

## Step 1. Find the world

Do not start from adjectives such as clean, modern or premium. Choose three character words from the product and its users. Ask what place, object, craft or ritual the product is about. Write six candidate concepts, then keep the strongest. Examples:

- A running app: athletics track, lane lines, bib numbers and a scoreboard.
- A sleep app: a village whose windows go dark one by one.
- A news app: a print room, archive box or local broadcast desk.
- A civic information app: ballot paper, official marks and careful typography.

The concept passes only if a stranger could guess the kind of product from one screenshot with words blurred, it gives answers for type, layout, color, illustration and motion, it shows the product working, and another unrelated product could not use it just as well.

## Step 2. Three directions

Build three different versions of one key screen. Give them different layouts and type, not only different colors. Render each at a real device size. Put them side by side, choose one and record the reasons. Do not blend them.

## Step 3. Design the whole product in that world

The concept drives type, layout, color, illustration, texture and motion. Borrow layout from a real artifact of the world. Keep one illustration technique and one accent. Tie motion to real state. Use exactly one bold move per screen and make the other decisions quieter.

Give each screen one sentence stating its purpose. Remove dashboard tiles that support no decision and landing sections with no real content. Build and critique a landing-page hero before finishing the rest of the page. Keep `taste` floors: 44 px touch targets, reduced motion, real data and direct copy.

## Step 4. Render and critique

Render the chosen direction on a phone and desktop in light and dark themes. Run the grep and visual checklist in `references/tells.md`. Give an independent critic only the screenshots and tell list. Ask which tells are present, whether the product kind is clear with words blurred and for a 1 to 10 score against the references.

## Step 5. Refine and pass

Fix each present tell, re-render and re-critique. Pass with zero unaddressed tells, the correct blurred-word guess, a score of at least 8 and three named decisions a template would not contain. If two passes stay flat or the product kind is misread, return to Step 1. Keep one lead element roughly twice the size of secondary elements and use at most three visual sizes.

Save the chosen concept in `docs/art-direction.md` in the product repo. Follow the project's own release process after checks pass.
