---
name: competitors
description: Research competitors and whitespace for a product using dated evidence, a repeatable scorecard, and a public App Store snapshot.
---

# Competitors

Use this for product decisions, not unsupported public claims about rivals.

## Source of truth

Read the product's rules, shipped facts, and prior research. Keep dated analysis at `research/<product>-competitors-<YYYY-MM-DD>.md` in your product repo. Keep a small measurable snapshot at this skill's `data/<product>.json`. Copy `data/example.json` and replace every placeholder before refreshing. The report holds judgment and links; JSON holds measurable fields. Missing data stays null, never zero.

## Research loop

1. Search live pages for 10 to 15 plausible substitutes, including adjacent habits and new launches. Date and link material claims. Mark unknowns.
2. Pick five by reach, overlap with the reader's job, and product quality. Explain the next three exclusions. Treat closed products as historical benchmarks.
3. For each rival, record price, platforms, format, personalization, questions, sources, first-use flow, onboarding, traction, and what users praise or criticize. Paraphrase reviews with sample sizes and dates.
4. Compare the five with the product as shipped and with the proposed build. Label unshipped features. Say where rivals win.
5. Find 5 to 8 gaps none of the five fills well. Link evidence, estimate value for one named reader, and give one concrete move per gap. Estimate effort using your available tools, then mark now or later.
6. Give the moves to the product's owner. Do not edit another product's implementation from this skill.

## Refresh and metric

Refresh monthly and when a rival launches, closes, or changes materially. Use live research for claims and run `python3 -I refresh.py <product>` from this folder for the snapshot. The script uses Apple's public iTunes lookup API for US ratings and counts and its search API for approximate rank on shared terms. It appends each read to `data/log.jsonl`. Search order is only a proxy for App Store rank.

Update `whitespace_moves_shipped_by_quarter` only after a move ships. Track that count and the product's shared-term rank against the five rivals. If both stay flat for three reads, change the selected moves and record why. Do not infer causation from small rank changes.

## Never

- Never name rivals in public keyword fields, invent reviews, make unsupported claims, or spend money.
- Never store full publisher articles. Keep own-word facts, links, and only short verified quotes when needed.
- A public refresh needs no login, sign-up, download, or private analytics.
