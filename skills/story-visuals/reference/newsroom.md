> Read with `sources.md`. This file studies newsroom techniques and the sources behind them. Your product rights and the source review determine what you may reuse.

# Newsroom story visuals: story type to single best visual

Research date: 2026-11-02. For: news story cards and standalone visual stories, phone first.
Scope: write-up only. No code.

## 0. How to read this document (verification honesty)

I could not render most newsroom graphics. NYT, Reuters, WSJ, Bloomberg, Guardian, Flightradar24 (FR24), ISW's main site and several others block automated fetches (403 or refused). I did not try to get around those blocks. So I use three evidence tags:

- **[F]** I fetched the page body (text only, I could not see images). Facts about structure, wording, sourcing are checked.
- **[V]** Outlet, headline, date and URL are real and were listed by a third-party index (mostly Datawrapper's weekly "Data Vis Dispatch", which links to each outlet's graphic) or by a search result. I did not read the page. The "visual form" is the Dispatch caption or inferred from the headline/URL. Treat the form as likely, not proven.
- **[K]** Standard desk practice from my background knowledge. Not re-verified this session. Use as a hypothesis, check against a live example before copying.

Numbers for crashes come from search-result summaries of FR24 blog posts, AirNav Radar, NBC News and news reports. Re-check against the primary source before anything goes on air.

Datawrapper indexes used (all [F]): https://www.datawrapper.de/blog/data-vis-dispatch-january-9-2024 , ...-june-11-2024 , ...-july-9-2024 , ...-august-13-2024 , ...-october-15-2024 , ...-november-12-2024 , ...-january-7-2025 , ...-january-14-2025 , ...-february-4-2025 , ...-april-8-2025 , ...-june-17-2025 , ...-july-15-2025 , ...-november-4-2025 , and the 2026 issues of July 7, July 21, October 13, October 20, October 27 (slugs in section sources).

For an audio-first news product, use time language that stays valid when a person listens later. Crash charts should use elapsed seconds from the event (T-0, T+30s), not an unexplained clock time.

---

## 1. Decision table (the answer)

| # | Story type | Single best visual | Headline pattern | Accent mark | Primary source |
|---|---|---|---|---|---|
| a1 | Aviation crash, takeoff/approach | Two stacked panels on one time axis: altitude (line) over vertical speed (bars), T-0 at the first anomaly, last-received point marked | "Climbed to 625 ft, then sank for 5 seconds" (finding, hedged) | The reversal point (peak altitude, or the first dive sample) | ADS-B (FR24, ADS-B Exchange, FlightAware), then investigator FDR when published |
| a2 | Aviation, high-altitude upset (dive, stall, spin) | Altitude-vs-time with a vertical-speed callout at the extreme sample and a benchmark band "normal descent" | "Fell 29,100 ft in about 2 minutes" | The steepest-descent sample | Same, plus investigator preliminary report |
| a3 | Aviation, spiral/turn | Plan-view track coloured by altitude, with turn count, beside a small altitude-time strip | "Five turns on the way down" (only if the report says so) | Track colour ramp, one hue | ADS-B track, investigator report |
| a4 | Midair or runway conflict | Plan map plus side-view altitude profile for both aircraft on a shared time axis | "The helicopter was above its 200 ft limit" (only once official) | The vertical gap at closest approach | ADS-B Exchange, NTSB docket |
| b | Election, parliament seats | Seats bar (or hemicycle) against a majority line, then change vs last election | "Labour wins a landslide: 412 of 650" (finding with number) | The winner and the majority line | Official election authority, AP/Reuters results feed |
| c | War, front line | Control-change map: last N days of gains in accent colour over greyed prior control, dated, with claimed vs assessed separated | "Russia gained ~X sq km in 30 days" | Newly changed territory only | ISW/Critical Threats, DeepState, official statements |
| d | Outbreak | Daily-cases bars with 7-day line (epidemic curve), confirmed vs suspected separated; small map of affected zones as secondary | "Cases doubled in three weeks" | Latest week | WHO/ministry sitrep, CDC, ECDC |
| e | Economy release | One number vs expectation and trend: line with the new print as the accent dot; for jobs, bars with initial vs revised | "Inflation cooled to X%, below forecast" | The new print | BLS, BEA, ONS, Fed (primary release) |
| f | Court case or ruling | Vote lineup strip (justices in a row, sides coloured, author marked) or a timeline of procedural steps | "Six justices ruled the tariffs unlawful" | The majority bloc | Opinion PDF, docket |
| g1 | Hurricane | Track plus intensity-vs-time (wind and pressure), cone shown but labelled as track-only | "Melissa strengthened X mph in 24 hours" | Rapid-intensification stretch | NHC advisories |
| g2 | Wildfire | Perimeter map with containment %, wind arrow, structures threatened | "Fire is 5% contained and growing east" | Active perimeter | CAL FIRE/NIFC, satellite (VIIRS) |
| g3 | Earthquake | Epicentre with shaking-intensity contours and PAGER alert level; aftershock dots by time | "Magnitude 6.X, shaking felt by N million" | Strongest-shaking zone | USGS ShakeMap/PAGER |
| g4 | Flood | Gauge hydrograph with flood-stage lines and forecast crest, plus inundation map | "River will crest at X ft, 3 ft above major flood stage" | Crest vs flood stage | NWS/USGS gauges |
| h | Sports | Score-progression or win-probability step line with the decisive moment annotated; for tournaments, the one stat that explains the result | "Spain won it in the 108th minute" (finding) | The decisive event | League/official stats, Opta-type data |
| i | Culture | Bar of opening vs comparable openings with a benchmark line; for charts, rank change; for awards, winners marked on the nominee list | "$100M opening, best of the year" | The new entry | Box Office Mojo/The Numbers/Comscore, Billboard/Luminate, award body |
| j | Company news | Reported vs consensus pair (dots), then the one segment that moved; IPO: offer to open to close ladder; layoffs: cut as % of workforce | "Revenue beat by 3%, cloud grew 31%" | Surprise bar | SEC filing/8-K, press release, WARN notice |
| k | Policy/legislation vote | Chamber tally strip (100 dots or a 51-50 bar) with defectors named, plus one "what changes" bar | "Senate passes it 51-50; three Republicans vote no" | The defectors | Senate/House clerk roll call, CBO, congress.gov |

Rule of thumb that all of these share: a single finding as the title, one accent mark, direct labels on the data, source and "as of" line on the card.

---

## 2. Cross-cutting craft moves (seen repeatedly, what "premium" means in practice)

1. **The finding is the title.** Our World in Data's Data Insights do this by format: "No matter what poverty line you choose, the share of the global population below it has declined." One chart, a few short paragraphs, direct value labels ($3 line: 36% to 10%), source in alt text, CC BY license. [F] https://ourworldindata.org/data-insights/no-matter-what-poverty-line-you-choose-the-share-below-it-has-declined-globally
2. **Annotate on the data, not in a legend.** The Datawrapper payroll-revisions bar chart ("Revisions to nonfarm payroll estimates", Jan to Jul 2025) puts initial vs latest estimate side by side and calls out one bar: May, 139,000 revised to 19,000. [F] https://datawrapper.dwcdn.net/BSo40/2/
3. **One accent colour.** Everything else grey. The accent marks the moment that matters (the dive, the defectors, the new print).
4. **Source and date on the graphic.** Al Jazeera English's Air India chart carries the source line "Source: Flightradar24 | June 12, 2025". [F] https://datawrapper.dwcdn.net/nBf4Q/6 . The Straits Times Graphics chart of the same crash credits "Reuters and AFP". [F] https://datawrapper.dwcdn.net/06YgR/2
5. **Small multiples for comparison, not 3D for show.** Zeit and Spiegel use small-multiple maps for per-country EU results; Le Monde, NYT, Guardian and Spiegel use waffle maps for parliament composition. [V] (Dispatch June 11, 2024)
6. **Honest uncertainty drawn, not just written.** NHC defines its cone as circles sized so two-thirds of past track errors fall inside, and warns that impacts extend beyond the cone. [F] https://www.nhc.noaa.gov/aboutcone.shtml . ISW separates "assessed" from "claimed" and prints its data cutoff. [F]
7. **Scrubbable time only when time is the story.** NYT, Reuters and Le Monde use time-scrubbing for fires, storms, medal tables. [V] For a podcast card, a static "before/after" or "T-0 to T+N" is cheaper and more robust.
8. **Restrained basemaps.** Muted land, thin borders, labels only for places the story names. [K]
9. **Mobile reading in 3 seconds.** Short title (under about 12 words), one chart, 3 to 5 labels, 11 px minimum labels, no hover dependence. [K]
10. **Context benchmark.** Place the number against one comparator (last year, forecast, normal descent rate, 2022 runoff). La Nación compared Brazil's 2022 and 2026 runoffs on one chart. [V] (Dispatch Oct 27, 2026)

---

## 3. Story types in depth

### (a) Aviation crashes and in-flight emergencies

#### a.0 What the data actually is (read this before designing anything)

