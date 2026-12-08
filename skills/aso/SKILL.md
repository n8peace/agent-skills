---
name: aso
description: Improve an iOS App Store listing through one change at a time. Covers search words, product page assets, ratings, events, measurement, and Apple Ads planning.
---

# ASO: help the right people find and install an app

Improve discovery through name, subtitle, and keywords. Improve conversion through screenshots, previews, ratings, events, and creative assets. Change one variable at a time and read the result after a set number of days.

## Inputs

Keep these in the app's project, not in this skill:

- An ASO state file: live and pending listing, tracked terms, ranks, counts, and decisions.
- A facts file: claims allowed in public copy and the build that supports them.
- A counts file from App Store Connect: impressions, page views, downloads by source, trials, and ratings. Mark unavailable counts as `cannot count yet` and name the fix.
- A term list and dated rank log for each market.
- A localization plan, a product page asset inventory, and a test log.

Read `references/apple-guidance.md` for field limits and review rules, `references/creative-assets.md` for asset steps, and `references/apple-ads-structure.md` before planning ads. Check Apple's live rules before submission.

## Priority and loop

When counts are small, start with words strangers use for the problem. Plan name and subtitle changes with a rank check. The app must serve the intent of every chosen term.

1. Record the live listing, pending submission, ranks, and weakest measured number. Do not estimate missing counts.
2. Pick one change: name, subtitle, keywords, screenshots, preview, event, or one creative asset. Set a pass line and read date before writing.
3. Check field limits, Apple rules, user intent, and every public claim. Terms come first from counted search and ad data, then from review language.
4. Deliver exact text or an asset brief with the reason and evidence to the app's release owner. Keep App Store submission with the authorized account holder.
5. Read after seven full days by default. Compare impressions, page views, conversion, downloads by source, and term ranks. Log kept, changed, or killed. A product page test may need longer; call small samples a hunch.
6. Update the live listing and term state. After three flat reads, reconsider the product or term rather than repeating a copy change.

A version changes one search field only. Collect at least seven daily rank reads for touched terms before release. Read ranks at seven and fourteen days after it goes live.

## Weekly read

For every live app, record seven numbers from production: top five term ranks, impressions, page views, page view to download rate, downloads by source, trial starts, and new ratings. TestFlight and simulator numbers do not count. A counts file may be produced by a read-only App Store Connect Analytics report. If a report stops, the authorized account owner restores access.

The search-word metric is tracked terms in the top 50 and search installs per week, split by product page where available. Read the rank log beside App Store Connect counts. If the weakest of the seven numbers stays flat for three reads, change the one thing that feeds it.

## Assets and release check

A live listing should have approved header, search, and universal assets where supported. Follow `references/creative-assets.md` steps 1 to 7. Review previews at full size and safe-area crops. Capture screenshots from the real app. Before release, compare every screenshot, What's New line, event card, and description with a real build and save proof. Hold a release whose headline feature is not live.

## Rules

- Lead with the benefit to the user. Disclose AI generation plainly where it matters, near evidence of quality and sources.
- No claim about an unshipped feature. No invented reviews, paid installs, review trading, or rating incentives. Use Apple's system rating prompt under its current rules.
- Do not name competitors in subtitle or keyword fields. Keep internal install, rank, funnel, and ad numbers out of public copy.
- State the current offer accurately. Never imply a feature is gated unless the app actually gates it.
- Spending and App Store submission require authorization from the owner. Public asset approval follows the project's release policy.
- Run the project's draft checker, if present, and manually check name and subtitle limits, the keyword field, art dimensions, and visible crops. Do not assume scripts named in a former private project are installed here.

## Lessons

Keep search tests separate so their effects can be read. Use real product screens, not generic cards. For a new asset, show three directions before polishing. Compare full frames with any crop. Ask a reviewer whether a crop is tighter than the format requires. Localize only where the app works for the reader; test one market or language at a time. If running Apple Ads, optimize for a paying or retained user, not cost per install.
