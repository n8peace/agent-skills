# Inspora reference board

Public inspiration from inspora.design/websites and inspora.design. Recheck sites before using a current claim.

**Inspiration only. Never copy an asset, a layout or a brand from this board.** Borrow the kind of move and the level of commitment.

Reference screenshots and measurements are not included. Add your own reference screenshots here and capture them at the same viewport with `scripts/capture.py`.

## What the board shows

Most of the reviewed sites own one signature asset made for that brand. One exception (Unkey) leans on a texture instead. Four sharper findings:

1. **The asset is the product's idea turned into an object.** Not decoration. Spade sells transaction data and shows an engraved stack of coins being read. Heron checks building codes and shows an architect's drawing. Wastetide audits trash bills and cuts trash photos into bars. If you can move the asset to another brand and it still fits, it is decoration.
2. **Type is the asset more often than we assumed.** 12 of 34 lead with giant display type or a full-width wordmark, in a face you do not see every day; 7 measured at 120 px or more. Largest measured: Huge 285 px, Money in Check 283 px, Design Canada 160 px, TypeSafe 150 px, Ploy 144 px, MindMarket 140 px. Almost none use Inter or Geist for display.
3. **The asset is big.** It fills 35% to 100% of the first screen. Ours filled 0%.
4. **One world, held hard.** A full-bleed color or material that nobody else has: Superlist's red, MindMarket's green, Caractere Bois's blue with oxblood, Cassette's black and yellow. Color counts stay low (median 7 computed colors in the first screen).

What did not matter: word count. The median page is 581 words and several run over 1,000. Spacing and word count are the floor (taste covers that), not the ceiling.

How they were made: a live canvas (WebGL or 2D) on 21 of 34, video on 20, Rive or Lottie on 5 (all measured). By eye: custom illustration on about 14, 3D on about 13, photography on about 9.

## Websites

