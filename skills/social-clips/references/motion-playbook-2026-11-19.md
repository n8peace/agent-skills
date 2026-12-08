# Motion playbook notes

Outside guidance, not yet validated on your own films. Source: a public motion design article by Florence (@flxrnc). Use these as brief values to test, not as universal rules.

## Brief with numbers

- Write subject, length, palette hex values, type sizes, shot order, easing curves, holds, bans, checks, and loop or end.
- Replace adjectives like `smooth` with frames, seconds, pixels, and named easing.
- Give readable text about 0.3 seconds per word plus 0.5 seconds.
- Define done as a full render and passed checks.

## Motion

Readable text should not bounce. Things arrive fast and settle slowly; exits can be shorter than entrances. Make every frame deterministic from the timeline. Text is fully in or out, never clipped halfway. Put picture cuts and sound hits on one timing list. A sound can land one frame after its visual cause. Resolve layout collisions before rendering.

## Checks

A still-frame critic cannot detect a frozen film. Measure motion on the rendered file. A frozen stretch should start as a note for review, since a planned still hold may be useful. Review one still round before the full render. Measure sound on the final encoded file. The reviewer should be separate from the builder.

Avoid unmotivated slow zooms, repeated fades, glow blobs, and whip pans. Test whether briefs with numbers reduce fix rounds, and whether a frozen-frame note catches actual misses before making it a blocking check.
