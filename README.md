# agent-skills

**30 ready-made skills for Claude Code, Codex, and other AI coding agents.** Each one gives your agent written steps for one kind of work: size a project, design a page, get an iOS app through review, plan a launch, or argue the other side of a decision.

For people who build and ship products with an AI agent. A skill is a folder with a `SKILL.md` file of plain instructions, so you can read every one before you use it.

## Try one in a minute

You need [Node.js](https://nodejs.org) and an agent that reads skills. From your project folder:

```sh
npx skills add n8peace/agent-skills --skill counterpoint
```

Pick your agent when it asks. Then open the agent in that folder and type this as a normal message:

```text
counterpoint: We should rewrite our working Python web app in Rust because it will be faster.
```

Part of a real answer (Claude Code, December 2026):

> **The counterpoint:** Keep the Python app and fix what's measurably slow, because a full rewrite is likely to cost far more than the speed your users would notice.
>
> - Many web apps spend most of each request waiting on the database, network or other services. Rust doesn't make a slow query or a remote API call return sooner.
> - Your working code holds bug fixes and edge-case behavior that may be written down nowhere else. A rewrite has to rediscover them, often in production.
>
> **What would settle it:** Profile the slowest requests. If most of the time is your own Python using CPU, and caching or a hotspot port can't meet a stated latency or cost target, the rewrite case gets much stronger.

## Good ones to start with

| If you want to | Use | Then say |
|---|---|---|
| Pressure-test a decision | [`counterpoint`](skills/counterpoint/SKILL.md) | "counterpoint: we should ..." |
| Know how big a job is before you start | [`scope`](skills/scope/SKILL.md) | "scope this: ..." |
| Make a page stop looking AI-generated | [`unslop`](skills/unslop/SKILL.md) | "unslop this page" |
| Find likely App Store rejections before you submit | [`app-review-preflight`](skills/app-review-preflight/SKILL.md) | "run the app review preflight" |
| Decide what to build next | [`roadmap`](skills/roadmap/SKILL.md) | "what's next on the roadmap?" |

## All 30 skills

**Plan and decide**

| Skill | What it does |
|---|---|
| [`competitors`](skills/competitors/SKILL.md) | Researches competitors with dated evidence and a scorecard you can repeat. |
| [`counterpoint`](skills/counterpoint/SKILL.md) | Makes the strongest honest case for the other side. |
| [`growth-tests`](skills/growth-tests/SKILL.md) | Runs a seven-day growth test with one question and one deciding number. |
| [`new-project`](skills/new-project/SKILL.md) | Takes a new project from idea through repo, domain, hosting, and launch. |
| [`pmf`](skills/pmf/SKILL.md) | Scores product-market fit from what people do, then picks one small test. |
| [`roadmap`](skills/roadmap/SKILL.md) | Shows, adds to, updates, or starts a `ROADMAP.md`. |
| [`scope`](skills/scope/SKILL.md) | Sizes work in tokens, picks a model for each part, and names the real bottleneck. |

**Design**

| Skill | What it does |
|---|---|
| [`liquid-glass`](skills/liquid-glass/SKILL.md) | Uses translucent materials legibly in SwiftUI and on the web. |
| [`signature`](skills/signature/SKILL.md) | Makes one distinctive visual for a product and tests it blind. |
| [`taste`](skills/taste/SKILL.md) | Applies a clear design standard to a UI, page, or visual. |
| [`unslop`](skills/unslop/SKILL.md) | Gives an app or site its own visual idea and removes generic design tells. |

**Ship iOS apps**

| Skill | What it does |
|---|---|
| [`app-review-preflight`](skills/app-review-preflight/SKILL.md) | Reads your code and store text like a reviewer and ranks likely rejection reasons. |
| [`app-store-nomination`](skills/app-store-nomination/SKILL.md) | Drafts an App Store featuring nomination. |
| [`aso`](skills/aso/SKILL.md) | Improves an App Store listing, one change at a time. |
| [`ios-simulator`](skills/ios-simulator/SKILL.md) | Lets several agents share one iOS Simulator without collisions. |

**Launch and get found**

| Skill | What it does |
|---|---|
| [`aeo`](skills/aeo/SKILL.md) | Checks how AI assistants describe your product, then improves what they read. |
| [`app-social`](skills/app-social/SKILL.md) | Runs a product's own social accounts with source checks and stop rules. |
| [`launch-kit`](skills/launch-kit/SKILL.md) | Plans a launch: film, posts for each channel, follow-ups, and measurement. |
| [`listings`](skills/listings/SKILL.md) | Submits a product to suitable directories once and keeps a ledger. |
| [`marketing`](skills/marketing/SKILL.md) | Sends a marketing job to the right skill, with shared rules for truth and spend. |
| [`seo-pages`](skills/seo-pages/SKILL.md) | Writes, checks, and measures one search page that answers a real question. |

**Video and visuals**

| Skill | What it does |
|---|---|
| [`artifact-engine`](skills/artifact-engine/SKILL.md) | Builds an interactive news piece or a story chart with source checks. |
| [`cards`](skills/cards/SKILL.md) | Makes a flip-through card deck that argues one idea. |
| [`daily-video`](skills/daily-video/SKILL.md) | Picks and builds one useful marketing video a day. |
| [`launch-video`](skills/launch-video/SKILL.md) | Plans a founder-led launch film, from hook to results. |
| [`social-clips`](skills/social-clips/SKILL.md) | Turns a product's audio or output into a checked vertical short. |
| [`story-visuals`](skills/story-visuals/SKILL.md) | Builds one visual for a news story from data you may legally use. |

**Run agents every day**

| Skill | What it does |
|---|---|
| [`factory`](skills/factory/SKILL.md) | Turns repeated jobs into small stations with a check, a log, and a success metric. |
| [`headless`](skills/headless/SKILL.md) | Makes your product usable by other people's agents (feed, API, and MCP tools). |
| [`work-block`](skills/work-block/SKILL.md) | Runs a scheduled session that builds and verifies one roadmap item. |

## Other ways to install

See the full list, or install several at once:

```sh
npx skills add n8peace/agent-skills --list
npx skills add n8peace/agent-skills --skill scope --skill roadmap
```

Or copy a folder yourself. Use `~/.claude/skills/` for all your projects, or `.claude/skills/` for one:

```sh
git clone https://github.com/n8peace/agent-skills
mkdir -p ~/.claude/skills
cp -R agent-skills/skills/scope ~/.claude/skills/
```

## Before you rely on one

- Skills run with your agent's permissions. Read the `SKILL.md` first.
- Some skills work better with your own facts. For example, `app-review-preflight` has a [short form](skills/app-review-preflight/references/products.md) for your app's file paths.
- `taste` mentions `impeccable`, a skill by another author that isn't included here.

## Works well with

- [claude-decisions-log](https://github.com/n8peace/claude-decisions-log) keeps your past decisions in front of Claude Code.
- [cost-per-change](https://github.com/n8peace/cost-per-change) counts the AI tokens behind each change you ship.
- [agent-playbook](https://github.com/n8peace/agent-playbook) has short working rules to paste into `CLAUDE.md` or `AGENTS.md`.

Something unclear or broken? [Open an issue](https://github.com/n8peace/agent-skills/issues).

## Credits

These skills were used alongside others that aren't ours and aren't included here. Thanks to their authors: impeccable, hyperframes, media-use, general-video, emil-design-eng, apple-design, animate, choreograph, gestures, improve-animations, review-animations, mobile-native, write-swift, web-design-guidelines, karpathy-guidelines, and i-have-adhd. Install them from their own sources if you want the full set.

## License

MIT. See [LICENSE](LICENSE).
