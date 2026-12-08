---
name: artifact-engine
description: Build a daily interactive news piece or a single story chart with consistent design, source checks, screenshots, critic review, and a fixed budget.
---

# Artifact engine

Use your news site's repository as the source of truth. Configure the files below in that repo. Pull its current branch before working on a second machine.

## Read first

1. `BAR.md`: truth floor, design bar, critic budget, and publication time. Set these for your project.
2. `daily/design/DESIGN.md`: scale values, color tokens, type families, and rhythm.
3. Your story visualization guide: which chart fits, allowed data, and truth method.

## Two outputs, one engine

| | Daily piece | Story chart |
|---|---|---|
| What | One interactive page at `/<n>/` | One chart at `/c/<story-id>/` |
| Start from | `daily/design/frame.html` | A chart kind in `tools/charts/` |
| Build | Owning agent plans and writes; coding agent builds | Coding agent picks a kind and fills it from saved sources |
| Check | `verify.py`, `tools/design_lint.py`, screenshots, critic | `verify.py`, design check, fresh visual review |
| Output | Page, `data.json`, cards, post, notes, video | Page and `data.json` with kind, finding, data, units, source, as_of, url, embed_url; list in `/c/latest.json` |

## Steps

1. **Pick:** today's assignment at `daily/assignments/<date>.md` wins. Otherwise use the shared lead if present, then the four tests in your `BAR.md`. Use the event as a peg and explain its context.
2. **Save sources:** run `python3 -I tools/fetch.py <date> <url> <name>` for every source of a number. Configure any required public-data user agent in that tool.
3. **Spec:** state the claim, chart kind, exact copy, and files. Give the coding agent the repo rules, design file, and frame or chart kind.
4. **Check:** run `verify.py` against raw source files and `tools/design_lint.py`. Both pass. Capture 390 and 1440 pixel screenshots in light and dark mode.
5. **Critique:** use coding-agent critics for working rounds and a fresh independent critic for the final call. An off-scale value or overlap blocks publication. Limit rounds using `BAR.md`.
6. **Share set:** one chart per card, tokens at twice their page scale; `post.md` with alt text; `build-notes.md` with workers, round scores, catches, and cuts; `reel.json` with captions at most 45 characters, then `node tools/reel.cjs <date>`.
7. **Budget:** record each day with `tools/costs.py`. A day far above normal signals a stuck loop. Settle definitions and ship the best verified version on the project's schedule.

## Hard rules

- Write your own sentences. Never store publisher text or type a sourced number by hand.
- No em or en dashes in public copy.
- Show the finding on first paint above the fold on a phone.
- Avoid unsupported causal claims about deaths or crimes. A charge is not guilt.
- Disclose a material tool connection when a piece is about its maker.
- This skill prepares output. Your project's release wrapper handles deployment after its own checks.
