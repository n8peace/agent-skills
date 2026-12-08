---
name: social-clips
description: Turn a product's audio or output into a checked vertical short with synced visuals, verified numbers, licensed music, captions, and a clear end card. Also covers short launch films.
---

# Social clips

The screen shows what the voice says when it says it. Give each spoken number its own visual beat. Nothing on screen should make a claim the audio or source does not support.

For a daily clip, use the pipeline below. For a 15 to 22 second music-only launch film, read `references/launch-films.md`. Use `references/morning-briefing-app.md` as a sample profile template, then fill it with your own product's sources and assets. Read your renderer's vertical video and data rules before building.

## Pipeline

1. Pick a complete 15 to 30 second thought with two to four concrete facts. Use the product's chapters or cards to find sentence boundaries. Choose a slice with stakes a stranger understands at once.
2. Save the public audio listeners hear and the corresponding script in the clip folder.
3. Extract the span to 16 kHz mono WAV. Run a word-level transcription tool, align it with the script, and take digits from the approved script because transcription often mishears numbers.
4. Write `beats.json`: `{start, end, said, visual, data_ref, on_screen}` for each fact. Start a visual about 0.15 seconds before its key word.
5. Save a verified source for every on-screen number. Make `verify.py` compare the rounded number against both script and source. Remove any number without a matching source. Match chart time ranges to spoken ranges.
6. Build at 1080 by 1920 and 30 fps in the product's palette, type, and chart style. Prefer real footage or the product's own output. Show the shipped UI as it is and move the camera toward the relevant action.
7. Run the renderer's check with zero errors. Snapshot each beat start and midpoint, inspect at 360 px width, and run a visual critique. Ship only at 8 of 10 or better. Write `REVIEW.md`.
8. Render, then master near -14 LUFS integrated and -1 dBTP. Recheck sound and picture sync.
9. Package `meta.json` with source, slice, beats, checks, license, and AI voice status; a contact sheet; and `post.txt` with one factual line and a few relevant tags.
10. Post only through an approved account and format. Set required synthetic-media labels. Confirm each post is live and alert on failure. Get a new approval for a format outside the standing scope.
11. Log views, average watch percentage, shares, and tagged arrivals at one and seven days. Change one thing each week.

## Product first

Real footage or output fills most of the frame. Frame zero shows the product mid-action with a one-second hook. Type is secondary, at most one short line per beat. Do not redraw shipped screens as generic cards, shrink them under large type, or cover a chart line. Push in toward the tap or detail that matters, then ease out. Use `references/product-first.md` in the `daily-video` skill for capture and camera checks.

## Visual defaults

- Start with the strongest move or result before a logo. Each beat has a small label, one big number, a change arrow and sign, and a line drawn only when the voice supports a chart. Never rely on color alone.
- Use one consistent transition. Hold the final state of a beat at least 0.7 seconds.
- Burn phrase-level captions of two to five words in large high-contrast type. Keep key content inside the central 900 by 1400 area and away from platform controls.
- Use licensed product music first. Keep it about 12 to 18 dB below speech and duck it further under voice. Record the license.
- End with the real app icon, one accurate benefit line, and a store badge or site. For market content, include a small financial-information disclaimer.

## Hard rules

No unverified number or invented series. No unlicensed music. Use fresh data and varied hooks so each clip is original. Do not expose private on-screen details. Do not post, schedule, create an account, or use a posting key outside the owner's authorization. Use plain punctuation without em or en dashes. Keep the final video, contact sheet, metadata, and source project; remove disposable render caches.

## Lessons

A screen recording can drift away from the chart while the voice still discusses it. Align visual beats to word timings. A quiet slice produces a weak film even with polished motion; change the slice before the layout. Test text at phone size and check motion in the rendered file, not only in still frames. Use `references/motion-playbook-2026-11-19.md` and `references/motion-numbers-2026-11-19.md` as starting values, not proven performance claims.
