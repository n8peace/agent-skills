---
name: signature
description: Create one distinctive visual asset for a product and test it blind against strong design references. Use for new landing pages, heroes, brand refreshes and clean but forgettable pages.
---

# Signature

A page needs one visual asset that makes the product's idea visible. Build it before the polish pass. Use `taste` for the broader design standard and `reference/inspora-board.md` for public inspiration. Never copy another brand's asset or layout.

## Rules from the reference board

1. Turn the product's promise into an object or visible action. Decoration alone is not a signature.
2. Pick one technique: engraving, halftone, clay 3D, pixel type or another material. Hold it everywhere.
3. Give the asset 35 to 100 percent of the first screen.
4. Echo its line, shape or texture at least three times down the page.
5. Let it affect layout: cross a headline, bleed off an edge or shape the type around it.
6. Tie light or motion to a visitor action or real product state. Provide a still under reduced motion.

## Step 1. Pick the asset type

Stop at the first useful answer.

| Question | Asset | Build with |
|---|---|---|
| Does the product have a live output worth seeing? | Live product moment using real data | DOM, SVG or canvas |
| Does its name or mark contain an object? | Brand object in one illustration style | SVG or a shader |
| Is its promise a change of state? | One object transforming | Canvas or SVG with scroll |
| Is it abstract infrastructure? | A field or system | Shader, Three.js or type |
| Is the voice the product? | Giant type as image | Variable type and SVG text |
| None of these | Character or scene | Original image frames, then animation |

Prefer a real product moment over a decorative object.

## Step 2. Write the art direction card

Save one card per product as `docs/art-direction.md` in that product's repo. Later sessions read it first.

```
Brand:            <name>
One belief:       what the visitor should believe after three seconds
Asset:            type from the table, and the object or action in one sentence
Technique:        one material or illustration method
Why only us:      why another product could not use this asset
Palette:          paper, ink and one accent, with hex values; seven colors max on screen
Type:             display face, size and tracking at 1440; body face
Echoes:           three places the technique returns
Motion:           what responds to the visitor, plus the reduced-motion still
Voice:            three words and one sample line
Never:            two things this brand does not do
```

## Step 3. Explore and build

Make two or three different first screens at 1440 px. Capture each with `scripts/capture.py`. Choose one and record why. Build its three echoes, dark mode, 390 px layout, reduced-motion state and static fallback.

Useful local tools: hand-built SVG for line work, a short WebGL shader for light and fields (`examples/engraving-shader.js`), Three.js for real 3D, video for a motion loop, Playwright for captures, and ImageMagick or ffmpeg for stills. Use only tools available in your environment. The included scripts need Playwright with Chrome or ImageMagick, as noted in their usage text. If a script cannot run in your environment, substitute an equivalent capture and keep the same blind-test conditions.

Motion should demonstrate the product's main action with real output. Ambient movement by itself is weak evidence. Use a still poster for reduced motion. Do not invent customer logos, quotes or data.

## Step 4. Compose the first screen

- Avoid the default text-left, art-right, pill-button and three-cells layout. Let the asset change at least one of those relationships.
- Ground the asset with overlap or a cast shadow. Do not crop it at the content container by accident.
- Vary line spacing and weight with form and shadow. Even stripes read as a filter.
- Keep marks purposeful. Remove made-up ruler numbers, legends and filler labels.
- Clear a zone when art crosses type so lines never cut through letters.
- Show the brand name once. Put the concrete promise near any expressive headline.

Then run the `taste` measure, critique and fix loop.

## Step 5. Blind test

Add your own reference screenshots here. Use three strong first screens from products in a similar category. Keep the files outside the critic's view of the answer key.

```bash
SKILL_DIR=<path-to-this-skill>
SCRATCH=<scratch-folder>
python3 "$SKILL_DIR/scripts/capture.py" "$SCRATCH" --root <site-folder> --wait 3 \
  --swap "Your Brand=>Neutral Name" ours=http://site.test/
python3 "$SKILL_DIR/scripts/blind.py" "$SCRATCH/sets" "$SCRATCH/ours.jpg" \
  <reference-1.jpg> <reference-2.jpg> <reference-3.jpg> --seed 7
mv "$SCRATCH/sets/key.json" "$SCRATCH/key.json"
```

1. Replace names in the capture so the critic cannot recognize the candidate by name. Keep the new name plausible for the asset.
2. `blind.py` makes three shuffled A to D sets with identical size and encoding.
3. Ask three fresh critics, one per set, to read only that set's four files. Request a ranking, scores out of 10, which screen looks agent-made with confidence, the evidence and fixes for the last-ranked.
4. Pass when ours is not last in at least two sets and critics do not identify ours as agent-made in those sets.
5. On failure, fix points raised by at least two critics and repeat with a new seed. After two flat rounds, name the limiting constraint and stop polishing.

## House limits

Respect reduced motion, 44 px touch targets and the product's own design rules. Use real product evidence in the hero.

## Included files

- `reference/inspora-board.md`: public reference observations. Add your own reference screenshots here.
- `scripts/capture.py`, `scripts/blind.py`, `scripts/still.py`: capture and blind-test helpers.
- `examples/engraving-shader.js`: a neutral shader technique example.
