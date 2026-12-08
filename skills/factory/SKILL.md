---
name: factory
description: Run repeatable product jobs as small stations with a named worker, check, log and success metric. Use when creating stations, scheduling runs, choosing models or reviewing token efficiency.
---

# Factory

Use a short, fresh session for each repeated job. Give it a fixed prompt and stop when its check passes. Avoid long sessions that carry unrelated history from one job to the next.

## 1. The parts

- **Station:** one repeated job, written as a skill in the product repo. Use `station-template.md` beside this file. Keep the main file under 150 lines; put detail in `references/` and read it only when a step needs it.
- **Floor plan:** `FACTORY.md` at the product repo root. List stations, schedules, models, budgets, checks and last results. Every run reads it first.
- **Foreman:** the product's coordinating session. It plans, judges and reads reports. It starts station work in fresh runs.
- **Log:** `factory/log.jsonl` in the product repo, one line per run: `{"date","station","result":"pass|fail|skip","check","proof","model","minutes","run_id","started_at","metric_name","metric_value","input_tokens","output_tokens","estimated_usd"}`. A run with no log line did not happen.
- **Optional monitoring:** if you use a monitoring service, give each station a check-in. Send its run ID, result, metric, model and token use without printing the check-in URL or key. This skill does not include a monitoring integration.
- **Shared stations:** keep reusable station skills in one shared location. Keep product settings in `factory/config/<station>.md` (accounts, voice, numbers, links). Do not copy a shared skill into each repo.

## 2. Running a station

1. **Fresh session, small prompt.** Use `Run the <station> station for <product>. Follow <path-to-station>/SKILL.md.` Keep the prompt prefix stable for cache reuse. Give the run a unique ID and pin the model when the scheduler supports it. Do not rely on a changing default model.
2. **Read the floor plan, station and named inputs only.** Read the ranges needed for this run.
3. **Exit early.** If the scripted "nothing to do" test is true, log `skip` and stop.
4. **Do the steps** with the worker each step names.
5. **Run the check.** Use a command that can fail or a named visual or audio check with a pass rule. Log pass or fail and send the optional monitoring check-in. If the same failure happens twice in a row, stop and write the dead end in Lessons.
6. **Report in five lines or fewer** to the foreman: result, proof and next step.
7. **Context cap.** Stop before half the context window or one day. Write state to `FACTORY.md` and start fresh.

## 3. Choose a worker for each step

Pick the least expensive worker that can do the step well. Name it in the station.

| Step | Worker |
|---|---|
| Check, count, fetch or deployment verification | Script |
| Find files, read logs or bulk extraction | Small model or coding agent |
| Code change with mechanical check | Coding agent; read its summary, diff stat and check output |
| Scoped draft or fix with a clear test | Mid model |
| Judgment, public words, design or trust-critical decision | Strong judgment model |
| Architecture or migration across repos | Strong judgment model, with owner approval for the scope |

Use a coding agent when a test, build or screenshot check is cheaper to review than every line of its work. Return a failed check to that agent once with the failure text. Record repeated handoffs in Lessons. For parallel agents, cap each run at three; give each one files, output shape and word cap. Require reports under 200 words.

**Scope in tokens.** Estimate tokens per step and model, not hours. Log actual tokens beside the estimate so the next estimate improves. Use your own usage export or ledger; no private ledger script is included here.

## 4. Quality per token

- **Quality:** the station check passes, with no revert or owner or user correction in the next seven days.
- **Critic calibration:** log each critic score beside the owner's grade for the same build (D- = 2, D = 3, C = 5, B = 7, A = 9). If they differ by two or more, fix the rubric before the next build. The revised rubric must fail the build the owner failed. Judge recordings of real use, not still images alone.
- **Cost:** weighted tokens from your usage ledger, split by worker and development or production runs.
- **Efficiency:** finished jobs per million weighted tokens, and good runs per million weighted tokens for each station. Each week, inspect the most expensive station per good run and the cheap stations that keep failing.
- **Success metric:** every station names a metric that a script records and that someone reads on a set date.

## 5. Making a new station

Make one when the same kind of job has come up twice. Write it from the last two real runs. Name the check first, then steps and workers, then the "nothing to do" test. Add it to `FACTORY.md`. Watch the first three runs; schedule it after three passes.

## 6. Never

- One session doing many stations back to back.
- A station without a check, log line, named worker per step or tracked success metric.
- A prompt that starts with a timestamp, changing list or pasted state. Put state in files.
- Spending, account changes, public posts or irreversible steps without the owner's approval.

## Lessons for improvement loops

- Keep the prompt prefix stable and use inexpensive workers for extraction, stronger workers for judgment. Measure the effect before adopting a model switch as policy.
- Start every fix round from the best snapshot so far. Save each attempt, cap total tokens and retry a critic that returns no score. Test critic spread on one frozen snapshot.
- A critic reading code is not proof. Replay real data or a real judge when possible. Set a hard floor the critic cannot override. Read replay rules from a fixed base, not the candidate.
- Build one thin end-to-end piece before widening into parallel lanes. Prove each script gate on one known pass and one known fail. Stop a loop after its first round of flat scores.
- Before a visible build, have the owner approve a picture of done: a shot list, mock or recording of key moments. Compare the build to it and log the owner's grade beside the critic score.
- A diff gate compares each attempt with its own base commit, not a moving branch. Verify that it passes one known pass and fails one known fail before a score counts.
