# App Store creative assets and the Nov 2026 store features

Source: Apple, "New Ways to Market Apps", developer.apple.com/app-store/asset-best-practices/ and the App Store Connect help page "Manage your App Store assets". Read Apple's live pages before each new set; their numbers win over this file.

## What they are
Optional art Apple shows on iOS 27 and later: the product page header, search results, in-app events and featuring (the Today, App Store and Games tabs). An image or a short video. Empty in App Store Connect means Apple falls back to screenshots. Untested on our data, so every first set is a test with a read date.

## Sizes, formats and safe areas
Key art (faces, the app's name, the one idea) sits inside the safe area. Everything outside it may be cropped on some device or orientation.

| Kind | Ratio | Size | Format | Safe area (x, y, w, h) |
|---|---|---|---|---|
| header | 21:9 | 3840x1646 | PNG | 1097, 493, 1646, 661 |
| search | 3:2 | 1920x1280 to 3840x2560 | PNG or JPEG | 836, 765, 2168, 1030 (in the 3840x2560 frame; scale down) |
| universal (hero on the App Store and Games tabs) | 16:9 | 5244x2950 | PNG | 1921, 660, 1402, 962 (sits high, not centered) |
| event card | 16:9 | 1920x1080 to 3840x2160 | PNG or JPEG | see the event template |
| event details | 9:16 | 1080x1920 to 2160x3840 | PNG or JPEG | see the event template |

- No alpha channel. sRGB.
- Video: 30 or 60 fps, 5 to 30 s, .mov, .m4v or .mp4. It loops and plays muted, so it must work with sound off. Pick a strong poster frame (it is what most people see). No quick cuts.
- A header can be a video. Plan it with the App Store preview: one capture session, two cuts. Burn captions in; keep a still header as the fallback.
- Templates exist for Figma, Photoshop, Pixelmator and Sketch on Apple's page. Use them for the event safe areas.

## Rules (rejection risks)
- One idea per asset. Short text, localized per store language, or none.
- No prices, no URLs, no awards or "#1", no other platforms' names or logos, no Apple recognition claims ("Editors' Choice", "Featured").
- Content fits a 4+ audience even if the app is rated higher.
- Shows the real app or its real world. No claim the shipped build doesn't do (same claims rule as listing text).
- Lead with one real screen that proves the app's promise. Show three directions before polishing. A generic card or a tiny phone in a wide header rarely proves the product.
- A group scene should use footage or art made as one coherent scene. Avoid mismatched cutouts and upscaled low-resolution images.
- For an AI product, label synthetic faces clearly where they appear. State pricing only from an approved live offer.
- No screen that shows a date: assets live for weeks. The phone may bleed off the canvas if the readable part sits in the safe area.

## Review path
- Submit with a version, or on its own from the Asset Library, where it can be approved ahead of time.
- An approved asset can go on the live version with no new app submission. So a header can ship between releases, and a launch set can be approved early and turned on the morning of a launch.
- Assets can be set per custom product page and per product page optimization treatment, so each search intent can get its own header.
- "Use header asset in search results" reuses the header in search; a separate search asset lets each crop be designed on its own.

## iPhone Duo
- Screenshots and app previews can be uploaded for iPhone Duo, which shows an "optimized for iPhone Duo" badge. Required for every submit from April 2027.
- Upload only real Duo captures of a layout that truly works on Duo (both postures). No Duo spec for creative assets.

## Custom product pages
- Up to 70. Each can take keywords from the latest approved version, so those searches land on that page.
- One page per real search intent with counted demand (ranks or ad terms that installed), each with its own screenshots and creative asset.

## The steps, every app, every set
1. Brief: one idea, which kinds (header, search, universal, event), which version or custom page, which store languages, the read date. Built from real app screens or real content, never a generic mock.
2. Build at full size in the template, then run a visual critique and revise.
3. Check: run your asset validator on the files and require exit 0. Look at each preview: every key element inside the outline.
4. Critique: Visual critique at 8 or more, with one line for score and changes. Then a look at a real iPhone-size render of the header crop.
5. Get the approval required by your project for a public asset.
6. The authorized app owner uploads through App Store Connect. Use the Asset Library early when possible.
7. Read after 7 days of data: page views, tap-to-install from search and browse, against the 7 days before. Log kept, changed or killed in your ASO state file.
