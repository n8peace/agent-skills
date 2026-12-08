---
name: new-project
description: Start or audit a project from concept through repo, domain, email, hosting, secrets, measurement, discovery, recurring jobs, launch, and portfolio handoff.
---

# New project

A project is ready when it runs, is measured, is findable, and has clear ownership. Work this list in order. Skip an item only with a written reason. The owner handles accounts, money, console actions, and secrets. The agent prepares exact steps and verifies the result.

## 0. Before code

1. Put the owner's request in the project rules as the spec. Keep its meaning and scope.
2. Set the mode: **discovery** means research and pressure-test before code; **building** means the owner chose a concept. In discovery, require a real benefit and a path for a small team to make it excellent.
3. Pick one north-star action, such as a completed task or a return visit. Count it from day one.
4. Decide whether an API, MCP endpoint, or feed would serve agents. Add `/setup.md` only for a real use case.
5. Lead with one free first action that answers inline when the product supports it.
6. Keep private projects private and unannounced projects off public sites until the owner clears them.

## 1. Folder, repo, ownership

1. Choose a project folder and initialize a private repo. Create a remote when needed for backup or deployment. Open sourcing later uses a fresh review of history and contents.
2. Add project rules with status, mode, scope, lanes, and reporting format.
3. Add `ROADMAP.md` with owner and status for each item.
4. Give one owning session the project end to end. Start a separate session only when requested or necessary. Use coding agents for scoped coding, search, tests, and review; use a second machine for heavy jobs if configured.
5. Your portfolio file here: list the project's purpose, owner, state, and north-star metric. Update any dashboard the owner maintains.

## 2. Domain and DNS

1. Record the registrar and who can edit DNS. The owner approves purchases, renewals, transfers, and record changes. Prepare exact records for them.
2. Choose apex or `www` as the canonical host on day one. Use it in redirects, canonical tags, sitemap, IndexNow, and JSON-LD.
3. Keep search verification tags in the page head after verification. Check both canonical and redirecting hosts live.

## 3. Email

1. Prefer aliases in an existing mail workspace over unnecessary new seats. For a new domain, prepare domain verification TXT, MX, DKIM, SPF, and DMARC records. Check existing SPF before adding another. The owner enters records and creates aliases. Verify with a real received message and DNS lookups.
2. Use a sending provider on a dedicated subdomain for app mail. Confirm a reply alias exists before sending from it. Use the business's registered mailing address where required, never a home address.
3. For newsletters, record the provider, owner, consent path, unsubscribe path, and test send.

## 4. Hosting and GitHub

1. Connect the repo to the host's GitHub app early. Have the owner grant access if needed. Verify that a marker push produces a deploy.
2. Ensure the commit author is permitted by the hosting team.
3. Gate production pushes by project rules and review. Check the live canonical URL after every deploy, with a timeout, and compare the deployed commit SHA with the pushed SHA.
4. Document CLI installation without assuming a machine-specific prefix or using elevated installs.

## 5. Data and secrets

1. Choose a database and document its compute or connection limits. Prefer a separate least-privilege role for each consumer; public reads should be read only. Batch background writes and avoid keeping compute awake with unnecessary polling.
2. Never put a secret in chat, a command argument, a repo, or a log. Pipe directly from the authorized source to the store. Parse env files; do not source them. Check CLI logs for copied prompts or values.
3. If a store requires an owner action, give the owner one safe command or console step per secret. Verify by name, never value. Do not route around a blocked secret write through another session.
4. Rotate any exposed secret and update every consumer.
5. Internal APIs need authentication, private cache headers, and restricted CORS. Deliberately public feeds and sitemaps stay public.

## 6. Measurement from day one

Your measurement plan here: name the north-star event, where it is counted, and how referral tags are credited.

1. Install web analytics and enable it in the host console. Code alone may record nothing.
2. Count the north-star action server side and retain its arrival source where lawful and appropriate.
3. Choose one tagged-link convention, such as `?ref=<source>-<campaign>`, and use it consistently on inbound and outbound product links. Add UTM fields when your analytics needs them.
4. Count outbound clicks without blocking navigation.
5. Document a read path that does not require the owner to open a console: a stats script, admin API, or analytics API.

## 7. Search and AI discovery

At launch, check these live:

1. `sitemap.xml` and `robots.txt` linking to it.
2. `llms.txt` with a concise site description and agent entry points.
3. Canonical link on every page.
4. Page title, description, and Open Graph image.
5. WebSite JSON-LD with name and alternate name matching public branding; Article or TechArticle where appropriate.
6. IndexNow key and ping, if used, on the canonical host.
7. Search Console and Bing ownership, verification, and sitemap submission by the authorized owner.
8. MCP or connector listings where the endpoint actually works and terms allow it.
9. A pinned SEO lint dependency after the production build. Test it on a real build before making failures block deployment. Configure rules for the framework's actual output.
10. A useful how-it-works page and release log. Add new pages only when they contain product-specific value.

## 8. Recurring jobs

Before starting a recurring job, give it a state file it reads first and writes last, a self-check that can fail, a stop date, automatic disable after repeated failures, and a model/API/spend budget. Get the owner's authorization for the schedule. Record the exact decision in your decisions file here.

Daily build blocks use `work-block`. Always-on services need a restart policy that does not restart an intentional shutdown. Check the health and power state of a second machine if it hosts jobs. A scheduled publisher must wait for its own work and have an independent "did it ship?" alert.

## 9. Content and news products

Use an existing licensed or internal feed when available instead of rebuilding ingestion. Write your own sentences and keep a source for every claim. Never store full publisher text. Do not redistribute licensed data without rights. Use a story visualization guide and code checks for every number. Date a daily issue for the period it covers and keep it current until the next scheduled issue.

## 10. Design and copy

Read the project's design bar and two or three named references before UI work. Use the owner's approved voice guide for public copy. No em or en dashes in customer-facing copy. Preview visible changes at 390 and 1440 pixels in light and dark mode. For consumer apps, audit [app-growth-checklist.md](references/app-growth-checklist.md) and put gaps on the roadmap.

## 11. Launch day

1. Re-run hosting, data, measurement, and discovery checks against the live product.
2. Give the marketing owner launch facts and assets. They do not post from the owner's accounts without authorization.
3. Add public portfolio and sibling-site links only after the owner clears the announcement. Use real screenshots and tagged links.
4. Update portfolio, dashboard, and standing rules.

## 12. Lessons to retain

- Verify the remote backup exists. A local repo alone is not backup.
- Verify the deployed SHA. A merge can succeed without a production deploy.
- Analytics needs both code and console activation on some hosts.
- A scheduled job needs a stop date, a warning before it, and an alert for missing output.
- Merge near-duplicate keyword topics. Use distinctive names and places rather than generic words.
- The consumer's schedule sets the producer's ready time. A feed date means the issue date, not generation time.
- Rehearse a failed scheduled publish end to end on a copy before the next live slot. Treat length and layout limits as trim-and-publish, but source and truth checks as hard gates.
- For audio checks, normalize numbers, whitespace, and likely transcription variants. Retry only a failing line, keep a retake only if better, and hard-fail on meaning-changing misses.
- Measure a quality gate's false-fail rate before trusting it as a release block.
- Survey real users before building a broad inventory. Build the requested task first.
- Forward secondary domains to the canonical host and test them.
- Keep repos small when that makes agent work easier. Put shared code in a separately owned module when justified.
- Cross-link related public products where useful, with tagged links and honest context. Do not turn sibling sites into a link farm.
