# Outside guidance, not yet tested on our own data

Summarized from Apple's public pages. Validate each current rule before use. Any limit or rule may change: check the live Apple page before you hand exact text to an engineering session. No independent (non-Apple) source was read in this pass; add one only with a link.

## How search ranks an app
- Two kinds of signal: how well the name, subtitle, keyword field and category match the search, and user behavior (downloads, ratings, reviews). Source: https://developer.apple.com/app-store/search/
- Name and subtitle are both indexed. Both categories (main and second) are indexed. Same source.
- Promotional text does not affect search. Do not put keywords there. Same source.
- Common high-traffic terms are crowded, especially for a small or new app. Rarer terms have less traffic and less competition. Same source.

## Field limits (check the live page)
- Keyword field: 100 characters per the search page; the App Store Connect field page says 100 bytes, and each keyword must be over two characters. Treat the tighter one (bytes) as the limit. Sources: https://developer.apple.com/app-store/search/ and https://developer.apple.com/help/app-store-connect/reference/app-information/platform-version-information
- Keyword format: comma separated, no spaces after commas. Do not repeat a word already in the name, subtitle or category. Skip plurals of words already used, filler words, and "app". Same search page.
- Name: 30 characters (App Review Guideline 2.3.7). Subtitle: Apple's pages I read gave no number; the commonly cited figure is 30, so check the live App Store Connect page. Source: https://developer.apple.com/app-store/review/guidelines/
- Promotional text: 170 characters. It can change without a new app version in the usual setup, but check the live page. Description: 4000 characters, plain text. Platform page above.
- App previews: up to 3 per language per device size. Length and screenshot counts live on Apple's linked specification pages, not read here. Platform page above.

## Metadata rules that can cause rejection
- Screenshots must show the app in use, not only title art, a login page or a splash screen. Overlays and text are allowed (2.3.3). Previews must be video captures of the app itself (2.3.4). Source: https://developer.apple.com/app-store/review/guidelines/
- No trademarked terms, popular app names, prices or irrelevant words in the name or keywords (2.3.7). Same source.
- Marketing that promises features the app does not have is grounds for removal (2.3.1). Same source.
- Keywords that are competitor names, celebrity names or unrelated terms are a common cause of rejection. https://developer.apple.com/app-store/search/

## Custom product pages
- Up to 70 extra pages per app (iPhone and iPad). Each has its own link. Each can change screenshots, promotional text and previews. Source: https://developer.apple.com/app-store/custom-product-pages/
- A page can be tied to search keywords. Each keyword set should map to one page only. Same source.
- Changes go to review on their own, apart from app updates. Same source.
- Use the page link in posts, email and ads so each audience lands on a matching page. Same source.
- Analytics show impressions, downloads and conversion per page, and compare each with the default page. Same source.
- Optional deep link per page that opens a set place in the app, iOS 18 and later (read Nov 26). Same source.

## Product page optimization (tests)
- A/B test icon, screenshots and preview video. Up to 3 treatments against the original. Source: https://developer.apple.com/app-store/product-page-optimization/
- You pick the share of store traffic in the test; it splits evenly across treatments. A person sees the same version for the whole test. Same source.
- A test runs up to 90 days. One test at a time. You cannot edit a test once it starts. Same source.
- New treatment text or images need App Review approval first. Same source.
- Results show impressions, conversion and a confidence level. Apple advises waiting for 90 percent confidence before applying a winner. Same source.
- Small apps may never reach that confidence in 90 days. Say so rather than call a hunch a result. (My inference, not Apple's.)

## In-app events
- Time limited events shown on the product page, in search and on Today, Games and Apps tabs. Source: https://developer.apple.com/app-store/in-app-events/
- Good fits: challenges, competitions, special content. Poor fits: daily tasks, price promotions with nothing new, general awareness pushes. Same source.
- Limits: 15 approved at once, 10 published at once, up to 31 days long, promoted up to 14 days before start. Same source.
- Fields: name 30 characters, short description 50, long description 120. Card media 16:9, details media 9:16. Same source.
- No prices, no "best" or "#1" claims, no logos or app name in the media. Same source.
- Metrics: impressions, details page views, opens, downloads by event, and notification opt-ins. Same source.
- Events go to review separately from app updates. Same source.

## Ratings and reviews
- Rating and review counts feed ranking (search page above).
- Never pay for, trade, filter or fake reviews. Apple treats it as grounds for removal from the developer program (Guideline section 3 intro). Source: https://developer.apple.com/app-store/review/guidelines/
- An app may not force a rating or review to unlock features (3.2.2). Same source.
- Use the system prompt (SKStoreReviewController), after a moment of real value. Apple's page body did not load for me, so these points are from general knowledge; check the live page: the system limits the prompt to about 3 shows per 365 days; no pre-screen that sends only happy users to the store; no reward for a review; do not call it on every launch. Source: https://developer.apple.com/design/human-interface-guidelines/ratings-and-reviews
- Reply to reviews in App Store Connect. Keep replies short, factual and free of personal data. Same HIG page (general knowledge, check live).

## Analytics
- App Store Connect App Analytics shows impressions, downloads and conversion by source, per custom page, per test treatment and per event. Sources: the three pages above.
- The App Analytics overview page returned an error when I tried it. Re-read it live before writing the "how to read it" part of any listing report: https://developer.apple.com/app-store/app-store-connect-analytics/ (not read)
- Small counts are shown with privacy thresholds in Apple's reports. (General knowledge, check live.)

## Creative assets and device formats
- Creative assets: one asset can show as the product page header, in search results and on in-app events. Set per app version; "Use header asset in search results" reuses it. Test on your own data. Full spec, safe areas, rules and steps: `creative-assets.md` beside this file.
- iPhone Duo: screenshots and previews can be uploaded; doing so shows an "optimized for iPhone Duo" badge. Required for every submit from April 2027. Upload only if the app really lays out well on Duo.
- Custom product pages (up to 70) can take keywords from the latest approved version, so those searches land on that page.
