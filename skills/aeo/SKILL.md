---
name: aeo
description: Measure whether AI assistants name and describe your product correctly, then improve the pages and listings they use.
---

# AEO: AI answers and agent pages

When someone asks an AI a question your product answers, check whether it names the product, links it, and describes it accurately. Measure with fixed questions. Improve your own pages, agent files, and relevant listings. The product owner makes changes in the product repo.

## Set up your files

Your answer-check script here: ask fixed questions repeatedly, record the full answers, links, named products, and empty responses. Your target file here: list questions, match words, stop dates, and products. Your state file here: store dated scores and decisions. Your listing ledger here: record submissions and rules. Your facts file here: list claims allowed in public copy. Keep measurements in those files, not this skill.

## Twice weekly loop

1. Read the last score and answers. Run your answer check for all targets, or one target after a failed run. Keep the question wording fixed.
2. Read the printed self-check and each assistant's named/measured count, best link position, and unmeasured count. See [reading-the-check.md](references/reading-the-check.md).
3. Read search and AI referral visits. Check titles, sitemap, `/agents.md`, `llms.txt`, and public page content.
4. For each product not named, inspect rivals and cited pages, then choose one fix using [not-named.md](references/not-named.md).
5. Route the fix to the product owner. Check the change live with a request.
6. Update the run table and state. Tell the owner only when a result moved or a new rival appeared.

## Done means

- The run has at most one quarter empty answers and a dated table.
- Agent files return 200. A Markdown page returns `text/markdown` at its `.md` URL; ordinary page requests return HTML. If you serve Markdown by Accept header, check that route too.
- Report each assistant as "named in x of y measured asks" with the run date. Mark unasked assistants and empty answers as not measured. Treat a one or two ask change as a hunch.

## Rules

- Keep Markdown facts identical to the visible page. Do not vary claims by user agent.
- Never show missing data as zero or an empty answer as not named.
- Do not send a person's name to an assistant without consent.
- Do not buy a tracker, listing, or account without approval. Do not review your own listing or submit where agent submissions are banned.
- Do not list a parked product or make claims outside its facts file.
- Ask an optional assistant through your own authorized account using [grok.md](references/grok.md). A sign-in challenge ends that check.
- If a run fails twice with the same cause, log the dead end and stop.

## Lessons

- Ask each question several times. One answer is noise.
- Match the words people type. A broad phrase can refer to the wrong task.
- Count cited pages as well as mentions. A cited rival page can suggest an answer-page or listing gap.
- If no page is cited, say there is no signal. Test page changes over weeks, not from one run.
- Static hosting may need explicit `.md` addresses instead of Accept-header swaps.
- Paid trackers may add description checks or more assistants; compare those gaps with your own check before buying. See [visibility-tools-2026-11-19.md](references/visibility-tools-2026-11-19.md).
