---
name: <station-name>
description: <Product> station: <one sentence on the job>. Use when <triggers: schedule name or request phrases>.
---

# <Station name> (<Product>)

**Goal:** <the one outcome, in the product's own words, tied to its north star>.
**Runs:** <schedule or trigger>. **Budget:** <max tokens / turns>. **Owner:** <foreman session>.

## Nothing to do?
`<script or command>`: if it prints `skip`, log a skip and stop.

## Inputs (read only these)
- `FACTORY.md` (state line for this station)
- <file or command, with a line range or a size cap>

## Steps
1. <step>. Worker: <script | Haiku | Codex gpt-5.6-sol | Sonnet | Opus>.
2. <step>. Worker: <...>.

## Check
`<command that can fail>` or <named look with a pass rule>.
Good looks like: <one concrete example or link to a past good run>.

## Log and report
Append to `factory/log.jsonl`; update this station's line in `FACTORY.md`; report to <foreman> in 5 lines or fewer.

## Never
- <station-specific limits; spending, account changes, public posts and deletion require the owner's approval>

## Lessons
- <date>: <what failed, the rule it became>