- ADS-B is the aircraft's own broadcast. Aggregators (FR24, FlightAware, ADS-B Exchange, AirNav Radar) sample it about once or twice a second where they have receivers. FR24 says it collects raw ADS-B roughly twice per second. [K via search summary of FR24 post]
- **Altitude is barometric, uncalibrated, above mean sea level at standard pressure, not height above the ground.** FR24's Air India post says this explicitly and says the airport sits about 200 ft above sea level, so ground height was lower than the 625 ft peak. [V via search summary]
- Vertical speed in FR24 posts is the aircraft-reported value, and FR24 says it also computes height above ground separately. For Voepass, FR24 said the transponder's ground speed was unreliable and used true airspeed instead. [V via search summary]
- The last point is "last received", not impact. Low aircraft lose receiver coverage; the chart can end above ground, or (as commenters note on Asiana 214) a final point can occur after impact. [K, forum commentary]
- ADS-B has no attitude (pitch, roll). "Dive angle" from ADS-B is the path angle (flight-path angle), which you can compute as atan(vertical speed in ft/s / ground speed in ft/s). It is not the aircraft's nose attitude. A flat spin sinks fast with the nose near level, so a "dive angle" label would mislead. (My reasoning, consistent with the CENIPA flat-spin finding below.)
- ADS-B can be wrong. One commentator on MU5735 noted that ADS-B "has its own sources of error" and cited the 2020 Calabasas crash. [V via search summary]
- Preliminary NTSB reports say ADS-B track data is "preliminary and subject to change". [V via search summary of NTSB prelim for the Philadelphia Learjet]

#### a.1 Anchor cases and what is on record

| Case | Date | Data points to chart (as reported) | Primary-source status |
|---|---|---|---|
| Air India 171, Boeing 787, Ahmedabad | 2025-06-12 | FR24: peak 625 ft barometric, last frame about 5 s later, early vertical speed about -475 fpm. AAIB prelim (2025-07-12): fuel switches moved RUN to CUTOFF about 1 s apart shortly after takeoff, 180 kt at that moment; recorder ended seconds later. Roughly half a minute airborne. | AAIB final not found as of this research; government said in July 2026 it is in final stage. |
| Jeju Air 2216, Boeing 737-800, Muan | 2024-12-29 | AirNav: last ADS-B 505 ft. Investigator-derived (per Korean press): recorders stopped at 498 ft, 161 kt; embankment struck at about 232 km/h (lawmaker citing the board). | Board analysis ongoing; embankment and bird strike discussed. |
| DCA midair, CRJ700 vs UH-60 | 2025-01-29 | NBC: ADS-B Exchange shows jet descending from about 4,000 ft to about 300 ft; helicopter last broadcast about 200 ft. | NTSB board vote on probable cause 2026-01-27: FAA route placement and reliance on visual separation among causes. Report ~500 pages pending. |
| Voepass 2283, ATR 72, Vinhedo | 2024-08-09 | FR24: cruise 17,000 ft, max reported descent -24,064 fpm at 16:22:08Z, 89 s from first sign of trouble to last data. | CENIPA final report IG-141/CENIPA/2026 (2026-07-23): icing, 19 contributing factors, flat spin of roughly 68 s after pilot input at stall (per Reuters). |
| China Eastern 5735, 737-800, Wuzhou | 2022-03-21 | FR24: cruise 29,100 ft, then -31,000 fpm; recovery to about 8,600 ft reported by SCMP; last frame 3,225 ft. | Intentional-act reports (WSJ) were sourced to unnamed people; no final Chinese report found in my searches. Do not repeat as fact. |
| Med Jets 056, Learjet 55, Philadelphia | 2025-01-31 | FR24: max altitude 1,650 ft, highest vertical rate -11,008 fpm; final point about 1,275 ft and 242 kt. | NTSB still without a cause as of 2026 coverage. |
| UPS 2976, MD-11, Louisville | 2025-11-04 | Flight recorder radio altitude: never above about 30 ft AGL; ADS-B last 475 ft MSL, 183 kt. Left engine and pylon separated on the takeoff roll. | NTSB prelim; fatigue cracks in pylon lugs reported. |
| Citation N611VG, Virginia | 2023-06-04 | ADS-B Exchange: spiral descent over 30,000 fpm. | NTSB investigation. |

URLs found for these:
- FR24 posts (blocked to my fetcher, URLs from search): https://www.flightradar24.com/blog/flight-tracking-news/major-incident/air-india-171-crashes-shortly-after-take-off-from-ahmedabad/ ; .../voepass-atr72-crashes-near-sao-paulo/ ; .../china-eastern-airlines-flight-5735-crashes-en-route-to-guangzhou/ ; .../jeju-air-2216-muan/ ; .../medevac-learjet-55-crashes-near-philadelphia/
- AirNav Radar (fetched [F]): https://www.airnavradar.com/blog/south-korea-jeju-air-flight-crashes-at-muan-airport . Text only: a "Last Recorded Flight Data" section with a tracking screenshot, plus a route image; it flags that ADS-B has gaps and that the last point does not explain the cause.
- The Air Current, Jon Ostrower, 2022-03-22, "China Eastern 5735's sudden sharp dive put in context" [F, charts not visible]: assembled comparisons around the 31,000 fpm dive with rollover detail. https://theaircurrent.com/aviation-safety/china-eastern-5735s-sudden-sharp-dive-put-in-context/
- SCMP, "data suggests plane pulled out of first dive before another sent it crashing", 2022. [V] https://www.scmp.com/news/china/article/3171470/china-eastern-airlines-flight-mu5735-data-suggest-pilots-pulled-out
- Pensacola News Journal via Yahoo (2023-06-05), N611VG, cites ADS-B Exchange globe trace for the 30,000 fpm descent and FlightAware for departure times; it notes the tail number mismatch in its own headline. [F] https://www.yahoo.com/news/nv611g-dropped-more-30k-feet-144326272.html

#### a.2 Newsroom visuals for these events (published examples)

| Outlet | Title | Date | Form (tag) | URL |
|---|---|---|---|---|
| NYT | How the Jeju Air Plane Crashed: Timeline, Maps and Photos | 2024-12-31 | Timeline, maps, photos [V] | https://www.nytimes.com/interactive/2024/12/31/world/asia/jeju-plane-crash-maps-photos.html |
| Reuters | Bird strikes are a serious challenge for aviation | 2025-01-29 | Illustrated visual story [V] | https://www.reuters.com/graphics/SOUTHKOREA-CRASH/BIRDSTRIKES/egpbjdamxpq/ |
| NYT | How the Air India Plane Crashed: Maps and Photos | 2025-06-12 | Maps, photos [V] | https://www.nytimes.com/interactive/2025/06/12/world/asia/india-plane-crash-map.html |
| Reuters | Where the Air India flight to London Gatwick crashed | 2025-06-12 | Map [V] | https://www.reuters.com/graphics/INDIA-CRASH/MAP/jnpwlqbryvw/ |
| Guardian | What we know so far about the Air India flight 171 crash: a visual guide | 2025-06-12 | Visual guide; per a syndicated listing it cites Flightradar24 for the 625 ft signal-loss height [V, Guardian URL not confirmed, page blocked] | search: https://www.inkl.com/news/what-we-know-so-far-about-the-air-india-flight-171-crash-a-visual-guide |
| Al Jazeera English (Datawrapper) | Air India flight crashes on takeoff from Ahmedabad | 2025-06-12 | Embedded graphic, source line "Flightradar24 | June 12, 2025" [F] | https://datawrapper.dwcdn.net/nBf4Q/6 |
| NBC News | The deadly midair crash over D.C. area in charts and maps | 2025-01-30 | Charts and maps; credits ADS-B Exchange for altitude and Army mishap data [F text] | https://www.nbcnews.com/data-graphics/dc-plane-crash-flight-path-altitude-black-hawk-helicopter-american-air-rcna190025 |
| Reuters | Maps of the Washington DC plane crash | 2025-01-30 | Maps [V] | https://www.reuters.com/graphics/USA-CRASH/WASHINGTONDC-AIRCRAFT/dwvkkwyzxvm/ |
| NYT | How the Plane and Helicopter Collided in Washington: Maps and Graphics | 2025-01-30 | Maps, graphics [V] | https://www.nytimes.com/interactive/2025/01/30/us/washington-dc-plane-crash-helicopter-maps-photos.html |
| NYT | Criss-Crossing Routes in D.C. Airspace Leave Little Room for Error | 2025-02-01 | Routes graphic [V] | https://www.nytimes.com/interactive/2025/02/01/us/dca-air-traffic-plane-crash.html |
| WSJ | How a Plane and a Helicopter Collided in a Crowded Airspace Around Reagan Airport | 2025-01-31 | Explainer [V] | https://www.wsj.com/business/airlines/plane-crash-helicopter-washington-explained-6e8f82f6 |
| WSJ | Boeing MAX: A Tale of Two Crashes (Information is Beautiful Awards entry) | 2019 | Combines data visualisation, annotated 3D models, animation, cartography [V via awards listing] | https://informationisbeautifulawards.com/showcase/3834-boeing-max-a-tale-of-two-crashes |
| Nikkei Asia | JAL Haneda runway collision, "what happened" | 2024-01-09 | Video/graphic explainer [V] | https://vdata.nikkei.com/newsgraphics/haneda-runway-collision/ |
| The Aviation Herald | Daily incident/accident reports | ongoing | Text-first, no charts on index [F] | https://avherald.com/ |

What The Aviation Herald does [F]: headlines are a strict pattern: operator, aircraft type code, place ("at" an airport, "near", "enroute"), date written "Oct 28th 2026", then the plain problem ("fuel control problem", "tail strike on go around", "engine shut down in flight"). Category is an icon (Incident, Accident, Report, News), not a headline prefix. No ADS-B plots on the index. The lesson for us: neutral, formulaic description in the headline; leave cause to the body and the investigator. Examples: https://avherald.com/h?article=54678fa8&opt=0 (Busan A321, Nov 2 2026), https://avherald.com/h?article=5437e8a6&opt=0 (United B763, Oct 12 2026).

#### a.3 The right visual per flight situation

