# Research: short market and news clips (read 2026-11-11)

A bounded read of public web sources. Most numbers come from vendor blogs, not platform docs. "(opinion)" marks anything with no source. Re-check the platform rules every quarter.

## Retention
- Hook in 0 to 3 s, promise by about 5 s, then payoff, then a short CTA. Sources: dev.to/bulkdl "hook engineering" 2026; capcut.com/create/short-form-video-hooks.
- Over half of viewers watch with the sound off. Captions that change 2 to 3 times in the first 3 s beat one static caption (vendor claim). Source: revid.ai/blog/the-anatomy-of-a-viral-short-2026.
- Change something on screen every 1.5 to 2.5 s, tied to each number (opinion). One source claims 3+ hard cuts in the first 5 s hurt 30 s retention, with no sample size: clipspeed.ai.
- Target length for a market-data slice: 20 to 30 s (opinion).

## Safe zones at 1080x1920 (approximate; platforms publish none)
- Reels: about 269 top, 672 bottom, 65 each side.
- Shorts: 288 top, 672 bottom, 48 left, 192 right.
- TikTok: 240 top, 660 bottom, 120 each side.
- The universal box is about 900x1400, centred. Keep every word and number inside it, with the bottom 672 px clear of key content. Sources: reap.video/blog/short-form-video-safe-zones; wildandfreetools.com vertical-video-safe-zones-guide-2026.

## Loudness
- Master to -14 LUFS integrated, -1 dBTP. Only YouTube documents this.
- Music bed 12 to 18 dB under the voice, ducked about 6 dB more while the voice is speaking (opinion).

## Music: licensing
- TikTok's trending library is for personal, non-commercial use. Brand accounts may use only TikTok's Commercial Music Library, and trending in-app sounds can't be added through the API. So burn licensed music into the file. Source: developers.tiktok.com/doc/content-sharing-guidelines.
- The YouTube Audio Library is licensed for YouTube only. Never reuse its tracks on TikTok or Reels.
- Pixabay: free, no attribution needed (check each track). Uppbeat free tier: 3 downloads a month, credit required. Epidemic: covers all platforms, but you lose the right to use tracks in new videos if you cancel, and its terms for automated posting are unverified.
- AI music: ElevenLabs Music is seen as the cleanest, and its commercial rights depend on the plan. Suno: commercial use needs a paid tier, and lawsuits are unsettled. Udio: downloads off since Oct 2025. Stable Audio: needs a paid tier. Read the primary terms before using any of them.
- An original bed made in-house (synth or code) needs no licence (opinion, and the safest choice for automation).

## Motion for data
- "Remove to improve": drop anything the voice doesn't say. Label values directly instead of using a y axis, use big type, and use motion to point the eye. Sources: onlinejournalismblog.com 2026-06-23 "showing charts on video"; everviz.com social-media charts case study; journalism.co.uk on FT and WSJ mobile graphics.
- Draw a line on in about 0.8 s, count a number up in about 0.6 s, and hold the final value at least 0.7 s. Show up and down with green or red plus an arrow and a sign, so colour isn't the only cue (opinion).

## Platform rules
- TikTok: posts from an unaudited API client can only be private, so the audit is required. Direct Post allows about 15 posts a day. Set `is_aigc` for AI voice.
- YouTube: set `status.containsSyntheticMedia` on videos.insert. Unverified API projects upload as private until Google audits them.
- YouTube's "inauthentic content" rule (from July 15, 2025): bulk videos from one template with small changes are at risk, and the example given is narration-free slideshows. To stay clear, each clip needs fresh data, a real voice, and a hook that changes daily.
- Instagram (April 2026): accounts that mostly post unoriginal content lose recommendations, judged account-wide over a rolling 30 days. Commentary or transformation counts as original. Plain subtitles don't. Sources: petapixel.com 2026-04-30; tubefilter.com 2026-04-30.
- Instagram API: Meta's docs say 100 posts a day in one place and 50 in another, so plan for 50.
- Meta's AI-label rules for API posts weren't found. Follow up on this.

## Post text and timing
- Shorts: 3 to 5 specific hashtags, with keywords in the title (fluxnote.io 2026). Hashtags matter only a little.
- Markets timing: post around 8:00 to 8:30 am ET, before the 9:30 open, then test (opinion).
- Caption: one line with the key number, 2 to 3 tags, and the app link in the bio (opinion).

## Still to do
- Look at 5 best-in-class daily markets accounts by hand: Brew Markets (@brewmarkets), Bloomberg, CNBC, Yahoo Finance, Axios. The web search couldn't source their formats.
