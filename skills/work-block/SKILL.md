---
name: work-block
description: Run a scheduled work block that selects one roadmap item, builds it, verifies it, and improves the next run. Use with a project's own rules and state file.
---

# Work block

A work block needs a repo, tools, a state file, a check that can fail, and a plan split into bounded jobs. The project's own rules set the scope and limits.

## 1. Read memory first

Your state file here: keep a ranked queue, dead ends with reasons, a dated never list, consecutive failure count, and decisions with reasons. Read it before work. Restate the goal and next step in two run-log lines. If they disagree with the state, fix the state first.

Each week, have a fresh helper read only the state file and roadmap and restate the plan and next step in five lines. Repair the state if that summary is wrong.

## 2. Pick and split one item

Pick the highest-value reversible item. Write a plan of 1 to 3 nodes. Each node has one input, one output, and its own check. Draw an edge only where starting the next node early would break something. Parallelize independent nodes when helpers are available. Name each node's worker and machine. Give bounded coding, search, test, and review tasks to a coding agent; keep judgment and user-facing writing with the owning agent. Move heavy builds to a second machine if one is configured.

Once a node passes, freeze its output. On a failure, rerun only the failed node.

For work bigger than one node, write a short spec before code: problem, solution, user stories, decisions without code paths, test seam, test method, and out of scope. Use the project's own terms. Add ambiguous terms to its glossary when settled.

## 3. Run a check that can fail

Name the check before starting: a test, command output, screenshot, or read-back. On failure, record:

```
FAILED     <check>
EXPECTED   <what should have happened>
SAW        <what happened, with file:line>
FENCE      <files this retry may touch>
DEAD ENDS  <what was tried this run>
```

Green means done. The same observation twice means stop, revert your files, and log the dead end. Stop and revert when the time or budget limit is reached.

- Write a test before a bug fix. See it fail for the expected reason, then pass with the fix. Retest the original symptom.
- Claim success only after a fresh check in this run, with output and exit code read.
- Test the user's real path: shipped build and flags, relevant tiers, update over saved state, live server, and screen sizes. State which were checked.
- For visible work, have a blind critic score the plan or mock before code, and each node's real output afterward. Convert every failure into a project bar or review check.
- Inspect a helper's diff and check output yourself.
- Debug from the cause: reproduce, read the full error, inspect recent diffs and config, trace boundaries, then make one change at a time.
- Wait for browser pages to load, select by text or role, and close the browser.
- Refactor only on green, without new behavior, then run the full suite.

## 4. Gate by cost of undo

- A draft, branch commit, docs, or tests ship on green.
- Shared code, schemas, auth, or a merge needs green plus independent review of the diff and checks.
- A deploy needs green, review, a live check, and a rollback path. Follow the project's publish rules.
- Spending, sending as the owner, deleting, account changes, DNS, migrations, and store submissions need explicit authorization from the owner.
- Any external send needs a retry-safe id, an already-sent check, and a log entry.

## 5. Learn on the right layer

Put a failure rule where it belongs: missing tool or data in the owner's asks, known failed approach in dead ends, missed regression in verification, and work collision in the dependency plan.

| Symptom | Layer | First fix |
|---|---|---|
| Misread wording | Prompt | Rewrite the instruction and add an example |
| Missing fact, forgotten rule, wrong tool | Context | Load the right file, put rules first, reduce noise |
| Never finishes or calls red checks done | Loop | Define a checkable end state |
| Repeats an action | Loop | Record progress and stop on no progress |
| Double sends or hangs | Harness | Add ids, timeouts, and step logs |

Fix the outer layer first. A prompt edit cannot repair a check that never runs.

## 6. Improve the roadmap

Spend a fixed small part of every block improving the roadmap. Add candidates from the north-star metric, funnels, errors, monitoring alerts, reviews, feedback, and the run's findings. Name evidence for each. Re-rank by expected north-star impact per unit of work. Mark done items, drop unsupported items with a reason, and merge duplicates.

Your portfolio file here: name one main project when several share resources. Give it first claim on shared tools and the largest work share. Keep other projects moving in capped blocks.

## 7. Close

Update state last: run date, item, result, proof, next candidate, revised queue, dead ends, new rules, and failure count. Reset the count on success; add one on failure. Report the result in five lines or fewer.
