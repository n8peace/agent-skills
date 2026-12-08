# Apple rules used by app-review-preflight (fetched 2026-11-25)

Sources: App Review Guidelines page (no "last updated" date shown; text read to 5.2.5 only), account deletion page, auto-renewable subscriptions page. The privacy manifest page returned only its title, so that section is from general knowledge and flagged. Paraphrased, not quoted. Re-check the live pages if this file is over 90 days old (after 2027-02-23).

## 1 Safety
- 1.1 No offensive, upsetting or creepy content. 1.1.2 realistic violence. 1.1.6 false information or features. 1.1.7 profiting from current events (conflicts, attacks, epidemics). Relevant to news apps.
- 1.2 User content, including AI content creation apps: filtering, report mechanism with timely response, block abusive users, published contact info.
- 1.3 Kids Category: no third-party analytics or ads, no external links without a parental gate.

## 2 Performance
- 2.1(a) Final build, fully working, complete metadata, working URLs, demo account access, live backend. 2.1(b) In-app purchases complete and reachable, or explain in review notes why not.
- 2.2 No demos, betas or trials on the Store. Use TestFlight.
- 2.3 Metadata must match the real core experience. 2.3.1(a) Describe new features in Notes for Review. 2.3.2 Items needing extra purchase must be marked. 2.3.3 Screenshots show the app in use, not only title art or login. 2.3.4 Previews are captures of the app (narration and overlays allowed). 2.3.6 Honest age rating answers. 2.3.7 Unique name (30 characters), no keyword stuffing, no trademarks or prices in metadata. 2.3.8 Metadata suits 4+. 2.3.9 Rights to all media, fictional account data. 2.3.10 No other mobile platform names or marketplace imagery. 2.3.12 What's New describes significant changes.
- 2.5.4 Background modes only for their purpose (audio, location, VoIP, task completion, local notifications).

## 3 Business
- 3.1.1 Unlocked features use in-app purchase. Provide a restore mechanism.
- 3.1.2(a) Subscriptions give ongoing value, at least 7 days, work on all the user's devices. (b) Clean upgrade and downgrade, no accidental duplicate subscriptions. (c) Say clearly what the user gets for the price before asking.
- 3.1.3 Other purchase methods only for listed app types; do not steer users to outside payment in the app except where 3.1.1(a) or 3.1.3 allow.
- Subscriptions page (enforced via 3.1.2): sign-up screen must show subscription name and duration, what is provided, the full renewal price (billed amount most prominent, per-month breakdowns smaller), and a way to restore or sign in. Trials must state length and the price after. App and App Store metadata must link Terms of Use and Privacy Policy. One intro offer per subscription group.
- Offer codes: redeemable by URL, on the App Store, or in app via offerCodeRedemption. Existing subscribers can only redeem same-level or upgrade codes.

## 4 Design
- 4.2 More than a repackaged website. 4.2.2 not mainly marketing, aggregator or link collection. 4.2.3 works on its own, disclose big downloads.
- 4.3(a) no duplicate bundle IDs for the same app. 4.3(b) not indistinguishable from saturated apps.
- 4.7 Downloaded mini apps, chatbots, plug-ins: all rules apply plus filtering, reporting, blocking.
- 4.8 If a third-party or social login is the primary sign-in, also offer an equivalent that limits data to name and email, allows a private email, and no ad tracking without consent. Own-account-only apps are exempt.

## 5 Legal
- 5.1.1(i) Privacy policy link in App Store Connect and inside the app; says what is collected, use, third parties, retention, deletion, revoking consent.
- 5.1.1(ii) Consent before collecting any user or usage data, clear purpose strings, paid features cannot require data access, easy withdrawal.
- 5.1.1(iii) Data minimization. (iv) Respect permission denial, offer alternatives. 
- 5.1.1(v) Let users try the app without login unless account features are significant. If accounts can be created, in-app account deletion is required (whole account and data, not just deactivation; web link is acceptable if direct; includes guest accounts; tell users what is retained; subscription billing notice and a manage-subscriptions path; Sign in with Apple tokens revoked via REST API).
- 5.1.1(viii) No compiling personal info from non-user sources without consent. (x) Contact info requests optional.
- 5.1.2(i) Permission before using or sharing personal data. Disclose sharing with third-party AI and get explicit permission. Use App Tracking Transparency for tracking. (ii) No repurposing. (iii) No secret profiles or re-identification. (iv) No contact databases from Contacts or Photos.
- 5.2.1 to 5.2.5 Intellectual property: licensed content only, third-party service terms, no implied Apple endorsement.
- 5.6 Developer code of conduct: not read (page text cut off). Mention only if relevant.

## Privacy manifest (UNVERIFIED on Apple's page today; general knowledge)
- File PrivacyInfo.xcprivacy keys: NSPrivacyTracking, NSPrivacyTrackingDomains, NSPrivacyCollectedDataTypes (type, linked, tracking, purposes), NSPrivacyAccessedAPITypes (type plus reason codes).
- Required-reason categories: FileTimestamp, SystemBootTime, DiskSpace, ActiveKeyboards, UserDefaults (keys like NSPrivacyAccessedAPICategoryUserDefaults). Use only reason codes that match real use (UserDefaults same-app is CA92.1).
- Third-party SDKs on Apple's list must ship their own manifest. Xcode builds a privacy report on archive.