**A1. Takeoff or approach crash with few seconds of data (Air India 171, Jeju 2216, Philadelphia Learjet, UPS 2976)**
- Form: **altitude-vs-time line with a vertical-speed bar strip underneath, shared time axis, x = seconds from the first anomalous sample (T-0)**. Final sample drawn as an open circle labelled "last received". Ground line drawn as a thin solid baseline with airport elevation noted ("airport about 200 ft above sea level"). A faint dotted line at the barometric-to-ground offset keeps the reader honest about 625 ft not being 625 ft AGL.
- Why this form: the story in Air India 171 is "it climbed briefly, then did not keep climbing, then fell, within a few seconds". Altitude alone shows the arc; vertical speed shows the moment it flips sign.
- Accent: one mark at the peak or at the first negative vertical-speed sample. Everything else grey.
- Title as a finding, hedged: "Rose to 625 ft above sea level, then lost height within seconds". No cause words.
- Add: elapsed-time ticks (0, 10, 20, 30 s). No clock times (project rule).
- Companion: a small plan-view inset (runway, track, last point, crash location) in muted basemap. Reuters and NYT both led Air India with maps. [V]
- Add the official-record layer when it exists: for Air India the AAIB preliminary events (fuel switch positions, speeds) can be added as vertical event ticks once published, with the label "per AAIB preliminary report". That is data from the aircraft's own recorder, a different class of evidence than ADS-B, so draw it in a different line style.

**A2. High-altitude dive, stall, upset (China Eastern 5735, Voepass 2283)**
- Form: **full-flight-phase altitude-vs-time (cruise on the left, drop on the right) with the extreme vertical-speed sample called out, and a benchmark band "typical descent range" for context**. For Voepass, annotate -24,064 fpm; for MU5735, -31,000 fpm.
- Because the descent is a near-vertical line on a normal scale, give the drop its own zoomed panel (last 120 s) and keep the full-flight panel small. Small multiples of two panels, not one cramped chart.
- Context benchmark: The Air Current made exactly this move on 2022-03-22, placing the observed 31,000 fpm against comparison cases. [F, content not visible] I recommend the same but keep the comparison honest: show an "airliner typical descent roughly 1,500 to 3,000 fpm" band (label as approximate, source needed before use) and other incidents only if their data is from the same kind of source.
- Show the recovery attempts if the data has them. SCMP reported the MU5735 data showing a pull-out near 8,600 ft before a second descent; the chart should show that as a notch with a label "reported by SCMP from FR24 data" until an investigator's chart exists. [V]
- Dive angle: if you must show it, label it "flight path angle (from ADS-B)", compute atan(vertical speed / ground speed), and add the note "not the nose attitude". For a spin (Voepass) skip the angle entirely: path angle is not meaningful.

**A3. Spiral or turns (Voepass 2283; N611VG 2023)**
- Form: **plan-view track as a thin line coloured by altitude (one-hue ramp, light to dark) with a small altitude-time strip beside it**. A turn count ("five rotations") appears only if the investigator says it. Heading from ADS-B track angle is unreliable at low ground speed. [K]
- Direction arrow at start, "last received" circle at end, scale bar. Basemap: terrain-free pale land; the crash site neighbourhood shown only as place names.
- Avoid a 3D ribbon on a phone unless it is a still image with fixed camera. A 3D ribbon is a nice desk feature (NYT/WSJ do it on desktop) but costs readability on small screens. [K]
- Title: "Track shows tight turns during the descent" for the early story; the CENIPA final report allows "flat spin" language now: Reuters reported CENIPA found a flat spin of about 68 s after the crew pulled the nose up at the stall, with 13 s between the low-speed warning and the stall. [V via search summaries; check original IG-141/CENIPA/2026]

**A4. Midair and runway conflicts (DCA 2025, Haneda 2024)**
- Form: **two-panel: plan map with both tracks and the collision point; below it a side-view altitude profile for both aircraft on a shared distance or time axis, with the route altitude ceiling drawn as a line**.
- Key accent: the vertical gap or the ceiling breach. NBC credited ADS-B Exchange for altitude and Army mishap data for the helicopter. [F]
- Caveat to draw: helicopter and jet altitude errors. The NTSB examined altimeter error of up to about 130 ft for the UH-60L over the Potomac, per coverage. [V via search summary] With a 200 ft route ceiling, that is as big as the thing being measured. Show the uncertainty band.
- Time: ATC audio transcript lines on the timeline are a strong premium move (NYT and WSJ did annotated audio). Quote only what the NTSB has released.
- Wait for the official line before the title says why. Preliminary: "Helicopter was above its route ceiling" appears in NTSB hearing coverage. Final: probable cause adopted Jan 27 2026.

**A5. Mechanical emergency without a crash (engine out, depressurisation, diversion)**
- Form: **altitude-vs-time with phase labels (cruise, descent, diversion, landing) and a one-line "what the crew declared" in quotes if public**. FR24 and FlightAware both publish a graph of the flight with altitude and speed. [K]
- Headline neutrality per The Aviation Herald.

#### a.4 Where the data comes from

| Need | Source |
|---|---|
| Quick public track, altitude, vertical speed | FR24 (publishes CSV of frames for major events; the Air India post links one per search summary), FlightAware, ADS-B Exchange, AirNav Radar |
| Official timeline | Investigator preliminary or final report (NTSB, AAIB India, CENIPA, KNKT, BEA, Korea ARAIB) and docket exhibits |
| Aircraft identity, ownership | National registries, aviation-safety.net wikibase |
| Terrain / elevation | USGS or SRTM, for height above ground |

#### a.5 Pitfalls and ethics for crashes

- **Never imply cause from ADS-B.** The headline states what was observed ("lost altitude"), not why. Use "according to flight-tracking data" and "investigators have not determined a cause". Cause language only after the investigator publishes, with their name and the report number.
- **Label "last received", never "impact".** FR24-sourced pieces say "last received data". [V]
- **Uncalibrated altitude.** Always say "above sea level (barometric)" in a footnote; show the airport elevation.
- **Ground speed is not airspeed.** FlightAware shows ground speed, not airspeed, and wind changes the difference. [K, forum commentary]
- **Rate numbers differ between tools.** Philadelphia: -11,008 fpm (FR24) vs "11,000" and "247 kt vs 242 kt" in other outlets. Quote one source, name it.
- **No gore, no victims' images, no fireball video as the visual.** Use the data graphic and a neutral map. If a photo is needed, wreckage at distance, never people. [K]
- **Do not imitate "if it bleeds it leads".** A crash card runs once with the facts and a "What investigators have said" line; do not re-run it at every update without new information.
- **Intentional-act or pilot-blame stories** (MU5735 via WSJ, Air India via Italian press): the AAIB rejected reports as premature in Feb 2026. [V] Do not carry unnamed-source claims onto the card.
- **Casualty counts change.** Flag "preliminary". A tail-number typo in a headline (N611VG vs NV611G in the 2023 Virginia story) is a real error mode; check registrations twice. [F]
- **No stock footage or look-alike photos without a caption** saying "file photo of a similar aircraft" (AirNav did this). [F]
- **Misinformation traps.** After the Philadelphia crash, a missile/comet hoax circulated (Lead Stories debunk). [V] A calm data card helps.

---

### (b) Elections and parliament seats

**Best visual**
- Parliamentary result: **seats bar (or hemicycle) with a majority line, plus change vs last election as small +/- labels**. The hemicycle is a dot arc coloured by party; it is the widely understood form, but a horizontal stacked bar against a labelled majority line reads faster on a phone. [K]
- Multi-seat European Parliament-style results: **waffle map** (one square per seat, grouped by country). Le Monde, NYT, Guardian, Spiegel all used it for 2024. [V]
- Presidential / runoff: **margin by region map plus shift vs previous election**. NYT's 2026 Brazil piece "How Lula Came Back" used maps. [V]
- Race not yet called: **probability or polling line with uncertainty band, ending on the latest poll**. EL PAÍS used a line of runoff polling evolution in Brazil. [V]

**Published examples**

