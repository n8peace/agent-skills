# What works on the feeds: outside reading, Nov 19 2026

**Not yet tested on our own data.** A bounded read of public pages. Most of it is vendor opinion. Treat each line as a guess to test over the next two laps, not as a rule. Where it disagrees with your own measured results, test it before making it a rule.

## What the platforms say themselves

- Instagram: watermarks, reposts and low quality video are less likely to be recommended; original audio is favoured. Source: creators.instagram.com/blog/instagram-recommendations-eligibility-tips-creators
- Instagram's head, Jan 2025, as reported: the top signals are watch time, likes per reach and sends per reach; sends count most for people who do not follow you. Source: socialmediatoday.com/news/instagram-shares-algorithm-2025/738034/
- Instagram reports a "view rate": the share who watch past 3 seconds. Source: techcrunch.com/2025/01/29/instagram-gives-creators-more-insight-into-their-reels-performance
- X: its own spec page refused a fetch, so nothing here is confirmed. An archived ad spec lists 9:16 at 1080 x 1920. Nothing found from X on muted autoplay.
- Meta publishes no safe zone in pixels. Every number below is a third party's estimate.

## Guesses we can check on a 1080 x 1920 still

| Guess | Number | Kind |
|---|---|---|
| Words and the key subject stay clear of the app's own buttons | about 250 px clear at the top, 340 px at the bottom; the bottom right is the most crowded | opinion, third parties disagree (some say the bottom 35%) |
| Caption text height | at least 96 px (5% of height); 134 to 192 px is the range one vendor likes | opinion, one vendor |
| Words per caption line | about 6 words, 32 to 42 characters | partly measured (captioning research) |
| No watermark or other brand's logo in frame | none | Instagram's own guidance |

## Terminal and code on a phone

- Crop or zoom to the part that matters. A bigger font on a whole window is not enough. (opinion, a terminal maker's write-up)
- Few lines, large. (anecdote)
- Push in toward the cursor just before the action, and record large enough to crop without blur. (opinion, screen recording tool makers)
- Do not push in so far that the viewer loses where they are. (same)

## Applying the safe area

Fill the lower band with picture or motion, but keep words above platform controls. A whole terminal screen is still a page of tiny text at phone size; crop to one or two meaningful lines. Treat a pre-check warning for bottom-band text as a note until a current platform preview confirms the issue.

## Not found

- Any measured completion, retention or share number from a named source. Blog figures had no primary source.
- How much of the frame the subject should fill, or what viewers read as "template".
- A frame by frame study of any developer tool's launch video.
- Your own posted-video log and later actions are the best local evidence.
