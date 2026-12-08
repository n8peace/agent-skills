---
name: scope
description: Scope work in tokens, choose a suitable model for each lane, and identify the critical path. Use for estimates, build plans, release plans, and roadmap sizing.
---

# Scope in tokens

Agents run in parallel, so hours don't decide speed. Tokens do, and they also decide cost. Every scope answers three questions: how many tokens, on which model, and what is the real critical path.

## Steps

0. **Correct from the past.** Before estimating, read the factory log (`factory/log.jsonl`, or `scopes.jsonl` beside the plan). For each lane type (UI, backend, live media, payments, review), take the median of actual tokens divided by estimate. Multiply the new estimate by it, and say which correction you used and how many past runs it rests on. With fewer than 3 past runs of that type, use no correction and say so.
1. **Split the work into lanes** that can run at the same time. A lane has its own check (test, build, screenshot, listen) and touches files no other lane touches. Lanes that share files run one after another.
2. **Pick the worker per lane:** the cheapest that does it well.
   - Script (no model) for checks, counts, fetches, "did it go live".
   - Small model (Haiku) for finding files, reading logs, bulk extraction.
   - Coding agent (Codex `gpt-5.6-sol`; `gpt-6-sol` for hard lanes) for code whose check is mechanical.
   - Mid model (Sonnet) for scoped drafts, critics, release steps.
   - Top model (Opus) for judgment: the foreman, design, payments, security, public words.
3. **Estimate tokens per lane, re-reads included.** Split the coding agent from Claude, and Claude by model.
4. **Name the critical path.** Usually it's not tokens. It's people (keys, picks, approvals), outside reviews (an app store), and shared hardware (one simulator). Say which more lanes would help and which wouldn't.
5. **Dates only where someone outside sets them** (store review, a launch day, a price deadline).
6. **Log actual tokens beside the estimate** when the work ships, one line per lane: `{"date","lane_type","estimate","actual","model"}`. Step 0 reads it next time (factory log).

## Output shape

| Lane | Coding agent | Claude |
|---|---|---|
| (a) ... | <estimate and model> | <estimate, model and task> |
| **Total** | **N M** | **N M (Opus, Sonnet, Haiku)** |

Then: the share of the weekly limit it uses, the critical path in 3 to 5 bullets, and the outside dates.

## Never

- Hours or days as the size.
- One model for everything because it's the default.
- A swarm where lanes edit the same files.