| Outlet | Title | Date | Form (tag) | URL |
|---|---|---|---|---|
| Le Monde | 2024 European elections results: Explore our map and view the make-up of the future Parliament | 2024-06-09 | Waffle map [V] | https://www.lemonde.fr/en/international/article/2024/06/09/2024-european-elections-results-explore-our-map-and-view-the-make-up-of-the-future-parliament_6674304_4.html |
| NYT | European Union 2024 Parliament Election Results | 2024-06-09 | Waffle map [V] | https://www.nytimes.com/interactive/2024/06/09/world/europe/results-european-union-parliament-election.html |
| Guardian | European election results 2024: live from across the EU | 2024-06-09 | Waffle map [V] | https://www.theguardian.com/world/ng-interactive/2024/jun/09/european-elections-results-2024-europe-eu-parliament |
| Reuters | EU election results | 2024-06-10 | Chart [V] | https://www.reuters.com/graphics/EU-ELECTION/RESULTS/klvynzzawpg/ |
| Economist | Who will form the next European parliament? | 2024-06-11 | Chart [V] | https://www.economist.com/interactive/eu-elections-2024-polls-parliament |
| NYT | Anatomy of a Landslide (UK vote share by seat) | 2024-07-05 | Interactive map [V] | https://www.nytimes.com/interactive/2024/07/05/world/europe/uk-election-results-map-vote-share.html |
| Guardian | Twelve charts that show how Labour won by a landslide | 2024-07-05 | Charts [V] | https://www.theguardian.com/politics/ng-interactive/2024/jul/05/eleven-charts-that-show-how-labour-won-by-a-landslide |
| Bloomberg | Reform UK Surge Turned a Labour Election Win Into a Tory Wipeout | 2024-07-05 | Graphic [V] | https://www.bloomberg.com/graphics/2024-uk-election-reform-votes-surge-labour-win-conservative-loss/ |
| Le Monde | Législatives 2024: 155 circonscriptions changent de couleur politique | 2024-07-08 | Seats that switched [V] | https://www.lemonde.fr/les-decodeurs/article/2024/07/08/legislatives-2024-155-circonscriptions-changent-de-couleur-politique_6247852_4355770.html |
| Bloomberg | French Left Alliance Wins Most Seats, Far Right Fails to Carry First-Round Victory | 2024-07-08 | Interactive results [V] | https://www.bloomberg.com/graphics/2024-french-election-results/ |
| NYT | Where India Turned Against Modi | 2024-06-07 | Map [V] | https://www.nytimes.com/interactive/2024/06/07/world/asia/india-election-map.html |
| NYT | How Lula Came Back | 2026-10-26 | Maps [V] | https://www.nytimes.com/interactive/2026/10/26/world/americas/brazil-election-results-maps.html |
| La Nación | Elecciones en Brasil (2022 vs 2026 runoffs) | 2026-10-26 | Comparison chart [V] | https://www.lanacion.com.ar/el-mundo/elecciones-en-brasil-el-mapa-de-resultados-de-lula-da-silva-y-flavio-bolsonaro-en-vivo-nid25102026/ |
| Bloomberg | Brazil Election Live Results | 2026-10-26 | Live results [V] | https://www.bloomberg.com/graphics/2026-brazil-election/ |
| NYT | Four Ways Israel's Election Could End. Eventually. | 2026-10-25 | Scenario interactive (coalition arithmetic) [V] | https://www.nytimes.com/interactive/2026/10/25/world/middleeast/israel-election-results-netanyahu-eisenkot-government.html |
| NYT | Just How Much Are Young Voters Backing Democrats Now? See the Shift | 2026-10-22 | Poll shift chart [V] | https://www.nytimes.com/2026/10/22/upshot/young-voters-polls-midterms.html |
| Economist | Polls suggest a sweeping Democratic victory. History suggests caution | 2026-10-21 | Chart [V] | https://www.economist.com/graphic-detail/2026/10/21/polls-suggest-a-sweeping-democratic-victory-history-suggests-caution |
| Datawrapper | Election year 2024 retrospective (398 of 1,570 Dispatch visualisations were about elections) | 2025 | Index [F] | https://www.datawrapper.de/blog/election-year-2024 |

**What makes them premium**
- Title states the result with a number ("Labour landslide", "155 seats changed colour"), not "Election results".
- Party colours are fixed across the whole piece; unaligned seats are grey. Colour carries the party, not the winner label.
- Majority threshold is a line labelled with the number (326 of 650 for UK, 218 of 435 for the US House). [K]
- Change vs last election is a small delta per party; seat flips are the headline of Le Monde's piece. [V]
- Live results show "% counted" and an "as of" stamp; never a bare number.
- For polls: show range and the latest dot; The Economist ties polling to "history suggests caution", an honest-uncertainty headline. [V]

**Data and source**
- Official result feed of the election authority (Electoral Commission, TSE in Brazil, Interior Ministry France, state secretaries in the US). AP/Reuters race calls for the US. Pollster data (Times/Siena, YouGov, Pew).
- Seat count, vote share, turnout, % counted, last-election seats for deltas.

**Pitfalls**
- Do not call a race before AP or the election authority does. Name the source of the call.
- Seats and vote share tell different stories (UK 2024: Reform surge vs Labour seats). Label which one the chart shows. [V]
- Disputed or partial counts: state "projected" vs "final".
- Do not map land area; use equal-weight cartograms or seat dots so empty land does not "win".
- Midterm / forecast stories: probability is not a prediction of the margin.
- No mocking of candidates in a caption; neutral labels.

---

### (c) Wars and front lines

**Best visual**: **control-change map** at one zoom level, cropped to the area the story is about: prior control in light grey, last 7 or 30 days of change in one accent colour, a small "contested" hatch, three place labels, scale bar, and a sourcing line with "as of" date. Separate **"assessed" from "claimed"** in the legend. Supporting number: a bar of monthly square kilometres.

