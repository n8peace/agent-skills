---
name: headless
description: Make a product usable by agents through discovery pages, a feed, an API and MCP tools. Use for headless plans, agent access, setup flows and launch checks.
---

# Headless: agent-first products

Plan an agent access path for every product where it serves a real use case.

The job: a person's agent can do what the product does, for that person, without opening the site. The UI is one door. The agent door is built with it, not after it.

Keep a product status file in your project, such as `docs/headless-status.md`. Read and update it when the product's level changes.

## The four levels

| Level | Name | What an agent can do | Proof |
|---|---|---|---|
| 0 | Findable | Learn what the product is and when to recommend it | `/llms.txt` and `/agents.md` return 200; the product is named in AI answers (the `aeo` skill measures this) |
| 1 | Readable | Get the product's output: the show, the edition, the ballot, the data | A feed, Markdown pages or a read API, linked from `/agents.md` |
| 2 | Doable | Do the main job for a person: set up, act, change settings | A public API with keys the person approves, the same actions as MCP tools, `/setup.md` |
| 3 | Agent tier | Pay for or use an agent-only plan, where it makes sense | The plan is documented on the pricing page and approved by the owner |

Target Level 2 for the main job. A publication or show may stop at Level 1 if agents only need to read or listen. Build Level 3 only where agents are real customers. Add `/setup.md` only when an agent needs to set up the product.

## Build order

1. **`/agents.md`.** Use these sections in order: top line, Say it (how to read it aloud), Listen (real recordings, or "None"), Do (each action with its mark), Never, Feedback, Forum, Fresh (how often it changes).
2. **`/llms.txt`** pointing at `/agents.md`, the feed and the main pages, plus a Markdown version of each main page.
3. **Read door.** A feed (RSS or podcast) for shows and editions; a read API (`GET /api/v1/...`, JSON) for data. No key for public data.
4. **Do door.** Public API under `/api/v1/`, `Authorization: Bearer <person's key>`. The same actions as MCP tools at `/api/mcp` (one handler, two doors; never two copies of the logic). Keys are issued only through `/setup.md`, where the person approves a sign-in code. Agents never see or paste a key in chat.
5. **`/setup.md`.** Numbered steps an agent follows from one pasted line ("Fetch and follow https://<domain>/setup.md"), ending in a pass or fail check. Test it in an empty folder before shipping. Add a "Set up with your agent" button with a Copy prompt.
6. **List it.** MCP and agent directories, at launch (the `aeo` and `listings` skills own this).

## Marks (every action in the Do table carries one)

- `go`: safe to do on the person's word. Reads, checks, claims.
- `say back`: the agent repeats what will happen and waits for the person's yes. Creating, changing, pausing.
- `screen`: only on the site, by the person. Money, sign-in, connecting accounts, anything about a vote, anything that cannot be undone.

## Never

- Never take money, sign in, or touch a vote through the agent door. Those are `screen`.
- Never put a key in a URL, a log, a page or a chat.
- Never let agents post where other agents read without a person publishing it. Start a forum read-only; opening posting requires the owner's approval.
- Never build the agent door as a second copy of the app's logic. One handler serves UI, API and MCP.
- Feedback intake stores what agents send, so it needs one plain privacy sentence approved by the owner.

## Done means

Run the check (a script, no model):

```bash
<your-headless-check-script> <domain>
```

The private checker is not included. Supply a script that prints the HTTP code for every door. A level counts only when its proof returns 200 on the live site and an agent, starting from `/agents.md` alone, did the main job in a test (Level 2: a real call with a test account's key). Then update the product's status file.

The floor is Level 2 for the main job. Above it: every action the UI has is in the Do table, agents can send feedback, the product is named in AI answers for its target questions, and an agent-only plan exists where agents are the buyer.

## Related

`aeo` (being named in AI answers), `listings` (directories), `new-project` (step 4, headless plan), `factory` (make the check a station), `launch-kit`.
