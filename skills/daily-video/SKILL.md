---
name: daily-video
description: Choose and build one useful marketing video per day for the product with the greatest video need. Covers selection, brief, storyboard, checks, critics, handoff, shelf, and review.
---

# Daily video

Choose the product by need, not a fixed rotation. Use `social-clips` and its launch-film reference for the actual film recipe, and a renderer for the build. A video may be offered to the owner; their personal posting remains their choice.

## Project files

Create a `daily-video/STATE.md` for the need order, next pointer, plan, review date, and misses; `daily-video/log.csv` for one row per video; an inventory of real footage, brand assets, links, music, and rules; a facts file for each product; and a visual failure checklist. Your facts file here: list the claims you allow in public copy. These are inputs you maintain in your own project, not files supplied by this skill.

## Product first

Real app footage or output fills most of the frame. Frame zero is mid-action and readable in a second. Put the product name on screen early. Keep text short and secondary. Show shipped screens as they are, with a camera push toward the relevant action. Never cover important UI or a drawn chart line. Use `references/product-first.md`.

## Loop

1. Read the state and choose the app with the fewest good films left, excluding either of the last two days. Two misses in a row hold a product until the state file names new footage or a new shape.
2. Read its inventory, facts, and latest log rows. Choose one idea that does not repeat its last video.
3. Write a one-page brief: idea, beats, real material per beat, sources for claims, end card, and music. Make four stills from real material: first frame, product explanation, product beat, payoff. Check empty space, tiny text, and cropping before a blind critic sees them. Under 7 of 10, a major visual failure, or the wrong product identified with words blurred means change the idea.
4. Build a 1080 by 1920, 15 to 30 second film with licensed music and a real end card. An audio product includes its own audio and synced captions. Write `camera.json` with target box and zoom per beat; check no important UI is cut.
5. Run the project's film, storyboard, number, and copy checks if available. Target loudness near -14 LUFS. Watch the full film with sound and a phone-width contact sheet.
6. Ask two fresh blind critics to use the same scoring anchors and failure checklist. Both must score at least 7 with no major rule failed. Allow at most three fix rounds. Then record a miss and change the next attempt's shape. A visual critique supplements the blind critics.
7. Send the owner or orchestrator one file either way. A pass includes the film, `cover.png`, a factual caption, tagged link, scores, and visual review line. A miss is labeled `MISS`, gives the best cut or storyboard and the scores, and has no posting caption or link. Remove any wrong fact, private detail, or unlicensed sound even from a miss.
8. Add a log row and move the pointer. Later read whether the owner posted it and its one and seven day results. Every two weeks, rank shapes by what the owner posted and what reached the intended audience. Drop weak shapes and test new ones.

## Video shelf

Keep a stable ID per film so favorite and delete marks stay attached. A favorite informs future format choices after a fresh facts check. A delete removes the shelf copy through the project's own safe workflow; keep source and history according to the project's retention rules. Do not assume a private gallery, script, or scheduled job exists. If you build one, test that mobile save and undo feedback appears near the action.

## Done

A passed film plays with sound, both critics scored at least 7, every claim is sourced, and the log and pointer are current. A miss has its reason in the state file and is visibly labeled as a miss. A daily scheduled run starts only after the owner authorizes its route and scope. `references/scheduled-run.md` is a generic job checklist.

## Rules and lessons

Do not post to personal accounts, spend, create accounts, or use a person's voice or likeness without authorization. Never lower the bar to preserve a streak. Use plain punctuation without em or en dashes. A plain screen holds attention briefly; show its one meaningful action. At phone size, show one or two real lines, not a full paragraph. Leave visual content behind caption-safe bands. If multiple polished cuts score the same, change the idea or footage. A planned still hold is fine; an accidental frozen stretch is not.
