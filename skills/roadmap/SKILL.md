---
name: roadmap
description: Show, add, update, or bootstrap a project's ROADMAP.md as a short matrix of next work, value, dependencies, owner, and status.
---

# Project roadmap

Answer what comes next, why it matters, what blocks it, and who does it. The source is `ROADMAP.md` at the current project root. The skill owns the `Up next` section between `<!-- roadmap:matrix:start -->` and `<!-- roadmap:matrix:end -->`, plus `Later` and `Shipped`. Leave other project content alone.

| # | Item | Value / use case | Depends on | Owner | Status |
|---|---|---|---|---|---|

- `#` is stable and never renumbered. New rows get the next unused number.
- `Item` is one plain line describing what ships. A decision row ends with a recommended default.
- `Value / use case` names who benefits and how, or the decision it unblocks. Cut a row with no clear value.
- `Depends on` names row numbers or an outside gate; use `none` otherwise.
- `Owner` is `Agent` or `Owner`. Use `Owner` for approvals, accounts, keys, money, and decisions only. Agent preparation is implied when the owner's action is the final gate.
- `Status` is `next`, `in progress`, `blocked: <what>`, `waiting on Owner`, or `done YYYY-MM-DD`. A blocking dependency takes precedence over waiting on the owner.

Keep at most ten open rows in execution order. Put overflow under `Later`. Move done rows older than seven days to `Shipped`, newest first. Put `Last refreshed: YYYY-MM-DD` below the heading. If estimates are useful, use the project's normal unit and do not insert private cost or token data.

## Show, the default mode

1. Find the project root with `git rev-parse --show-toplevel`, else use the working directory. If the matrix is absent, bootstrap it.
2. Refresh from `git log --since="<Last refreshed>" --oneline`, recent pull requests if available, dependencies, and project status files. Read-only evidence gathering can run in parallel. Mark work done or in progress only when the evidence is clear. Move old done rows to `Shipped`.
3. Rewrite the marked section and refresh date. Do not commit unless the current user or project instructions authorize committing.
4. Report the first row, open matrix, any work waiting on the owner, recent shipped rows, and one line for stale or conflicting sources. Start row one if it is actionable and the user asked for work, not only a view.

## Add

When asked to add an item, infer its value and dependencies from the project and the request. Assign the owner using the rule above. Give it the next free number and place it in execution order. Default to `next` or `blocked: #n`. Show the matrix.

## Update

Find the row by number or matching words. Change only the requested cells. A done row gets today's date and unblocks dependents. Show the matrix.

## Bootstrap

Read these sources in order, where they exist:

1. Project plan files such as `ROADMAP.md`, `PLAN.md`, `*_PLAN.md`, `*_SPEC.md`, `TODO.md`, and `BACKLOG.md`.
2. `CLAUDE.md` or equivalent sections on current state and decisions.
3. Your portfolio or status file, if you keep one: use its `Next decision` entry for this project.
4. Recent git history and open pull requests.
5. User-visible code TODOs or FIXMEs.

The newest dated source wins when sources disagree; report the conflict. Leave shipped work off the open matrix. Keep half-built work as `in progress`. Give blocking decisions their own owner row with a default. Group distant choices under `Later`. Choose at most ten rows closest to execution. Use [ROADMAP-template.md](ROADMAP-template.md). If an existing roadmap is free text, insert the marked section after its first heading and preserve the rest. State which sources supplied the initial rows.

## Rules

Never invent an item without support from a document or conversation. Use short rows and plain punctuation without em or en dashes. Keep private project roadmaps inside their project. A follow-up `go` after showing the roadmap means start row one.
