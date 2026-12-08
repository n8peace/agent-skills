# Extra tells and floors

Adapted from public anti-slop design checklists. Check each tool's license before copying its content.

## Grep before the critic (each hit is a lead, not an automatic fail)
- Emoji in visible strings. Em or en dashes in visible strings.
- Indigo or violet hexes (#6366F1, #8B5CF6 family). More than one gradient per screen.
- Raw hex colors or font names outside the token file.
- `transition: all`. Animating width, height, top or left.

## Tokens
- One hue family. Neutrals tinted toward it. One accent, only for the primary action and live state.
- Type scale ratio 1.2 to 1.333, 4 to 6 sizes. Hierarchy needs real size jumps (15 vs 13 px is noise).
- One spacing scale (4 or 8). One radius, plus pills and avatars. 2 or 3 shadow steps, or borders instead.
- Dark mode: 3 or 4 designed surface steps, never inverted grays.
- A new need gets a new token, never a hardcoded value. Write the decisions, and any rule we chose to skip, in a comment at the top of the token file.

## Motion and states
- Motion marks a change of state, 120 to 250 ms. No entrance animation on every element.
- Hover is a small shift, never a scale-up.
- Every screen has a written empty, loading and error state. Loading uses skeletons, not a lone spinner.

## Web floor
- No eyebrow labels over headings. No letter-spaced capital labels. No single italic word in a heading.
- No dot-separated meta strings. No arrow glued to every link. No decorative status dots.
- No invented metrics, quotes, testimonials or logos.
- Hero: headline 7 words or fewer, one support sentence of 12 words or fewer, 1 or 2 actions, all visible at 1280x800 without scrolling. About 80 words per screen.
- Check at 8 widths (320, 375, 390, 768, 1024, 1280, 1440, 1920). `overflow-x: clip` on html and body, never `hidden` or `100vw`.

## Mobile tells
- Five tabs with a center plus button. Settings or log out as its own tab.
- A tinted 40 px icon chip on every row. Badges or NEW pills on every row.
- A stat triplet header. Blur on cards or tab bars.
- Radius 20 to 24 on everything, inputs included.
- A chevron on rows that don't open a screen.
- A greeting-led home ("Welcome back" with an emoji). Three-slide onboarding.
- Haptics on every tap. Alerts for messages that aren't destructive. Pastel initials avatars.

## Mobile floors
- 44 pt tap targets (expand the hit area, not the visual). Safe-area insets, never a hardcoded top padding.
- Animation on the UI thread. Center layouts only on empty, sign-in and interstitial screens.
- Destructive actions last and red. Every setting must change something, or it doesn't ship.
- Deleting an account clears notifications, cache, tokens and analytics identity.

## Trunk test (every screen, including a deep-link landing)
What app is this? What screen? Where am I? How do I get back? Mark PASS, PARTIAL or FAIL.