**What ISW/Critical Threats does** [F] (https://www.criticalthreats.org/analysis/russian-offensive-campaign-assessment-october-16-2026 and ...-november-28-2025):
- Daily static maps titled "Advances in Ukraine 2025 as of November 28, 2025", "Russo-Ukraine War November 28, 2025", plus regional maps (Pokrovsk, Kupyansk, Zaporizhia etc.), a daily interactive ArcGIS map, a 3D control-of-terrain map, a monthly time-lapse archive.
- Map vocabulary in the text: "Assessed Russian advances", "Assessed Ukrainian advances", "Assessed Russian infiltrations", "Unconfirmed claims", "Refinement of areas under Russian claims".
- Header carries "Assessment as of: 8:15 PM ET" and "Data Cutoff: 12:45 PM ET". Reports key to "geolocated footage", "satellite imagery", "according to the Russian MoD". Endnotes numbered. Mapping methodology statement linked: https://understandingwar.org/analysis/russia-ukraine/mapping-methodology-ukraine-product-line/
- Places Russian-claimed numbers beside ISW's own assessed numbers, e.g. a leader's claimed gains vs ISW's assessed gains for the same period.
- Our version: keep the vocabulary, drop the clock time (project rule): "Data as of Monday evening".

**Published examples**

| Outlet | Title | Date | Form (tag) | URL |
|---|---|---|---|---|
| Economist | Russia's summer Ukraine offensive looks like its deadliest yet | 2025-07-09 | Chart [V] | https://www.economist.com/interactive/graphic-detail/2025/07/09/russias-summer-ukraine-offensive-looks-like-its-deadliest-so-far |
| Economist | Russia is losing its grip on Crimea | 2026-07-16 | Map (inferred) [V] | https://www.economist.com/graphic-detail/2026/07/16/russia-is-losing-its-grip-on-crimea |
| Le Monde | Guerre en Ukraine: sur un front quasi figé en 2023, les maigres gains territoriaux de Kiev... | 2024-01-09 | Front-change graphic [V] | https://www.lemonde.fr/les-decodeurs/article/2024/01/09/guerre-en-ukraine-sur-un-front-quasi-fige-en-2023-les-maigres-gains-territoriaux-de-kiev-sont-grignotes-ailleurs-par-la-russie_6156776_4355771.html |
| NYT | Maps and Photos: The Israel-Iran Conflict | 2025-06-16 | Maps, photos [V] | https://www.nytimes.com/interactive/2025/06/12/world/middleeast/iran-israel-maps.html |
| Reuters | Maps and images of Israel's strikes on Iran and Iran's retaliation | 2025-06-17 | Maps, images [V] | https://www.reuters.com/graphics/IRAN-NUCLEAR/ISRAEL/dwvklgrgjpm/ |
| Economist | Tracking the Israel-Iran war | 2025-06-16 | Interactive tracker [V] | https://www.economist.com/interactive/middle-east-and-africa/2025/06/13/tracking-the-israel-iran-war |
| Guardian | The Israel-Iran war in maps, videos and satellite images | 2025-06-17 | Maps, video, satellite [V] | https://www.theguardian.com/world/2025/jun/16/visualised-israel-iran-war-maps-videos-satellite-images |
| NYT | Where visual evidence shows Israeli troops in Lebanon | 2024-10-11 | Evidence-geolocated map [V] | https://www.nytimes.com/article/israel-lebanon-invasion-map.html |
| NYT | New Images Show Lebanese Border Villages Flattened in Israeli Invasion | 2024-10-09 | Satellite before/after [V] | https://www.nytimes.com/interactive/2024/10/09/world/middleeast/lebanon-destruction.html |
| WaPo | Gaza's uncounted dead | 2024-10-09 | Interactive [V] | https://www.washingtonpost.com/world/interactive/2024/israel-gaza-war-death-toll-uncounted-casualties/ |
| Bloomberg | Russia's War on Ukraine Is Straining Food and Fuel Supply | 2026-10-26 | Graphics [V] | https://www.bloomberg.com/graphics/2026-ukraine-russia-strikes-exports/ |
| ISW | Interactive Map: Ukraine's Incursion into Kursk Oblast | 2024 | StoryMap with "assessed advances" vs "claimed" layers [V via search] | https://storymaps.arcgis.com/stories/83a2f24901c941d581c0c523ecd2619b |

Gaza-territory example of why definitions matter: figures for "share of Gaza controlled" differ because outlets measure different things: WaPo (May 2025) reported about 70 percent declared red zone or evacuation; AFP computed over 185 sq km (about 50 percent) controlled; UN/OCHA reported 82 to 85 percent under evacuation orders or military zones. [V via search summaries] Your card must say which measure it uses.

**What makes them premium**
- Control-change, not total control: readers want "what moved". A map where only changes are coloured reads in 3 seconds.
- Dated: "as of" plus data cutoff.
- Each polygon change is sourced (geolocated footage, satellite). The sourcing is in a footnote or tap-through, not omitted.
- Claims and assessments are visibly different (ISW's layer names). Disputed zones hatched.
- Map is cropped to the story, not the whole country. Few labels.
- Side evidence: before/after satellite pairs with a slider (Guardian LA fires, NYT Lebanon), used only when imagery is verifiable. [V]

**Data and sources**: ISW/Critical Threats daily assessments, DeepState (Ukraine), Ukrainian General Staff, Russian MoD (as claims), commercial satellite (Maxar, Planet), geolocated footage. For Gaza/Lebanon: IDF maps, OCHA, UN. Monthly gains: DeepState reported about 4,336 sq km for 2025 and a monthly peak of 556 sq km in June 2025; ISW's estimate was higher, 4,831 sq km as of Dec 31 2025. Putin claimed nearly 5,000. [V via search summaries] Different totals from different methods: use one source and name it.

**Pitfalls**
- Do not draw a crisp line where control is contested. Use hatch and "claimed".
- Do not repeat a belligerent's claim in a headline without attribution.
- Casualty counts: ranges with the source; never a single confident number for contested tolls.
- Do not geolocate civilians or identify individuals; do not show graphic imagery.
- Maps are political. Name places with the exonym conventions the outlet uses (Kyiv, not Kiev), and avoid borders that imply a legal position unless sourced.
- ISW prints Eastern clock times; convert to "Monday evening" on air and screen.

---

### (d) Outbreaks and public health

**Best visual**: **epidemic curve (daily or weekly new cases as bars, 7-day average as a line), with confirmed and suspected separate, and the newest week in the accent colour**. Secondary: a small map of affected districts (health zones) as dots or choropleth by cases per capita, only if the geography is the news. Cumulative totals as a number, not a chart (cumulative lines hide the trend).

**Context facts (current)**: Congo's 17th Ebola outbreak (Bundibugyo strain) was declared 2026-05-15, concentrated in Ituri (more than 90 percent of cases), with cases also in North and South Kivu and across the border in Uganda. Confirmed case counts reported: 344 (May 17), 782 (June 14), 1,048 with 267 deaths (June 22), 3,200 with 1,405 deaths (July 26, Reuters via The Star). [V via search summaries; use WHO dashboard for current data] That series is exactly what a "cases per week" bar chart plus a "deaths" step line tells.

**Published examples**

| Outlet | Title | Date | Form (tag) | URL |
|---|---|---|---|---|
| NYT | Measles Cases Hit Highest Total Since U.S. Eliminated the Disease | 2025-07-09 | Charts [V] | https://www.nytimes.com/2025/07/09/well/us-measles-record-outbreaks.html |
| NYT | Why Measles Outbreaks May Be the New Normal | 2025-04-05 | Charts [V] | https://www.nytimes.com/2025/04/05/health/measles-outbreaks-texas-kennedy.html |
| NYT | How Measles Attacks an Unvaccinated Child | 2025-04-05 | Interactive explainer [V] | https://www.nytimes.com/interactive/2025/04/05/health/measles-children-symptoms.html |
| FT | Flu season 'one of the worst' on record as cases jump in England | 2025-01-03 | Chart [V] | https://www.ft.com/content/4afaebe3-298d-4023-b322-00163d6b0944 |
| NYT | I've Worked in Congo for Decades. I've Never Seen an Ebola Crisis Like This | 2026-10-14 | Opinion interactive [V] | https://www.nytimes.com/interactive/2026/10/14/opinion/ebola-spread-africa-outbreak.html |
| WSJ | U.S. Surgeon General Calls for Cancer Warnings on Alcoholic Beverages | 2025-01-03 | Chart [V] | https://www.wsj.com/health/alcohol-is-a-leading-preventable-cause-of-cancer-u-s-surgeon-general-warns-fa78b5c2 |
| NBC News | Where the wildfire smoke from Canada is blowing, and how dangerous it is | 2026-07-18 | Air-quality map [V] | https://www.nbcnews.com/data-graphics/canada-wildfire-smoke-map-2026-us-states-air-quality-health-risks-rcna588051 |
| JHU | Measles tracking tool (Lauren Gardner team) | 2025 | Dashboard [V] | https://engineering.jhu.edu/case/news/lauren-gardner-creator-of-the-covid-19-dashboard-launches-measles-tracking-tool-with-cross-institutional-team |

**What makes them premium**: reporting-date vs onset-date made explicit; weekly bars not noisy daily bars when reporting is irregular; a hatched most-recent bar for "incomplete" weeks (reporting lag); denominators (per 100,000); one accent colour, not a red alarm; OWID's tone (calm, source line, licence) is the model. [F]

**Data and sources**: WHO situation reports and dashboard, national health ministry, Africa CDC, CDC/UKHSA/ECDC, Johns Hopkins, OWID.

**Pitfalls**
- Confirmed vs suspected vs probable: never add them silently.
- Reporting lag and batch dumps produce spikes (72 new cases in a day was called "one of the largest daily jumps"). [V] Say "reported" not "occurred".
- CFR (deaths over cases) early in an outbreak is biased; label it or skip it.
- No red-everywhere palette; no skull icons; no crowd or patient photos.
- Health advice only from the health authority, with a link; never medical advice from the show.
- Geography: do not stigmatise a country or community in a headline.

---

### (e) Economy data releases (CPI, jobs, GDP, rates)

**Best visual**: **the number in context: a line of the series with the new print as an accent dot and the forecast/consensus as an open dot** (CPI, GDP, unemployment). **Jobs: bars of monthly change with the initial estimate vs the revised estimate** (and the benchmark revision as the headline when large). **Rates: a step line of the policy rate with the decision marked; the Fed's dot plot only for meetings with projections**. For "what drove it": one horizontal bar of contributions (shelter, gasoline, food), signed.

**Published examples**

| Outlet | Title | Date | Form (tag) | URL |
|---|---|---|---|---|
| WSJ | Muted May Inflation Defies Tariff Fears | 2025-06-11 | CPI chart [V] | https://www.wsj.com/economy/cpi-inflation-may-2025-interest-rate-9c75074f |
| Datawrapper embed | Revisions to nonfarm payroll estimates, Jan to Jul 2025 | 2025 | Bar chart, initial vs revised, May callout 139,000 to 19,000 [F] | https://datawrapper.dwcdn.net/BSo40/2/ |
| WaPo | Have food prices changed since Trump's inauguration? We are tracking it | 2025-04-03 | Tracker [V] | https://www.washingtonpost.com/opinions/interactive/2025/trump-food-prices-tracker/ |
| WaPo | Here's where prices could rise the most and least under Trump's tariffs | 2025-04-04 | Price impact chart [V] | https://www.washingtonpost.com/business/2025/04/04/tariff-prices-products-increases-trump/ |
| NYT | How Much Will Trump's Tariffs Cost U.S. Importers? | 2025-04-03 | Interactive [V] | https://www.nytimes.com/interactive/2025/04/03/business/economy/trump-tariffs-us-imports.html |
| FT | In charts: the summer storm rocking global financial markets | 2024-08-07 | Chart set [V] | https://www.ft.com/content/df66d889-5ac0-4b67-9d57-59967b5cee20 |
| WaPo | Stocks surged in 2024 even as Americans fretted over the economy | 2024-12-31 | Chart [V] | https://www.washingtonpost.com/business/2024/12/31/stocks-indexes-sp500/ |
| Zeit Online | Inflation: Wen die Inflation am stärksten trifft | 2025-02-03 | Chart by household type [V] | https://www.zeit.de/wirtschaft/2025-02/inflation-alltag-auswirkungen-geringverdiener-einkommen-familie |
| NYT | U.S. Manufacturing's Mixed Picture in 4 Charts | 2025-10-29 | Four charts [V] | https://www.nytimes.com/2025/10/29/business/mixed-picture-united-states-manufacturing-in-four-charts.html |
| Bloomberg Law | The Fed's dot plot, explained (March 2026), dot plot chart (March 2025) | 2025/2026 | Scatter/dot plot [V] | https://news.bloomberglaw.com/banking-law/the-dot-plot-explained-how-the-fed-forecasts-interest-rates |
| NYT | How Bad Is This Bill? The Answer in 10 Charts | 2025-07-03 | Ten charts [V] | https://www.nytimes.com/interactive/2025/07/03/opinion/domestic-policy-bill-in-charts.html |
| Economist | The world's richest countries in 2024 | 2024-07-04 | Chart [V] | https://www.economist.com/graphic-detail/2024/07/04/the-worlds-richest-countries-in-2024 |

**What makes them premium**: the headline names the direction and the surprise ("cooler than expected"), not the release name; consensus shown, so the "surprise" is visible; revisions drawn (the 2025 benchmark revision cut March 2025 employment by 898,000 per coverage, the largest in about a decade) [V via search summaries]; real (inflation-adjusted) vs nominal labelled; a source line "BLS, seasonally adjusted"; short, calm axes; a zero line.

**Data and sources**: BLS (CPI, Employment Situation), BEA (GDP), Fed (FOMC statement, SEP), ECB/BoE/BoJ equivalents, FRED for series. Consensus from a named poll (Reuters poll, Bloomberg survey) with attribution.

**Pitfalls**
- Not investment advice (project and agent rule). No "buy/sell". Market moves reported as facts.
- Seasonal adjustment, first print vs revised, headline vs core, month-over-month vs year-over-year: label which.
- Truncated y-axes on bars exaggerate; bars start at zero, lines may not.
- Release times are Eastern clock times: on air say "this morning".
- Missing data (shutdowns) must show as gaps, not interpolated lines.
- Do not smooth a two-point change into a "trend".

---

### (f) Court cases and rulings

**Best visual**: for appellate/Supreme rulings, **a vote-lineup strip**: nine justices as equal tiles in order of ideology or seniority, coloured by side (majority accent, dissent grey), author marked, with a one-sentence holding as the title. For trials/prosecutions, **a plain timeline of procedural steps (charge, motion, ruling, next date)** with the next court date as the accent. For counts of defendants and outcomes: **a stacked bar by status** (pardoned, convicted, awaiting).

**Published examples**

| Outlet | Title | Date | Form (tag) | URL |
|---|---|---|---|---|
| NYT | The Jan. 6 Riot Inquiry So Far: Three Years, Hundreds of Prison Sentences | 2024-01-04 | Interactive [V] | https://www.nytimes.com/interactive/2024/01/04/us/january-6-capitol-trump-investigation.html |
| WaPo | The fate of nearly 1,600 Jan. 6 defendants depends on Donald Trump | 2025-01-06 | Interactive [V] | https://www.washingtonpost.com/national-security/interactive/2025/jan-6-trump-pardons/ |
| CNN data (Alex Leeds Matthews) | Jan. 6 rioters offered clemency: charges and convictions | 2025-01-26 | Chart [V] | https://edition.cnn.com/2025/01/26/politics/january-6-rioters-charges-convictions-dg/index.html |
| NYT | Which Federal Programs Are Under Scrutiny? | 2025-01-28 | Upshot interactive [V] | https://www.nytimes.com/interactive/2025/01/28/upshot/federal-programs-funding-trump-omb.html |
| WeVis | The Constitutional Court Cases Unveiled | 2024-01-05 | Case explorer (Thai) [V] | https://wevis.info/con-court |
| Yahoo/Cincinnati Enquirer | Which justices voted against tariffs? Supreme Court strikes down Trump's tariffs | 2026-02-20 | Text listing of justices (not a chart) [V] | https://www.yahoo.com/news/articles/justices-voted-against-tariffs-supreme-202536213.html |

Fact base for the tariff example: Learning Resources v. Trump, decided 2026-02-20, 6-3 against the tariffs; Roberts wrote the opinion; Gorsuch and Barrett joined the three liberal justices; Kavanaugh, Thomas and Alito dissented. [V via search summaries] I did not find a newsroom lineup graphic for this ruling; it is a gap a card can fill.

**What makes the best versions premium**: a plain-English holding in the title; direct quote of one line from the opinion with page cite; the vote strip is tiny and immediate; a timeline shows "what happens next" and the next date; a link to the opinion PDF or docket.

**Data and sources**: opinion PDF (supremecourt.gov, state court sites), docket (PACER/CourtListener), DOJ/prosecutor press releases, court-ordered unsealed filings.

**Pitfalls**
- Presumption of innocence: "charged with", "alleged", never "the killer" before verdict. Name defendants only if the outlet standard and our policy allow.
- Distinguish ruling from final judgment; preliminary injunction is not a merits win.
- Do not predict outcomes from justices' ideology.
- Do not show crime-scene or victim imagery; courtroom sketches are acceptable.
- Sealed or juvenile cases: nothing identifying.
- A 6-3 can hide a split in reasoning (Reason noted the majority was split on reasoning for the tariff case). [V] Say "ruled", not "agreed that".

---

### (g) Weather and disasters

#### g1. Hurricanes and tropical storms
- **Best visual**: track map (observed past in solid, forecast in dashed) with the NHC cone, plus an **intensity-vs-time strip (max wind and pressure)** for rapid intensification. WaPo's Melissa piece "The dangerous combination that made Melissa a monster hurricane" is described as a wind speed/pressure chart. [V]
- Examples: Bloomberg "Tracking Milton's Latest Path" (2024-10-10) https://www.bloomberg.com/graphics/2024-atlantic-hurricane-season/milton/ [V]; WaPo "What is making Hurricane Milton so ferocious" (2024-10-09) https://www.washingtonpost.com/climate-environment/interactive/2024/hurricane-milton-helene-marine-heat-wave-storms/ [V]; WaPo "The damage caused by Hurricane Milton in maps, photos and videos" (2024-10-10) https://www.washingtonpost.com/weather/2024/10/10/hurricane-milton-damage-florida/ [V]; WaPo "The paths of Florida's three hurricanes this season" (2024-10-09) [V]; Bloomberg "Satellite Images Reveal Scale of Melissa Destruction in Jamaica" (2025-10-31) https://www.bloomberg.com/graphics/2025-jamaica-hurricane-melissa-damage/ [V]; Reuters "In the eye of the storm" (2025-10-31) https://www.reuters.com/graphics/STORM-MELISSA/HUNTERS/klvyjeaykpg/ [V]; Bloomberg "Federal Flood Maps Are No Match for Florida's Double Hurricane" (2024-10-09) [V]; FT / Steven Bernard animation of Milton developing (2024-10-09) [V].
- **NHC products and their own caveats** [F] https://www.nhc.noaa.gov/aboutnhcgraphics.shtml and https://www.nhc.noaa.gov/aboutcone.shtml :
  - Cone: circles at 12 to 120 h sized so about two thirds of past track errors fall inside. 120-hour radius for 2026 listed as 200 nautical miles Atlantic and 138 Eastern/Central Pacific. It does not mean a two-in-three chance of staying inside, and impacts reach far outside the cone.
  - Arrival time of tropical-storm-force winds: "Earliest Reasonable" (no more than a 10 percent chance winds have begun before) and "Most Likely".
  - Peak Storm Surge: colour reflects the highest value in each range, so 3 to 5 ft, 3 to 6 ft and 2 to 4 ft can look identical; Potential Storm Surge Flooding map uses a 10 percent exceedance level (reasonable worst case).
  - Key Messages graphic is shareable but must not be altered or presented as official if altered.
  - 7-day Tropical Weather Outlook colours: gray none, yellow under 40 percent, orange 40 to 60, red over 60.
- **Pitfalls**: never show the cone as the damage area; do not crop watches/warnings; pair every storm card with "follow local emergency officials"; do not run death tolls as a ranking; use NHC wording for intensity category.

#### g2. Wildfires
- **Best visual**: perimeter map with date-stamped perimeters (growth rings), containment %, wind arrow, evacuation zone outline, and structures count as a number. The Reuters "Mapping the Los Angeles wildfires" (3D maps) and LA Times wildfire map (evacuation zones, firebreaks) show the range. [V]
- Examples (Dispatch Jan 14, 2025 [F]): Reuters https://www.reuters.com/graphics/CALIFORNIA-WILDFIRES/klvyqorwnvg/ ; NYT "Maps: Tracking the Los Angeles Wildfires" https://www.nytimes.com/interactive/2025/01/08/weather/los-angeles-fire-maps-california.html ; WaPo "Mapping the L.A. wildfires from Palisades to Eaton and Hurst" https://www.washingtonpost.com/weather/2025/01/08/pacific-palisades-fire-map-california-los-angeles/ ; Guardian "Before and after satellite images" https://www.theguardian.com/us-news/2025/jan/09/la-fires-before-and-after-photos-california-wildfires-satellite-pictures-images ; NBC "Maps: See how large the California wildfires are" https://www.nbcnews.com/data-graphics/california-fire-map-track-wildfires-size-rcna187291 ; WRI "4 Graphics Explain Los Angeles' Rare and Devastating January Fires" https://www.wri.org/insights/los-angeles-fires-january-2025-explained ; n-tv area comparison map (fire footprint over German cities) [V]; WaPo "What caused the Palisades blaze? Visual evidence points to a recent fire nearby" [V]; NBC smoke map 2026 [V].
- Data: CAL FIRE/NIFC/InciWeb perimeters, NASA FIRMS/VIIRS hotspots, NWS red flag warnings, AirNow for smoke.
- **Pitfalls**: heat-detection dots are not the fire boundary; do not publish live addresses of threatened homes; do not show burned bodies or pets; cause stories ("who started it") need an official finding; area comparisons (n-tv style) are persuasive but must state they are area overlays.

#### g3. Earthquakes
- **Best visual**: epicentre, shaking-intensity contours (USGS ShakeMap), PAGER alert level, and aftershocks as dots sized by magnitude and shaded by time since main shock. NYT "Why the Twin Earthquakes in Venezuela Were So Deadly" (2026-07-03) https://www.nytimes.com/interactive/2026/07/03/world/americas/venezuela-earthquakes-epicenter-maps.html [V]; ABC.es "Los mapas de la destrucción del terremoto de Venezuela" (59,000 buildings damaged or destroyed in the headline URL) https://www.abc.es/internacional/mapas-destruccion-venezuela-59000-edificios-danados-destruidos-20260702191536-nt.html [V]; NYT "Map: Earthquake Strikes Japan" (2024-01-02) https://www.nytimes.com/interactive/2024/01/01/world/asia/japan-earthquake-map.html [V]; Guardian/NYT Tibet quake (2025-01-06/07) [V]; Reuters aftershock graphic on Japan [V].
- USGS PAGER page confirms it "provides fatality and economic loss impact estimates"; its alert-level explainers sit on linked pages that I did not fetch. [F] https://earthquake.usgs.gov/data/pager/ ; check "Understand PAGER" before quoting colour meanings.
- **Pitfalls**: magnitudes are revised in the first hours; say "preliminary magnitude"; depth matters; do not quote death tolls as final; no collapse imagery with bodies; do not imply prediction of aftershocks beyond USGS probabilities.

#### g4. Floods
- **Best visual**: **river-gauge hydrograph with flood-stage lines (action, minor, moderate, major) and forecast crest in the accent colour**, next to a simple inundation or rainfall-totals map. This is NWS convention for river forecasts. [K] Rainfall: the Weather Prediction Center's rainfall forecast (QPF) and Excessive Rainfall Outlook (probability that rainfall exceeds flash-flood guidance within 40 km (25 miles) of a point) are the official map layers. [F]
- Examples: Bloomberg flood-maps feature (2024-10-09) [V]; Le Monde Valencia floods and Diario Sur Malaga flood-risk (Nov 2024 Dispatch) [V]; Zeit heat map and two charts (2025-07-02) as the heat counterpart [V].
- **Pitfalls**: a gauge reading is a point, not the whole river; do not suggest safe routes; flash-flood timing is minutes, so "Updated" labels carry weight; rescue footage with victims excluded.

#### g-all. Weather and disaster ethics
- Official warnings are the authority, with link. No "death tolls ranked by country". No sensational "monster" language on air for children's ears; the data can say intensity without drama (WaPo used "monster" in a headline, which we should not copy). [V]
- Before/after satellite is powerful but verify date, sensor and resolution on the card.

---

### (h) Sports

**Best visual**: for one game: **score-progression or win-probability step line with the decisive moment annotated**; for a tournament story: **the one stat that explains the result** drawn simply (ranking gap, shots, added time, travel); for a season: **bump chart of standings**; for the Olympics: **medal table with the one metric that tells the story (per capita, host effect)**.

**Published examples**

| Outlet | Title | Date | Form (tag) | URL |
|---|---|---|---|---|
| Guardian | David beats Goliath: the biggest upsets of the World Cup so far | 2026-07-02 | Chart [V] | https://www.theguardian.com/news/ng-interactive/2026/jul/02/world-cup-2026-biggest-upsets-data |
| Reuters | Added time, added drama: Why more goals are coming later than ever | 2026-07-03 | Chart [V] | https://www.reuters.com/graphics/SOCCER-WORLDCUP/STOPPAGE/gkvlzdxjrvb/ |
| Reuters | Money does not guarantee World Cup success, but it gets you closer | 2026-07-17 | Chart [V] | https://www.reuters.com/graphics/SOCCER-WORLDCUP/zgvolqqoypd/ |
| Folha | 15 gráficos para explicar a Copa do Mundo de 2026 | 2026-07-19 | 15 charts [V] | https://www1.folha.uol.com.br/esporte/2026/07/15-graficos-para-explicar-a-copa-do-mundo-de-2026.shtml |
| Folha | Noruega é o time com pior posição no ranking FIFA a eliminar o Brasil em Copas | 2026-07 | Ranking gap chart [V] | https://www1.folha.uol.com.br/esporte/2026/07/noruega-e-o-time-com-pior-posicao-no-ranking-fifa-a-eliminar-o-brasil-em-copas-veja-estatisticas.shtml |
| El País | La jugada total de España que sintetiza todas sus virtudes, fotograma a fotograma | 2026-07-15 | Frame-by-frame annotated play [V] | https://elpais.com/deportes/mundial-futbol/2026-07-15/la-jugada-total-de-espana-que-sintetiza-todas-sus-virtudes-fotograma-a-fotograma.html |
| Nexo | Espanha vence a Copa de 2026 | 2026-07-19 | Final result graphic [V] | https://www.nexojornal.com.br/grafico/2026/07/19/jogo-argentina-espanha-campea-da-copa-do-mundo-2026 |
| NYT | Who Won the Olympics? All the Ways We Could Think Of to Track the Medal Count | 2024-08-10 | Multiple medal views [V] | https://www.nytimes.com/2024/08/10/upshot/olympics-medal-count.html |
| Economist | As usual, the medal tally at the Olympic games was lopsided | 2024-08-12 | Medal chart [V] | https://www.economist.com/graphic-detail/2024/08/12/as-usual-the-medal-tally-at-the-olympic-games-was-lopsided |
| FT | France uses Olympics home advantage to boost medals tally | 2024-08-11 | Chart [V] | https://www.ft.com/content/1f77330a-5f12-474a-8f30-d9c2eaa25fb2 |
| Le Monde | JO 2024: l'évolution du classement des pays en temps réel | 2024-08-07 | Rank evolution [V] | https://www.lemonde.fr/les-decodeurs/article/2024/08/07/jo-2024-l-evolution-du-classement-des-pays-en-temps-reel_6268576_4355771.html |
| Pudding | Ethical champions (NBA titles and playoff injuries) | 2026-06 | Data story [V] | https://pudding.cool/2026/06/ethical-champions/ |

Facts reported in the 2026 pieces (headlines): Spain won its second men's title in a final against Argentina; Argentina became the first finalist not to take a shot in regular time of a final (Folha headline). [V via Dispatch captions; verify before air]

**What makes them premium**: the question behind the box score, not the box score; one decisive moment annotated (El País frame sequence; Reuters added-time trend); consistent team colours; ties to a comparator ("lowest-ranked team to eliminate Brazil").

**Data and sources**: league or federation official stats, FIFA/UEFA, Olympic official results, Opta/StatsBomb with attribution, ESPN/Sofascore only as secondary.

**Pitfalls**: scores change in extra time/penalty shoot-outs, label "after penalties"; betting odds only in neutral informational form and and omit them when the audience or editorial policy requires it; do not show injuries graphically; athlete health claims need a source; time zones: "that evening" not a clock time.

---

### (i) Culture (box office, charts, awards)

**Best visual**: **horizontal bars of opening weekends with a benchmark line** (this film vs genre or franchise comps), domestic vs worldwide separated; **music charts**: bump chart of rank over weeks with the new #1 accent; **awards**: nominee list with winners marked and a studio/platform count; **streaming**: viewing-hours bar.

**Published examples**

| Outlet | Title | Date | Form (tag) | URL |
|---|---|---|---|---|
| Reuters | Inside Hollywood's Fear Factory | 2026-10-23 | Graphics [V] | https://www.reuters.com/graphics/USA-HALLOWEEN/HORROR/klpyrljrlvg/ |
| Pudding | The Real Kevin Bacon | 2026-10-23 | Interactive [V] | https://pudding.cool/2026/10/kevin-bacon/ |
| The Hindu | Nobel Prize 2026 Winners, Full List | 2026-10-06 | Infographic list [V] | https://www.thehindu.com/infographics/2026-10-06/nobel-prize-2026-winners-full-list/index.html |
| EL PAÍS | Quién ganará el Nobel de Literatura? Cómo han cambiado los premiados | 2026-10-08 | Chart by gender over time [V] | https://elpais.com/cultura/2026-10-08/quien-ganara-el-nobel-de-literatura-como-han-cambiado-los-premiados-y-quien-es-favorito-en-2026.html |
| Julian Rosswag (X) | Squid Game viewership thread | 2025-01-11 | Chart image [V] | https://x.com/Julian_Rosswag_/status/1878079458307178709 |
| Nadieh Bremer | Movie profitability project (Top 39) | 2026-10 | Data art [V] | https://graffu.com/top-39/ |
| The Numbers | Weekend Domestic Box Office tables | weekly | Table [F via search] | https://www.the-numbers.com/box-office-chart/weekend/2026/10/23 |
| Box Office Mojo | Weekend box office | weekly | Table [F via search] | https://www.boxofficemojo.com/weekend/2026W02/estimates/ |

For box-office charts, retrieve current source tables for the story and verify each figure before use.

**What makes them premium**: comparator line (opening vs franchise average), "domestic estimate" tag, a single accent for the new entry, per-theatre average only if it clarifies. Nobel-style stories use a long-run chart with the new year highlighted (El País).

**Data and sources**: Box Office Mojo, The Numbers, Comscore (studio reports), Billboard/Luminate, Spotify/Apple charts, Nielsen/streamer self-reports, Academy/BAFTA/Recording Academy official lists.

**Pitfalls**: Sunday estimates change Monday; worldwide includes China; streamers self-report hours; do not use stills of real people in a way that implies endorsement; spoilers on air; copyrighted posters/stills: only licensed press images with credit.

---

### (j) Company news (earnings, IPOs, layoffs, deals)

**Best visual**
- **Earnings**: a pair of dots (reported vs consensus) for revenue and EPS, then the segment that moved as a bar with change vs last year. Guidance as a range bar.
- **IPO**: the "ladder": range, offer price, opening trade, first close, as dots on one price axis.
- **Layoffs**: bar of announced cuts as a share of the workforce (percent, not just headcount), with the timeline of rounds; label "reported" if unconfirmed.
- **Deals/M&A**: side-by-side comparison bars (size, revenue), e.g. Reuters "Tesla vs SpaceX: how the two Musk companies compare as they weigh merger" (2026-10-26) https://www.reuters.com/graphics/SPACEX-TESLA/FINANCES/bypradqllve/ [V].

**Published examples**

| Outlet | Title | Date | Form (tag) | URL |
|---|---|---|---|---|
| Reuters | Tesla vs SpaceX: how the two Musk companies compare as they weigh merger | 2026-10-26 | Company comparison [V] | https://www.reuters.com/graphics/SPACEX-TESLA/FINANCES/bypradqllve/ |
| WSJ | Apple's iPhone Duo Is on Sale. Good Luck Buying One | 2026-10-23 | Product/supply graphics [V] | https://www.wsj.com/tech/personal-tech/apple-new-iphone-duo-552e425f |
| Bloomberg | LA Wildfires Push California Insurance Market to Its Limit | 2025-01-10 | Insurance graphic [V] | https://www.bloomberg.com/graphics/2025-los-angeles-wildfires-insurance/ |
| WSJ | The Fight Over Humanoid Robots Has Shut Down a Car Factory for the First Time | 2026-07-15 | Industry story [V] | https://www.wsj.com/business/autos/the-fight-over-humanoid-robots-has-shut-down-a-car-factory-for-the-first-time-d45ac3e1 |
| WSJ | Harvard Is Staring at a Billion-Dollar Budget Shortfall From Clash With Trump | 2025-07-02 | Budget chart [V] | https://www.wsj.com/us-news/education/harvard-trump-funding-budget-cuts-1dc5bf2f |
| Bloomberg | Trump Memecoin Shows Limits of Crypto's Democratization Pitch | 2025-02-02 | Chart [V] | https://www.bloomberg.com/graphics/2025-trump-token-memecoin-crypto-finance/ |
| Layoffs trackers | TrueUp counted 196,349 tech layoffs in 2026 as of Oct 23 | 2026 | Tracker numbers [V via search summary] | https://www.techrepublic.com/article/news-tech-layoffs-2026-companies-cutting-jobs/ |

Layoff numbers vary by tracker (153,000 to 174,000 in an Aug 5 update; Oracle's 20,000 to 30,000 March cuts "unconfirmed by the company"; Amazon about 16,000 in January was the largest company-confirmed single announcement). [V via search summary]

**What makes them premium**: surprise vs consensus visible; one segment annotated; real units (percent of workforce); date of the filing; source as "SEC Form 8-K" not "company said".

**Data and sources**: SEC EDGAR (10-Q, 8-K, S-1), company investor relations, consensus (named provider), exchanges, WARN Act notices (state labor departments), Layoffs.fyi / TrueUp / Challenger as secondary.

**Pitfalls**: not investment advice, ever (rule); no price targets; "stock fell X percent" is a fact, "because of Y" needs attribution; pre-market vs close; GAAP vs adjusted; do not name individual laid-off employees; unconfirmed counts are "reported by"; do not use leaked docs without verification.

---

### (k) Policy, legislation, and votes

**Best visual**: **chamber tally**: a bar or 100-dot grid showing yes/no with the margin and the tie-break, **defectors named below in the accent colour**; plus a **single "what changes" bar** (distribution by income, cost, coverage) from the CBO. If the vote hasn't happened: a **whip-count strip** (yes, leaning yes, undecided, no).

**Published examples**

| Outlet | Title | Date | Form (tag) | URL |
|---|---|---|---|---|
| NYT | How Every Senator Voted on the G.O.P. Megabill | 2025-07-01 | Per-senator roll call (mirrored text only) [V] | mirror: https://gopherproxy.meulie.net/magical.fish/0/feeds/news/commondreams/2025/07/2025-07-01%2520How%2520Every%2520Senator%2520Voted%2520on%2520the%2520G.O.P.%2520Megabill |
| Economist | Ten charts to explain Trump's big, beautiful bill | 2025-07-01 | Ten charts [V] | https://www.economist.com/graphic-detail/2025/07/01/ten-charts-to-explain-trumps-big-beautiful-bill |
| NYT | How Bad Is This Bill? The Answer in 10 Charts | 2025-07-03 | Ten charts [V] | https://www.nytimes.com/interactive/2025/07/03/opinion/domestic-policy-bill-in-charts.html |
| NYT | Trump's Big Bill Would Be More Regressive Than Any Major Law in Decades | 2025-06-12 | Distribution chart [V] | https://www.nytimes.com/interactive/2025/06/12/upshot/gop-megabill-distribution-poor-rich.html |
| Reuters | Taxes, Brackets and Budgets | 2025-06-11 | Multiple charts [V] | https://www.reuters.com/graphics/USA-TRUMP/TAX-GRAPHIC/dwvkjozjnpm/ |
| NBC News | Trump's new deal (one year of the act) | 2026-07-01 | Chart [V] | https://www.nbcnews.com/specials/trump-big-beautiful-bill-act-tax-medicaid-snap-one-year/ |
| Reuters | What redistricting means for Tennessee voters | 2026-10-17 | Map [V] | https://www.reuters.com/graphics/USA-ELECTION/TENNESSEE/movardrybpa/ |
| SRF | Kampf um die Karte (redistricting game, California) | 2026-10-30 | Interactive game [V] | https://www.srf.ch/news/international/usa/abstimmung-in-kalifornien-kampf-um-die-karte-zeichnen-sie-wie-ein-gerrymandering-profi |
| Guardian | Labour's path to a majority: the seats Starmer needs to win, mapped | 2024-06-11 | Seat-math map [V] | https://www.theguardian.com/politics/ng-interactive/2024/jun/11/labours-path-to-a-majority-the-seats-starmer-needs-to-win-mapped |

Fact base: the Senate passed the 2025 budget reconciliation bill on 2025-07-01 by 51 to 50, with Vice President Vance casting the tie-break; Rand Paul, Susan Collins and Thom Tillis joined all Democrats against it. [V via search summaries; check Senate.gov roll call] Some syndicated copies printed "50-50", a reminder to check the clerk's roll call.

**What makes them premium**: the title states the count and the surprise (defectors); party-coloured tiles with names on tap; "what changes for whom" shown once, with the CBO or JCT attribution; the next step stated (House vote, signature).

**Data and sources**: Senate.gov and Clerk of the House roll-call XML, congress.gov bill text, CBO/JCT scores, UK Parliament divisions, EU Parliament votes. State legislatures via official sites.

**Pitfalls**: "passes" vs "signed into law"; procedural vs final votes; do not collapse an amendment vote into the bill; partisan colouring only where parties are the story; do not estimate impacts the CBO has not scored; quote the bill text for any "includes X" claim.

---

## 4. Specialty source notes (what to imitate)

- **Flightradar24 and FlightAware blog posts on crashes**: charts of altitude and vertical speed with specific timestamps and a short list of "highest vertical rate" and "last received" values. FR24 states the data limits plainly and offers raw frames. [V via search summaries; FR24 pages blocked to me] I did not find a FlightAware blog crash post (search turned up forums and news using FlightAware data); treat FlightAware as a data source, FR24 as the clearest template.
- **The Aviation Herald**: formulaic neutral headline; no graphics on index; the discipline is in the wording. [F]
- **NWS/NHC graphics**: official products with limitation text attached to each product; shareable but not alterable as "official". [F]
- **ISW/Critical Threats**: assessed vs claimed, geolocation-based, dated, with methodology statement. [F]
- **Our World in Data**: finding-first titles, source in alt text, open license, short companion text, one chart. [F]
- **Datawrapper Data Vis Dispatch**: the best weekly index of who published what; 2024 had 1,570 visualisations across 48 regular Dispatches, 398 about elections. [F]

---

## 5. Card template that follows from this research

Order top to bottom on a phone card (visual block about 16:10):
1. Title: the finding, 8 to 12 words, hedged if the source is not official.
2. Visual: one form from the decision table, one accent colour, 3 to 5 direct labels.
3. Footer line 1: "Source: X (primary), Y (data)". Footer line 2: "As of Monday evening" or "Updated" (no clock times).
4. Optional: "What we do not know yet" line for breaking events.
5. Alt text: written with the key numbers so it is readable in the podcast transcript and by screen readers (OWID practice). [F]

Extra rules for the data block: store the primary value, the source name, the as-of, and the "tier" (official, aggregator, reported). The title generator may only use causal words when tier is "official".

---

## 6. Critique rubric (score 0 to 2 each; ship at 13 of 16 or higher, and no zero on items 1, 5, 6)

| # | Criterion | 2 points | 1 point | 0 points | Evidence in the wild |
|---|---|---|---|---|---|
| 1 | **The finding is the title** | A claim with a number and direction, hedged to the source's authority | A topic with a number | A topic label ("Election results") | OWID Data Insights; Le Monde "155 circonscriptions changent de couleur politique" |
| 2 | **One accent mark on the moment that matters** | One colour on one element, rest grey | Accent plus a second highlight | Rainbow or default palette | NHC colour discipline (cone vs wind); payroll chart's single May callout |
| 3 | **Annotate on the data** | Direct labels and callouts, no legend lookup | Legend plus a few labels | Legend only | Datawrapper payroll chart; El País frame-by-frame |
| 4 | **Reads in 3 seconds on a phone** | Title plus one shape tells the story at 375 px width; text 11 px or larger; no hover | Needs a tap to understand | Needs zoom/hover; tiny labels | Folha "15 charts" would fail as one card: one chart per card |
| 5 | **Every number traceable to a named source on the chart** | Source, data provider and as-of printed on the card | Source named, no date | No source | Al Jazeera "Source: Flightradar24 | June 12, 2025"; OWID alt text |
| 6 | **Honest uncertainty and no implied cause** | Limits drawn (uncertainty band, "last received", "claimed", "preliminary"), causal words only from an official finding | Limits in a footnote | Causal language from tracking or unnamed sources | NHC cone page; ISW assessed vs claimed; FR24 "last received" |
| 7 | **Context comparator** | One comparator (last year, consensus, normal range, majority line) | Comparator present but unlabelled | Number floats alone | La Nación 2022 vs 2026; Air Current dive context |
| 8 | **Restraint and taste** | Quiet basemap, tabular figures, no 3D/gore/stock art; kind to affected people | Minor decoration | Chart junk, dramatic imagery, victims, fireballs | Reuters/NYT crash maps use plain maps; our "no gore" rule |

Fail conditions (auto reject): clock time shown; cause stated for a crash without an investigator; casualty number without a source; prediction presented as fact; misleading axis (bars not at zero); image of identifiable victims; stale "as of".

Reviewer script: (1) cover the chart, read only the title: is the story clear? (2) cover the title, look at the chart: does the eye land on the accent? (3) check the footer: can I find the source in the repo's data file? (4) read the alt text aloud: does it work as radio copy? (5) ask "what would the investigator/election authority/court say is wrong with this?"

---

## 7. Open gaps (what I could not verify)

- Image content of the NYT, Reuters, WSJ, Bloomberg, Guardian, FT graphics, FR24 posts and the Air Current comparison charts: pages blocked or images not readable. Forms marked [V] are from index captions or inference.
- No FlightAware-authored crash blog post found.
- No published newsroom graphic found yet for the Feb 20 2026 tariff ruling's vote lineup, or for current Ebola cases from a named newsroom (only wire text). These are good opportunities.
- AAIB final report on Air India 171: not found as of this date; CENIPA final report on Voepass: found via news only; check the document before using numbers like the 68-second spin.
- NWS river-hydrograph conventions and OWID/NYT shift-map conventions are [K].
- Auto-mode refused one attempt to read FR24 through a third-party reader; I did not attempt other workarounds. If FR24 chart detail is essential, follow the source's allowed access path and your product policy.