| # | Site | Signature move | Likely made with | Measured |
|---|---|---|---|---|
| 1 | Greptile | A lizard in engraving-style halftone, breaking the hero grid | Stippled illustration (a photo run through a dither or halftone), mono labels | h1 96 px Anybody 700, tracking -2.4 px; 3 families; 9 colors; one mint accent |
| 2 | Cassette | The wordmark runs the full width; equaliser bars made of yellow blocks | Custom wide type, grain texture, Lottie | Black and yellow only; 5 colors; 2 families (Apercu, Apercu Mono) |
| 3 | Phantom Studios | Portraits and work built from white particles on black | Three.js points, React Three Fiber, GSAP | Black, white, gray; h1 32 px; the canvas is the page |
| 4 | Wispr Flow | A hand-drawn line of words flows across the page into a voice pill | SVG path with text on a path, scroll-drawn | h1 96 px EB Garamond 400 with an italic second line, tracking -2.9 px; cream paper; 11 large SVGs |
| 5 | Spade | An engraved stack of coins, annotated with live transaction labels | Line engraving as SVG or image, canvas data overlay | h1 84 px, tracking -0.84 px; mono labels; one green; ruler ticks down both edges |
| 6 | Oryzo AI | A cork coaster shot like a flagship phone, on a cutting mat | Photoreal 3D render, Three.js, GSAP, Rive | h1 123 px; 358 words; 6 canvases; 6 colors |
| 7 | Anime.js | A live ring and wave figure that the library itself animates | The product's own engine, canvas and SVG | Dark; DIN and mono; 6 canvases; rainbow only on the ring |
| 8 | Unseen Studio | A pastel 3D world you enter; two cartoon eyes as the mark | Three.js scene, GSAP, sound | 103 words; one soft pink; the hero is almost empty on purpose |
| 9 | Superlist | Black 3D desk objects tumbling on solid red | Three.js, GSAP | h1 105 px Aeonik 500; 94 words; red, black, white |
| 10 | Huge | A quilted magenta letter H as a 3D object beside "Hello." | 3D render or video, GSAP | h1 285 px, tracking -20 px; 1 family; 4 colors; 209 words |
| 11 | Wastetide | Trash photography cut into slanted bars under "TRASH IS CASH" | Black and white photos with CSS clip paths, mono type | h1 68 px IBM Plex Mono caps; 3 colors; one red |
| 12 | Eclipse Space | A wireframe satellite unfolding on a navy grid | Three.js line model, video | Custom display face; 265 words; 7 colors |
| 13 | WeekSync | A dashed, hand-cut coupon border and scissors around the whole page | Hand-drawn SVG | One sentence as the hero at 43 px; 3 colors; mono labels |
| 14 | Hyperiux Vault | Live previews of the effects it sells | WebGL shaders (11 canvases), video | h1 92 px Aeonik 400, tracking -3.2 px; black with one orange |
| 15 | Money in Check | A chess knight wrapped in a banknote, set inside 283 px serif type | 3D render in Three.js, hand notes as scribbles | h1 283 px PP Editorial Old; green on gray; graph-paper grid |
| 16 | Caractere Bois | Workshop film inside a blue frame, oxblood wordmark across the top | Video and photography, Lottie mark | Display 100 px PP Migra; blue, oxblood, white, wood |
| 17 | Good Secrets | Poster type knocked out over a moving showreel | Video with blend modes, hand-lettered face | 50 words; 4 colors; type fills the frame |
| 18 | Ploy | Inflatable 3D shapes behind condensed poster type | 3D render and video | h1 144 px FK Screamer 700; section padding 96 px |
| 19 | Heron AI | A concrete house drawn as an architect's elevation, with red measure points | Technical illustration in SVG, GSAP | h1 47 px; labels 12 px mono; black, white, one red |
| 20 | TypeSafe AI | An old desktop: system windows over a pink cloud sky | Bitmap face, video sky, draggable windows | h1 150 px Die Grotesk; pink, white, black |
| 21 | Pacer Intelligence | Everything through one green filter, a runner in film grain | Graded video, duotone | h1 38 px light weight; 2 colors |
| 22 | Couro Azul | Leather filmed so close it becomes a landscape | Macro photography and video, PixiJS ripple | Display 40 px Miller Light; section padding 120 to 235 px |
| 23 | Design Canada | Canadian logos as the heroes, hard red and white panels | Archive graphics, WebGL transitions | h1 160 px Neue Haas Grotesk 500; 3 colors |
| 24 | David Whyte Experience | A watercolor landscape that paints itself as you move | Three.js with a paint shader | Hero text 14 to 20 px; almost no chrome |
| 25 | Floema | Product cut-outs floating in space around the wordmark | Photography cut-outs, WebGL parallax | h1 57 px Zimula, tracking -2.3 px; yellow and black |
| 26 | Son Daven | The hotel as a cinematic render, wordmark in a striped display face | 3D architectural render, pixel-art spot art, WebGL | 2 families (KTF Metro); 6 colors; 16 canvases |
| 27 | Lando Norris | A cut-out portrait with a helmet drawn over it in line | Photography, Rive line overlay, WebGL | Neon lime on white; 21 canvases |
| 28 | Unkey | Film grain and ASCII noise over a mountain photo | Grain shader or video, mono type | h1 64 px 400; 5 colors; section padding 180 to 229 px |
| 29 | Relace | Code windows set over landscape paintings | Photography with a framed UI on top | h1 64 px, tracking -3.2 px; cream with orange; section padding 200 px |
| 30 | Supaste | One blue sky gradient, serif italic against sans | CSS gradient, product video | Two-voice headline (sans bold, serif italic); 3 colors |
| 31 | The General Intelligence Company | A painted pixel-art New York night, lit windows | Pixel illustration, animated | h1 27 px pixel serif; the picture carries the page |
| 32 | Clay | A clay-model playground of the product's parts | 3D illustration (clay render), video | h1 88 px Roobert 575, tracking -3.5 px; 1 family |
| 33 | Overmind | A pixel serif headline and a chrome bitmap frame | Bitmap fonts (Mondwest, NeueBit), video | h1 96 px Mondwest; black with orange |
| 34 | MindMarket | Hand-drawn characters climbing out of solid green | Rive character animation, 14 canvases | h1 140 px, tracking -8.4 px; 6 colors |

Not captured: Igloo Inc. (stays on its WebGL loader in a headless browser) and RSquad (connection error).

## Design posts (inspora.design)

| # | Post | Signature move | Likely made with |
|---|---|---|---|
| 35 | Canal street line drawing | One continuous ink street scene with a single red accent | Hand-drawn SVG, drawn in on load |
| 36 | "Notifications on a timetable" | A painted sky and a train carry a plain product sentence | Illustration (anime-background style) under simple type |
| 37 | Capsule filter dropdown | Filter chips rendered as glossy medicine capsules | 3D material render used as UI |
| 38 | Moon toggle | A dark switch with a lit rim that glows when on | CSS layers of shadow and gradient, or a small shader |
| 39 | Pixel night in a pill | A tiny pixel-art cottage scene inside a control shape | Pixel art, animated |
| 40 | Onboarding for Anything | A cloud photo behind frosted cards, one serif italic word in the name | Photography, backdrop blur, two-voice type |

## Ten things to take from the board

1. Name the object before you design the page. One noun: lizard, coaster, knight, satellite, elevation.
2. Make it large: at least a third of the first screen.
3. Give it one technique and hold it: engraving, clay, pixel, wireframe, macro photo. Never two.
4. Let it break the grid once (Greptile's lizard crosses the border; Money in Check's knight sits inside the letters).
5. Keep the palette to the brand's two or three colors and let the asset carry them.
6. Pair it with small mono or caps labels at 11 to 13 px. Fine labels next to a big object read as craft.
7. Use one unusual display face, or one two-voice headline (upright against italic).
8. Motion belongs to the asset, not to the layout. The page stays still; the object lives.
9. Carry the technique through the page in two or three small echoes (a divider, a seal, the share image).
10. The first screen needs few words. Most heroes here hold under 40.
