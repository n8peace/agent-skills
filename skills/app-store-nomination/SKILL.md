---
name: app-store-nomination
description: Draft an Apple App Store featuring nomination for an iOS app or major update. Covers fields, editorial criteria, timing, claim checks, and outcome tracking.
---

# App Store featuring nomination

Draft the nomination for the app owner to review and file in App Store Connect. Get approval for the exact text before filing.

## Sources

Read Apple's live [nomination help](https://developer.apple.com/help/app-store-connect/manage-featuring-nominations/nominate-your-app-for-featuring/), [featuring guide](https://developer.apple.com/app-store/getting-featured/), and [discoverability guide](https://developer.apple.com/app-store/discoverability/) before each use. Check field limits in the live form. Count each draft with Python `len()`; Helpful Details has previously shown a 500 character limit.

## Steps

1. Read the release scope, product decisions, and facts file. List what an editor can see in the first minute of the build.
2. Draft each field below. Check every claim and the house rules.
3. Send the owner the exact draft and a list of claims engineering must confirm. File only after approval.
4. Use `python3 log-nomination.py --help`. Log the draft with `--filed no`, then update the same `--id` when filed and when the result is known.

## Fields

- **Name:** A memorable internal label for editors, not store copy.
- **Type:** New Content, App Enhancements, or App Launch. A major update to a live listing is App Enhancements. Type and related apps cannot change after submission.
- **Description:** Purpose, priority, specific change, and objective.
- **Publish date:** One day or a range in the device time zone.
- **Additional information:** Related apps, platforms, countries, localizations, in-app events, up to five supplemental URLs, and Helpful Details such as accessibility or a distinctive team story.
- Account Holder, Admin, App Manager, and Marketing roles can submit. Save as Draft before Submit. CSV import submits at once. Submitted nominations remain editable except for type and related apps; archived ones cannot be restored.

## Editorial story and timing

Apple considers user experience, design, innovation, uniqueness, accessibility, localization, the product page, and significant updates. Tell one story: who it helps, what changed, and why now. State the priority and objective in plain words. Name an accessibility feature, localization, or platform feature only when it is live. Give editors a build or visual proof. Prepare screenshots, preview video, and other product page assets.

Apple's pages give different lead times: at least two or three weeks, up to three months for wider consideration, and six to eight weeks for a new app or major update. Draft about three months ahead and aim to file eight weeks ahead. Never file later than the three week floor. An early filed nomination can be updated as the build lands. Whether edits change editorial treatment is unknown.

## Claims and copy

Every line must be true in the build Apple will install on the publish date. Put unconfirmed lines on the engineering confirmation list or remove them. A first-of-its-kind claim needs a dated rival search in your facts file. Recheck against the release build on filing day. Never invent awards, counts, or an Apple relationship. Lead with the actual user benefit. If AI generates the experience, say so plainly and show the quality proof. State pricing only from the current approved offer. Do not include a public TestFlight link without approval. Use plain punctuation and no em or en dashes.

Your facts file here: list the claims you allow in public copy.

## Measure

- Primary: featured nominations divided by filed nominations, per app. If no notice arrives 14 days after the publish date, record a negative result.
- Secondary: production App Store Browse impressions and installs in the featured window. Exclude TestFlight and simulator activity.
- `log-nomination.py` writes `nominations.jsonl` in the working directory by default. Set `NOMINATION_LOG_PATH` for another location. Use one stable `--id` per nomination; the newest row wins. Repeat the current fields on each update because rows do not merge. `--report` prints the rate and due reads. `--dry-run` previews a row without writing.
- Enter the result from the featuring notice and App Store Connect Analytics. Review `--report` regularly. After three filed nominations without a feature, revisit timing, assets, and story.
