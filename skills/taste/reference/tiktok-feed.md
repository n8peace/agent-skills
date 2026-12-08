# TikTok-style feed: buildable spec for a news app (SwiftUI)

Date: 2026-11-26. Honest note first: TikTok publishes no design spec. Sources confirm structure and behavior. Most numbers below are
build defaults tagged [default], not measured TikTok values. Tag [src] means a source supports it. Tag [?] means unconfirmed.
Sources:
- https://ixd.prattsi.org/2021/02/design-critique-tiktok-ios-app/ (structure, 2021)
- https://www.idownloadblog.com/2021/07/14/tiktok-fast-forward-backward-video-navigation-tutorial/ (progress bar)
- https://getstream.io/blog/tiktok-feed-lessons/ (preloading)
- https://developer.apple.com/documentation/swiftui/scrolltargetbehavior/paging.md (paging API)
- https://developer.apple.com/forums/thread/801904 and https://developer.apple.com/forums/thread/750926 (paging bugs)
- https://www.webdesignhot.com/design.md/tiktok/ and https://huggingface.co/datasets/hyunjun1121/MacroBench/blob/main/TikTok/styles.css
  (third-party clones: 24 pt action icons, 12 pt labels, brand rose #fe2c55). Not official.
- Details MCP search returned only unrelated web portfolios. No Mobbin access tried.

## 1. Layout

- Video is full bleed, edge to edge, under the status bar and home indicator. [src]
- Chrome sits on top of the video, never in a separate bar. Only text and glyphs, no cards or pills. [src]
- Top: two text tabs, "Following" and "For You", centered, with a small underline on the active one. [src]
  Tabs are dimmed white (about 60 percent) when inactive, full white when active. [default]
  Place the row just under the safe area top, 44 pt tall. [default]
- Right rail: a vertical stack of icon plus count, bottom aligned, 12 pt from the trailing edge. [default]
  Items in order: creator avatar with follow dot, like, comment, share, sound disc. [src]
  Icon 28 to 32 pt glyph in a 44 pt hit target, label 12 pt semibold under it, 16 to 20 pt gap between items. [default]
  Rail sits above the bottom nav, bottom of the stack about 16 pt above the caption baseline. [default]
- Bottom left: author handle (bold), then caption of two lines max with "more", then a one line sound marquee. [src for contents]
  Leading inset 12 pt, trailing inset leaves room for the rail (about 72 pt). [default]
- Bottom nav is a dark bar with five items. It is the only opaque chrome. [src]
- Progress bar: a hairline at the very bottom edge, white, about 2 pt, shown on longer videos only. [src]
  On touch it thickens to about 6 pt and shows a dot. Paused state makes it more opaque and shows the dot. [src]
- Nothing else is on screen by default. No play button, no mic, no corner labels, no watermark text in view. [src, structure]
- Auto hide: chrome does not hide on a timer. It dims during scrub (rail, caption fade to 0 while the thumb is down). [?]
  Treat that as a good default: fade chrome to 0 over 150 ms during scrub, back in 150 ms on release. [default]

## 2. Gestures

Paging, vertical, finger tracking:
- Page follows the finger 1:1 during the drag. The next video is already under it, so you see it move in. [src, behavior]
- Rubber band at the first and last item, resistance about 0.3 to 0.5 beyond the edge. [default]
- Snap rule on release: advance if drag passes 25 to 30 percent of screen height, or velocity is above about 500 pt/s
  in the swipe direction, whichever hits first. Otherwise snap back. [default]
- Never skip more than one page per flick. [src, behavior]
- Settle spring: response 0.35 to 0.42 s, damping 0.85 to 0.9, no visible overshoot. [default]
  SwiftUI: .spring(response: 0.38, dampingFraction: 0.88), or let scrollTargetBehavior(.paging) own it.
- Swipe left on the feed opens the creator profile. [src] For a news app, skip this.

Tap, pause and the brief icon:
- Single tap anywhere on the video toggles pause. [src, behavior]
- A play glyph fades in at center on pause: about 72 pt, white at 80 percent, fade in 120 ms, no loop. [default]
  On resume, no icon, or a very short pause glyph fade of 150 ms. [default]
- Wait for the double tap window (about 250 ms) before treating a single tap as pause, or pause at once and undo. [default]
  Cleaner: pause at once, and let double tap do its own work without un-pausing it.
- Never show a persistent play button. The icon is feedback, not a control.

Double tap:
- Double tap on the video likes it with a heart burst at the tap point. [src, behavior]
- For a news app, no like counts and no confetti. Do not copy the burst. Use double tap for "save story" with a quiet 150 ms
  check glyph at the tap point, or leave it unbound. Do not show a count.

Long press:
- Long press (about 0.4 to 0.5 s) opens a small sheet: save, not interested, report. [?] Not confirmed in sources.
- For a news app, long press opens a bottom sheet with Share, Save, Sources, Report. Light haptic on open.

Scrub when paused:
- Touch the bottom hairline, or drag the dot when paused. The bar grows to about 6 pt, a time label appears above it,
  chrome fades out. [src for the bar, default for the rest]
- Drag seeks live, using seek with zero tolerance on release and coarse tolerance during the drag. Release resumes play. [default]
- Dragging must not trigger paging. Give the bar a 44 pt tall touch zone and claim the gesture first.

Audio during a swipe:
- Audio from the outgoing item fades out as it leaves, 100 to 150 ms, and the incoming item starts at page settle. [default]
- Do not play two items at once. Outgoing player pauses when the incoming is more than 50 percent in. [default]
- Muted state (ringer, mute toggle) persists across items. [src, behavior]

## 3. Motion and polish

- Preload: TikTok loads a few upcoming videos at once so it does not buffer on a good connection. [src]
  Build default: keep previous, current, next, and next+1 as AVPlayerItems, only current plays.
  Show the first frame poster instantly so there is never a black flash. [default]
- Fade chrome in 150 ms and out 150 ms, ease out. Pause glyph 120 ms in. Page settle about 380 ms. [default]
- Text over video: white, semibold, soft shadow (black 35 percent, radius 3, y 1). [default]
  Plus a bottom scrim: linear gradient from clear to black 40 percent over the bottom 35 percent of screen. [default]
- Type: handle 15 pt bold, caption 14 to 15 pt regular, counts 12 pt semibold, tabs 17 pt semibold. [default; clone CSS says 12 pt labels]
- Captions (burned in speech text): TikTok has an optional captions toggle. Default state not confirmed. [?]
  For a news app, off by default, one toggle, remembered. When on, centered at about 62 to 70 percent of screen height,
  max two lines, 18 to 20 pt semibold, with shadow. Never over the right rail.

## 4. SwiftUI notes

Paging choice:
- Use ScrollView + LazyVStack(spacing: 0) + .scrollTargetLayout() + .scrollTargetBehavior(.paging) [src: Apple docs].
  Each page: .containerRelativeFrame([.horizontal, .vertical]). This tracks the finger natively, including rubber banding.
- Bind position with .scrollPosition(id: $currentID). Add .scrollIndicators(.hidden) and .ignoresSafeArea().
- Known bugs: wrong alignment on iOS 26 and 27 when the start index is not 0, and with contentMargins. [src: forums above]
  Workarounds: start at index 0, avoid contentMargins, try .viewAligned with .scrollTargetLayout if offsets drift.
  Test on the oldest and newest iOS we support.
- A custom DragGesture is the fallback only. If used: offset = translation.height, on end compute
  predictedEndTranslation and velocity, apply the snap rule above, animate with the spring. Needs more code and more bugs.
- Need scroll phase hooks (to pause audio at 50 percent)? Use .onScrollGeometryChange (iOS 18) or .onScrollPhaseChange.

AVPlayer:
- One AVPlayer per page slot, pooled (4 slots). Reuse, do not recreate. Use AVPlayerLayer via UIViewRepresentable
  (VideoPlayer adds controls and costs more).
- Set preferredForwardBufferDuration to about 3 to 5 s on neighbors, automaticallyWaitsToMinimizeStalling false for the
  current item once buffered. [default]
- Prefetch neighbor items at page settle. Cancel items more than 2 pages away.
- Loop the current item with a notification on end, or advance to the next story. For a news app, advance to the next story.

Making the drag interactive:
- Read live offset with onScrollGeometryChange. Use it to crossfade chrome and to drive audio volume
  (volume = 1 minus 2 times abs(progress) for the outgoing player). [default]

## 5. News app do and do not

1. Do make the host video the whole screen, edge to edge, under all system bars.
2. Do make a tap pause and resume, with only a brief center glyph that fades. Delete the play button.
3. Do make paging follow the finger and snap at 25 to 30 percent or 500 pt/s. Swipe up goes to the next story.
4. Do put the data card inside the story page, below the host, as one more layer of the same page. It pages with the video.
5. Don't ship the mic button, corner labels, watermarks, or any always-on text. Move the mic into the long press sheet.
6. Don't turn captions on by default. One toggle in the sheet, remembered.
7. Don't add streaks, like counts, mascots, or confetti. No heart burst. Double tap, if used, saves quietly.
8. Do keep a hairline progress bar for the show, with scrub when paused. Fade all chrome out while scrubbing.

## Unconfirmed

- Exact right rail sizes, gaps, fonts, shadow, snap thresholds, spring values, and timings (all tagged default above).
- Captions default state, long press menu contents, any timed auto hide of chrome in the current 2026 app.
