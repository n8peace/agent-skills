---
name: story-visuals
description: Choose and build one useful visual for a news story from legally usable data. Verify every number against a saved source copy, then review the result for truth and design. Use for charts, maps, share cards and interactive news pieces.
---

# Story visuals

Find the one comparison that makes the story clearer. Use a source you may reuse, save the raw source, verify the numbers in code and make the visual at phone size. Read `reference/sources.md` before using a dataset and `reference/newsroom.md` for chart craft. Record critiques in `reference/cases.md` or a project-local case log.

## Decide whether to make a visual

1. Name the claim or comparison the story needs. If the visual adds no fact, omit it.
2. Pick the strongest verified source. Prefer an official dataset, filing or first-party release over a copied table.
3. Check the source's reuse terms in `reference/sources.md` and again at the source before publishing. Mark an unverified license as unresolved.
4. Choose the shape that matches the claim. A bare locator is not a story visual.
5. Reserve the visual for the sentence that names its subject and number. If it does not match the narration, do not show it.

## Shape table

| Story | Preferred source | Visual | What it must show |
|---|---|---|---|
| Sports result | League or licensed scoreboard | Scoreboard | Both teams, final score and source time |
| Rate or market trend | Government series or licensed market source | Scrubbable line or step chart | Source unit, date, comparator from the same source |
| Company result | Filing and company release | Period bars | Revenue, costs or profit as reported |
| Record amount | Filing, ruling or release | To-scale reveal | Familiar old amount and new amount in true units |
| Aircraft incident | Flight data with reuse rights, registry and official report | True-scale path | Last verified reading, uncertainty and source cutoff |
| Earthquake | Official geological feed | Map and magnitude rings | Magnitude, depth, time and later events |
| Election before voting | Election authority and cross-checked race list | Stakes picker or seats at stake | No default choice; threshold and stage |
| Election result | Election authority and attributed calls | Balance bar or history ranking | Called, uncalled and "at least" while counting |
| Parliament | Election authority | Bloc bars against majority | Only blocs printed by the source |
| Court or policy | Ruling or government document | Document card | Date, title and two or three cited figures |
| Outbreak, storm, flood or fire | Official agency data | Curve, track or gauge | One comparator from the same source and a safety note |
| Named place | Public map data | Locator only when relevant | A route, distance or border the story needs |
| One claim or short sequence | The story's cited source | Number, timeline or comparison | A labeled comparator and date |

A new kind needs a usable source, a row in this table, gate rules for its shape, a test and a renderer in each product that adopts it.

## Build order and reuse

- Rank source-backed charts above generic locators. Give the lead story first claim on the data desk.
- For a show, generate structured cards, then let the writer add only verified number, comparison or timeline cards. Add a scoreboard only to a sentence naming both teams and the final score.
- Reused visuals are re-fetched and re-checked. Their stage and date words must still be true. Never reuse a pre-vote chart on vote day.
- An updated story keeps its strongest verified visual. A locator must not replace a built chart or path.
- If a visual changes after publication, label the correction on the visual. Withdraw one that can no longer be verified.

## Truth method

- **Raw copy:** save the exact source bytes, hash and retrieval time. Keep publisher article text only where your rights and retention policy allow it. Otherwise keep facts in your own words and a source link.
- **Verify against the copy:** match each displayed number's exact printed text beside its label. A digit inside a longer number does not count. No fuzzy match. One unverified number drops the visual.
- **No invented numbers:** copy structured values as printed. Use only source-defined transformations unless a derived calculation is explicitly labeled and checked.
- **Freshness:** set an age limit for the latest row. Print "as of" with the source's date.
- **Cross-check lists:** check copied race, poll closing or similar lists row by row against a second source.
- **Source wording:** preserve estimated, preliminary and claimed. Use the source's precision.
- **Narration:** match number words and digit forms from the speech layer. Do not hand a failed match to a weaker visual.
- **Fetch manners:** send a contact User-Agent when required, respect rate limits and stop after a blocked source. Do not use proxies to bypass a block.
- **Sensitive paths:** show uncertainty where a track stops. Do not label a last reading as an impact or imply a cause before an investigator does.

## Code gate

Fail on a number without a source; a source without a name, HTTPS URL or approved host; a label too long for the card; too few points; mixed units; dates out of order; an unknown chart type; a stale "as of"; or an election stage unsupported by the source. For seats, order parties by seats and show vacancies. Reject a bare locator as the lead visual, a country map substituted for a smaller place, and a majority line on a count that is not seats won. Prove each gate with a known pass and known fail before using it in a scoring loop.

## Maps and elections

A locator earns its place only with a story fact drawn on it. If a region, island, county or strait cannot be drawn at its own scale, draw nothing.

Every election chart carries a `before` or `result` stage. Before voting, label seats "At stake" and show no winner or default choice. For results, say "at least" while counting and distinguish called from uncalled seats. Do not call a coalition or government formed until a source does. Re-check stage on every reuse. A chamber balance bar fills from each party's side, hatches uncalled seats in the middle and labels the majority line directly.

## Interactive patterns

- **Scrub:** one control moves one moment through every view. Show a useful comparator from the same source. It fails if it only moves a tooltip or rounds beyond source precision.
- **Picker:** the reader chooses and the math answers. Before a vote, show both candidates and no default pick. The question and result must remain clearly hypothetical in a screenshot.
- **Scale reveal:** open on a familiar amount, fill the new amount to true scale and resolve it into blocks of the familiar unit. Do not skip or round the count.
- **Default state:** show the finished finding for a result story. Let interaction explore the answer rather than hide it.

An interaction must earn its place, remain readable before JavaScript and turn off under reduced motion. Use one idea per piece.

## Design and share card

- Put the finding in the title and one hero on the first phone screen.
- Use standard notation, locale formats, real minus signs and tabular figures. Pair every color cue with a sign or label.
- Use one meaningful red highlight; keep other marks ink or gray. Label values at line ends and comparators where drawn.
- Use true scale where shape carries the claim. Start bars at zero and use steps for rates that hold between decisions.
- Keep labels at least 11 px on the phone with no collisions. Provide a VoiceOver summary or audio graph.
- Show `Source: <agency>` and date. Name the original agency when data arrives through an aggregator.
- For a 4:5 share card, render 1080 x 1350 with the finding, key visual state, source and date. Remove logos or photos you cannot reuse. Keep safety or fatal-story framing calm.

## Critic and ship rule

Use a fresh independent critic who did not build the piece. Give it phone and wide screenshots, light and dark states, key interactions, share card, saved sources, data, verification script and the rubric in `reference/newsroom.md`. Do not give it the builder's reasoning. It scores honesty first, then ranked design fixes.

For a standalone interactive piece, require the code verification gate, 9/10 overall and no rubric line below 8. Retry with a fresh critic for up to three rounds, then skip and record why. For a new card kind, require 8/10 and 13/16 on the newsroom rubric, with no zero on truth, legibility or source. For daily cards, require the code gate, narration agreement and more than a bare locator. Review a sample each week; fix or disable a kind scoring below 8/10.

Capture phone shots at a real 390 px viewport. Fix honesty findings even when they reduce the headline number. Add a one-line lesson to `reference/cases.md` after each critique.
