# App Store launch pieces (Apple's own pages, read Fri Nov 20 2026)

Recheck these limits in App Store Connect before final copy. Apple can change them.

## In-app events (developer.apple.com/app-store/in-app-events/)
- Shown up to 14 days before the start. Runs up to 31 days.
- Up to 15 approved and 10 published at once.
- Badges: Challenge, Competition, Live Event, Major Update, New Season, Premiere, Special Event. Use Major Update only for real new features, not tweaks.
- Text limits: name 30 characters (title case), short description 50 (on the card), long description 120 (on the details page).
- Media, from the media spec page (verify there): card 16:9 at 1920 by 1080 up to 3840 by 2160; details page 9:16 at 1080 by 1920 up to 2160 by 3840. Image (jpg or png) or video (mov, m4v or mp4; 5 to 30 s; 30 or 60 fps; loops). Little text, no borders.
- Submitted on its own, no new app version needed. Review time is not published, so submit at least 3 weeks ahead.
- The Open button goes to in-app content by universal link (no redirects or shorteners).
- Shows on the product page, in search, and in Today and Apps tabs by editorial or personal picks.

## Featuring nominations (developer.apple.com/app-store/getting-featured/)
- At least 2 weeks' notice; up to 3 months ahead recommended. Covers an app launch, new content or an app enhancement.
- Apple says it is interested in in-app events. Featuring is never promised; Apple may email asking for artwork.
- Pitch pattern: what changed, why it matters to a person, one honest detail only the builder knows, the date, and the event. Nothing that is not in the shipped build.

## Store page tests
- Product page optimization: up to 3 treatments against the original, one test at a time, up to 90 days. New art needs review. Start it once there is traffic to read.
- Custom product pages: up to 70, each with its own screenshots, previews, promo text, keywords and link. Reviewed apart from updates. One page per audience, each with its own tagged link.
- Promotional text: 170 characters, changeable any time without a version.

## Other
- Pre-orders are for new apps and new regions, not updates.
- Promoted in-app purchases: up to 20 on the product page, subscriptions included. They need App Review and the app's purchase intent support.
- Campaign links: add `pt` (provider token) and `ct` (campaign) to the App Store link, so App Analytics counts installs by source. Same `ct` as our own tags.
