# agent-skills

Skills for Claude Code and other agents that load `SKILL.md` folders. They cover product work end to end: scoping, design, app store work, launches, video, search, and the routines that keep a small studio of apps moving.

Each folder in `skills/` stands on its own. Copy the ones you want into `~/.claude/skills/` (all projects) or `.claude/skills/` (one project).

```sh
git clone https://github.com/n8peace/agent-skills
cp -R agent-skills/skills/scope ~/.claude/skills/
```

Where a skill needs your own facts (a facts file, a state file, a decisions log), it says "your file here". Fill those in first.

## Skills

| Skill | What it does |
|---|---|
| `aeo` | Measure whether AI assistants name and describe your product correctly, then improve the pages and listings they use. |
| `app-review-preflight` | Read-only pre-submit check that reads an iOS app's code and store text the way an Apple App Review reviewer would and returns a ranked list of likely rejection reasons. |
| `app-social` | Operate a product's own social accounts with a posting plan, source checks, approved formats, tagged links, confirmation, weekly reads, and stop rules. |
| `app-store-nomination` | Draft an Apple App Store featuring nomination for an iOS app or major update. |
| `artifact-engine` | Build a daily interactive news piece or a single story chart with consistent design, source checks, screenshots, critic review, and a fixed budget. |
| `aso` | Improve an iOS App Store listing through one change at a time. |
| `cards` | Make a flip-through card deck that argues one idea with a useful diagram on every card, a consistent style, rendered checks, and a handoff. |
| `competitors` | Research competitors and whitespace for a product using dated evidence, a repeatable scorecard, and a public App Store snapshot. |
| `counterpoint` | Steelman the opposite side of whatever the user is reading or deciding. |
| `daily-video` | Choose and build one useful marketing video per day for the product with the greatest video need. |
| `factory` | Run repeatable product jobs as small stations with a named worker, check, log and success metric. |
| `growth-tests` | Run a small seven-day growth test with one question, one deciding number, a dated test card, three creative variants, and a keep or drop decision. |
| `headless` | Make a product usable by agents through discovery pages, a feed, an API and MCP tools. |
| `ios-simulator` | Coordinate iOS Simulator jobs with one device, a shared lock and one derived data folder per project. |
| `launch-kit` | Plan an ethical product launch with a proof film, channel-specific posts, follow-up beats, sharing built into the product, and tagged measurement. |
| `launch-video` | Make a founder-led X launch film with a checkable hook, a real product demonstration, a beat sheet, shoot plan, edit, review gate, post plan, and results read. |
| `liquid-glass` | Use translucent materials legibly in SwiftUI and on the web, and write concise data cards in standard notation. |
| `listings` | Submit a product to suitable directories once, using approved copy, a terms check, a queue, and a submission ledger. |
| `marketing` | Route a product marketing job to the right skill and apply shared rules for truth, consent, spend, account access, visual quality, and learning from results. |
| `new-project` | Start or audit a project from concept through repo, domain, email, hosting, secrets, measurement, discovery, recurring jobs, launch, and portfolio handoff. |
| `pmf` | Score product-market fit on a 0 to 100 scale from counted behavior and choose one small test for the weakest signal. |
| `roadmap` | Show, add, update, or bootstrap a project's ROADMAP. |
| `scope` | Scope work in tokens, choose a suitable model for each lane, and identify the critical path. |
| `seo-pages` | Pick, write, verify, publish, and measure one search page that answers a real question and is linked from the product's own site. |
| `signature` | Create one distinctive visual asset for a product and test it blind against strong design references. |
| `social-clips` | Turn a product's audio or output into a checked vertical short with synced visuals, verified numbers, licensed music, captions, and a clear end card. |
| `story-visuals` | Choose and build one useful visual for a news story from legally usable data. |
| `taste` | Apply a clear design standard to a product UI, page or visual. |
| `unslop` | Give an app or site a distinctive visual concept, explore three directions, render at real device size and critique generic design tells. |
| `work-block` | Run a scheduled work block that selects one roadmap item, builds it, verifies it, and improves the next run. |

## Credits

These skills were used alongside others that are not ours and are not included here. Thanks to their authors: impeccable, hyperframes, media-use, general-video, emil-design-eng, apple-design, animate, choreograph, gestures, improve-animations, review-animations, mobile-native, write-swift, web-design-guidelines, karpathy-guidelines and i-have-adhd. Several skills here mention them by name. Install them from their own sources if you want the full set.

## License

MIT. See [LICENSE](LICENSE).
