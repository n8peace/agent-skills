---
name: listings
description: Submit a product to suitable directories once, using approved copy, a terms check, a queue, and a submission ledger.
---

# Listings

Track each place and product pair in a queue. Send it once from approved text, log what happened, then check whether it is live.

## Set up your files

Your queue file here: one status per place and product pair. Your ledger here: the record of every submission. Your places file here: cost, account requirement, automation terms, and exclusivity. Your descriptions file here: approved name, tagline, description, contact alias, and parked products. Your kits file here: text for forms only the owner can complete. Your terms research here: links to each place's own rules. See [ledger-and-statuses.md](references/ledger-and-statuses.md).

If you have a queue script, it should rebuild status and self-check the ledger without submitting anything. The private queue script used by the original workflow is not included here; supply your own or use the same checks manually.

## Loop

1. Rebuild or review the queue. Resolve self-check errors first.
2. Take only pairs marked `ready`. Read the place's terms again at its form. If it bans agent submissions or requires exclusivity, change the queue status and stop.
3. Copy approved name, tagline, description, price, and public contact alias. Add no unsupported claims or user counts. Use a tagged URL such as `?ref=<place>`.
4. For an AI product, lead with the person's benefit and disclose AI use plainly in screenshots, description, and experience. Show quality proof beside the claim.
5. Submit through the permitted public form. On a human check, stop and hand it to the owner.
6. Log at once: date, place, product, exactly what was sent and by whom, link, and `submitted` status. Reject duplicate pairs.
7. When the owner sends a form, log their report and mark that the agent did not see the form.
8. Later open the page. Mark `live`, `rejected`, or `pulled` and tell the product owner when it goes live.

## Done means

The ledger has a submission and a later live or rejected result. The queue self-check passes. A live page was opened and matches approved copy.

## Never

- Do not send a pair that is not ready, create an account, solve a CAPTCHA, vote for your own listing, or invent a user count.
- Do not use personal names, addresses, or private email. Use the product's public contact alias and registered business address only when a form requires it.
- A paid listing needs approval for that place, price, and benefit. Do not buy fast lanes by default.
- A parked product stays off all listings until its owner clears it.
- A specialist product session checks its claims before submission.
- Do not put a consumer product on a developer launch board without a reason, or a non-podcast in a podcast directory.
- Keep ledger statuses as exact enum values. Put notes in the text field, not `status`.

## Review cadence

Review ready free listings weekly. Limit each run to two submissions. Track live rows and tagged arrivals. Two identical failures in a row stop the run and become a dead-end note.

For developer tools, start with relevant developer boards, wait for real users before review sites, and skip mandatory badge swaps. See [launch-boards-2026-11-19.md](references/launch-boards-2026-11-19.md). After any hand edit of the ledger, run its self-check before more submissions.
