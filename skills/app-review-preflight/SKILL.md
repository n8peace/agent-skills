---
name: app-review-preflight
description: Read-only pre-submit check that reads an iOS app's code and store text the way an Apple App Review reviewer would and returns a ranked list of likely rejection reasons. Use on "app review", "pre-submit check", "will Apple reject", "review preflight", "before submitting to the App Store", and at the submit step of any release station, for any iOS app.
---

# App Review Preflight

Goal: find what Apple would reject before we submit. Output a ranked list. Change nothing.

## Hard rules
- Read-only. No code edits, no commits, no submit, no App Store Connect writes. Reading with the API key is fine; any POST, PATCH or DELETE is not.
- Read ranges (`sed -n 'a,bp'`, `grep -n`), not whole files. Send long output to a file and read the tail.
- Cite guideline numbers exactly as in `references/guidelines-*.md`. Do not invent numbers.
- Every finding needs evidence: a file:line or a store-text field you read. No evidence, no finding.
- Plain English, short sentences, no em dashes.

## Step 0. Set up
1. Find the product in `references/products.md` for repo paths. If the product is not listed or says "fill in on first run", locate the paths yourself (`find` for Info.plist, PrivacyInfo.xcprivacy, *.storekit, store text, review pack), and tell the caller to add them to products.md.
2. Rules freshness: `ls references/guidelines-*.md`. If the newest file is over 90 days old (compare the date in its name with today), refetch the live pages with WebFetch (guidelines, privacy manifest, account deletion, subscriptions), write a new `references/guidelines-YYYY-MM-DD.md` in the same shape, and use it. If WebFetch fails, say so and use the old file.
3. Confirm the build under review: read the version and build number (Info.plist CFBundleShortVersionString and CFBundleVersion, or the caller's note) and the branch or commit. If the build's code or store text is not on the branch you are reading, say so in the report's first line and review what is there; never guess at unmerged changes.
4. Run every grep in bash (`bash -c '...'`), not zsh: zsh expands `--include=*.swift` as a glob and fails. In zsh use `git grep -n PATTERN -- 'Dir/*.swift'` instead.
5. Learn what is changing: read the in-development section of CHANGELOG and the store text for this version. Weight findings toward what is new, but still run all checks (old problems also get rejected, and Apple sometimes enforces new rules on old features).
6. Read the last rejection notes if the repo has them (`grep -rli "rejected\|resolution center" docs/ *.md`). A repeat of a past rejection is always high.

## Step 1. Run the ten checks
Details, grep commands and finding shapes are in `references/checks.md`. Run each, in order:
1. Info.plist purpose strings and background modes (5.1.1(ii), 2.5.4)
2. Privacy manifest, required-reason APIs, tracking, collected data, SDK manifests
3. Paywall and subscriptions: price, period, trial, restore, terms and privacy links, no external purchase, offer codes, trial wording matches the offer (3.1.1, 3.1.2)
4. Login and accounts: Sign in with Apple parity, account deletion, no forced login (4.8, 5.1.1(v), 5.1.1(i))
5. Review notes and demo access (2.1)
6. Store text vs build: every claim is true in this build, no other platforms, no placeholders, localizations, previews are raw captures (2.3, 2.3.1, 2.3.3, 2.3.4, 2.3.7, 2.3.10, 2.3.12)
7. AI and generated content: disclosure, moderation if chat, data to AI providers disclosed with consent (1.1, 1.2, 4.7, 5.1.2(i))
8. Completeness and stability: no debug or test labels or endpoints in Release, dead buttons, flags off (2.1, 2.2)
9. Age rating consistency (1.3, 2.3.6, 2.3.8)
10. Minimum functionality, spam, data use, IP (4.2, 4.3, 5.1.1(viii), 5.1.2, 5.2)

For big repos, you may split checks across subagents on Sonnet, one per two or three checks. Give each the paths, the matching section of checks.md, and the read-only rule.

## Step 2. Rank and write the report
Risk scale:
- High: Apple will almost surely reject, or the app crashes or cannot be used (missing purpose string, no restore, no account deletion, a claim the build does not do, a repeat rejection).
- Medium: a reviewer may notice and reject (vague purpose string, review notes missing a hidden feature, manifest gap, age rating doubt).
- Low: a tidy-up or an edge case.

Order: high first, then by how easy it is for a reviewer to see. Cap at 15 findings. Merge duplicates. Drop anything you cannot show evidence for, or move it to "could not verify".

Report shape (a table, nothing else before it except one line naming the app and version):

| Rank | Risk | Guideline | Where (file:line or store field) | Finding (one sentence) | Fix (one sentence) |

Then:
- **Checked and clear:** one short line per check with no findings (for example "1 Info.plist: 6 keys match 6 frameworks").
- **Could not verify:** items that need the App Store Connect UI, a device, or a live server (privacy labels, age rating answers, offer setup, previews on the Store). Say what to look at.
- **Verdict:** one line. "Clear to submit", "Fix N high items first", or "Do not submit".

## Don't
- Do not guess Apple's mood. Tie each finding to a guideline number.
- Do not pad. A clean app gets a short report.
- Do not report house rules (em dashes in copy, tone) as Apple rejections. If you notice them, put them under "Could not verify" as "house rule".
- Do not fix. Hand the table back to the caller.
