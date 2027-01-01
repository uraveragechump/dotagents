<p align="center">
  <img src="docs/assets/icon.svg" width="96" alt="">
</p>

# dotagents

This repository is uraveragechump's setup for coding agents, forked from [AdiRishi/dotagents](https://github.com/AdiRishi/dotagents). It holds the global instructions the agents follow, the skills they load, and a small TypeScript CLI that installs both on each machine. Claude Code, Codex, Cursor, and Antigravity all pull from here.

## Global instructions

Every agent loads [`instructions/base.md`](./instructions/base.md) as its global instructions. Here are the main rules:

- Start with the simplest design that fits the real requirements. Finish the requested work without leaving half-built paths for things that might come later.
- Trust internal types and framework guarantees. Validate at system boundaries, such as user input and external APIs.
- Delete dead code instead of keeping it around with renamed `_variables`, compatibility shims, or `removed` comments.
- Test outcomes a caller cares about so tests survive internal refactors. Skip mock call counts and expected values calculated with the implementation's own logic.
- Write comments only for what the code cannot show, such as a hidden constraint or a workaround.
- Run anything uraveragechump will read through [`unslop`](skills/unslop) first.
- Use [`agent-browser`](skills/agent-browser) for browser tasks. The one exception is connecting to uraveragechump's running Chrome, where Claude Code and Codex use their own Chrome extensions.
- Use [`agent-device`](skills/agent-device) to drive mobile, TV, and desktop apps on simulators, emulators, and physical devices. In T3 Code, open them through `device_open` so they show up in the Device panel.
- Commit at reviewable checkpoints, and push related commits together because pushes to an open PR can trigger paid reviews. Never force-push to `main`.

Codex also loads [`instructions/codex.md`](./instructions/codex.md), which covers working inside its sandbox.

## Skills

Skills from uraveragechump or AdiRishi were written for this repository or the one it was forked from. The rest come from other repositories. "Edited" means uraveragechump or AdiRishi changed more than adding the `agents/openai.yaml` metadata file that Codex needs. See [`dotagents.config.ts`](./dotagents.config.ts) for the upstream link of each skill copied from another repository and a note on what changed.

### Plan and design

| Skill | What it does | From |
| --- | --- | --- |
| [brainstorm](skills/brainstorm) | Lists ideas, scores them in a table on aesthetics, functionality, and cost, builds the best, and keeps the rest in a doc. | uraveragechump |
| [grilling](skills/grilling) | Questions uraveragechump about a plan or decision until every open detail is settled. | Matt Pocock |
| [wayfinder](skills/wayfinder) | Breaks work that is too large for one session into decision tickets on an issue tracker, then works through them one at a time. | Matt Pocock |
| [codebase-design](skills/codebase-design) | Gives agents a shared vocabulary for designing deep modules and deciding where module boundaries belong. | Matt Pocock |
| [domain-modeling](skills/domain-modeling) | Clarifies domain terms, updates the project glossary, and records architectural decisions. | Matt Pocock |
| [improve](skills/improve) | Audits a codebase and writes self-contained implementation plans for a cheaper agent to execute. It never edits code itself. | shadcn, edited |
| [engineering-principles](skills/engineering-principles) | Indexes 24 engineering principles, such as "fix root causes" and "subtract before you add", and loads each one only when it applies. | AdiRishi, with pstack's principles |

### Build

| Skill | What it does | From |
| --- | --- | --- |
| [typescript-best-practices](skills/typescript-best-practices) | Applies TypeScript rules whenever an agent reads or edits a `.ts` file: discriminated unions, branded types, and no `as` casts. | pstack, edited |
| [frontend-design](skills/frontend-design) | Guides visual direction and typography for new UI so it does not look like a default template. | Anthropic |
| [ui-sdk](skills/ui-sdk) | Builds web interfaces from ui-sdk's unstyled, accessible components, builds missing components from its behaviors, and tests keyboard, focus, and ARIA. | Vercel |
| [videojs](skills/videojs) | Builds video and audio players with Video.js 10 and migrates Video.js 8 projects, using docs that match the installed version. | Video.js |
| [videojs-ui](skills/videojs-ui) | Builds and reviews player controls, menus, icons, and motion for UI that sits over moving video. | Video.js |
| [videojs-skin](skills/videojs-skin) | Designs a custom player skin in its own project, with a workbench that previews it across sizes, languages, and playback states. | Video.js |
| [typesafe-ai](skills/typesafe-ai) | Replaces prompt-and-parse steps with TypeSafe's typed AI judgments. | TypeSafe AI |
| [blood](skills/blood) | Writes, tests, and builds programs in Blood, a pre-alpha systems language, and explains its compiler errors. | Anomaly |
| [cf-cli](skills/cf-cli) | Runs Cloudflare's `cf` CLI for DNS, Workers, D1, KV, and R2. | Cloudflare |
| [android-cli](skills/android-cli) | Runs Google's `android` CLI to create projects, manage the SDK and emulators, run apps on devices, and install more Android skills. | Google |

### Coordinate agents

| Skill | What it does | From |
| --- | --- | --- |
| [orchestrate-claude](skills/orchestrate-claude) | Coordinates Claude subagents with clear ownership, an explicit model, and an effort level for each task. Claude Code only. | AdiRishi |
| [orchestrate-codex](skills/orchestrate-codex) | Coordinates Codex subagents with clear ownership on the current thread's model. Codex only. | AdiRishi |
| [monitor-thread](skills/monitor-thread) | Follows a long-running T3 Code thread on a live page that shows its plan, progress, finish time, decisions, and what it needs from uraveragechump. | AdiRishi, edited |

### Verify

| Skill | What it does | From |
| --- | --- | --- |
| [writing-tests](skills/writing-tests) | Defines good and bad tests, where tests go, and when to mock at system boundaries, without the red-green TDD loop. | Matt Pocock, edited |
| [agent-browser](skills/agent-browser) | Drives a browser from the command line to test web apps and interact with pages. Every agent uses it for browser work. | Vercel |
| [agent-device](skills/agent-device) | Drives mobile, TV, and desktop apps on simulators, emulators, and physical devices from the command line. Every agent uses it for device work. | Callstack |
| [create-verification-skill](skills/create-verification-skill) | Generates a project skill that tests an app the way a user does. | pstack, edited |
| [maintain-verification-skill](skills/maintain-verification-skill) | Keeps a project's verification skill and feature map up to date as the app changes. | pstack, edited |
| [create-formal-verification-skill](skills/create-formal-verification-skill) | Generates a project skill for formally verifying high-stakes code that ordinary tests do not cover well. | pstack |
| [maintain-formal-verification-skill](skills/maintain-formal-verification-skill) | Updates a project's formal verification models after the verified code changes. | pstack |
| [statechart](skills/statechart) | Checks a TLA+ model and renders it as a Mermaid statechart with the shortest path to each state that breaks an invariant. | pstack |

### Review and ship

| Skill | What it does | From |
| --- | --- | --- |
| [claude-code-review](skills/claude-code-review) | Runs Claude Code's review, checks each finding against the code and uraveragechump's intent, and fixes the ones that hold up. Claude Code only. | AdiRishi |
| [council](skills/council) | Runs multi-model reviews with Claude Opus, GPT-6.3 Astra, and Gemini 4 Neon by default, or any models uraveragechump names. Use `council 9` to repeat reviews until each delegate scores the work at least 9/10. | Theo Browne, edited |
| [file-pr](skills/file-pr) | Opens a concise pull request. | Theo Browne, edited |
| [before-and-after](skills/before-and-after) | Lays out before-and-after screenshots and videos side by side in a PR description. | AdiRishi, with layouts from Vercel Labs |
| [pr-writing](skills/pr-writing) | Structures a PR description with a short summary, optional reviewer details, and evidence. | HugoRCD, edited |
| [explain-pr](skills/explain-pr) | Publishes a visual page to a PR's Artifacts tab that explains what the change is for, how its parts fit together, and what it does to the rest of the system. | AdiRishi, edited |
| [babysit-pr](skills/babysit-pr) | Watches a pull request through review and CI. | Theo Browne, edited |
| [review-loop](skills/review-loop) | Runs up to three rounds of code review with Claude Opus 5.6 by default and makes the smallest fix for each finding that holds up. | Theo Browne, edited |
| [full-send](skills/full-send) | Ships a change to merge while uraveragechump is away. It proves the change, runs review-loop, opens and babysits the PR, and merges once checks and reviews pass. | Theo Browne, edited |
| [full-stop](skills/full-stop) | Proves the change, runs review-loop, then opens and babysits the PR until it is ready for uraveragechump to merge. It marks the PR as a draft when uraveragechump pushes back. | Theo Browne, edited |
| [leaving-pr-comments](skills/leaving-pr-comments) | Adds an attribution callout to agent-authored GitHub comments and keeps replies direct and concise. | Theo Browne |

### Write and explain

| Skill | What it does | From |
| --- | --- | --- |
| [unslop](skills/unslop) | Cuts AI writing patterns. Every agent loads it before writing anything uraveragechump will read. | pstack, edited |
| [technical-writing](skills/technical-writing) | Applies a technical writing standard built on Diátaxis, Google developer style, Simplified Technical English, and Global English. | pstack, edited |
| [writing-for-agents](skills/writing-for-agents) | Shows how to write skills and `AGENTS.md` files that agents follow reliably across runs. | Matt Pocock |
| [walk-me-through](skills/walk-me-through) | Explains an implementation, diff, or design in the order that makes it easiest to understand, rather than file order. | AdiRishi, edited |

## How it works

```text
instructions/        shared global instructions, plus agent-specific sections
skills/              one folder per skill
cli/src/             CLI that checks the repository and installs it on a machine
cli/test/            one test file per CLI module
docs/assets/         repository icon
dotagents.config.ts  configured agents, skill install targets, and upstream sources
```

[`dotagents.config.ts`](./dotagents.config.ts) defines each supported agent under `harnesses` and lists where each skill installs. The config is typed, so a typo in an agent name fails `pnpm typecheck`.

`node cli/src/cli.ts apply` copies each skill into every target agent's skills directory. It also builds each agent's global instruction file from `instructions/base.md` and any agent-specific section. Every installed skill gets a `.dotagents` marker file. Future runs use that marker to remove skills dropped from the config without touching skills installed from elsewhere.

This repository does not use merge tooling to keep copied skills in sync. Some local edits, such as AdiRishi's restructure of `pr-writing`, are too large for a three-way merge, so an agent updates them instead. Ask an agent in this repository to update the skills, and the project's [`update-skills`](./.agents/skills/update-skills/SKILL.md) skill takes it from there.

CI runs `pnpm check`, `pnpm typecheck`, and `pnpm test`. The repo check verifies that every skill folder has a config entry, every relative link resolves, and every skill appears in this README. It also checks that `SKILL.md` and `agents/openai.yaml` agree on whether the model can invoke a skill automatically.

## Use it

If you want a single skill, copy its folder into your agent's skills directory, such as `~/.claude/skills/unslop`, or install it with the [`skills`](https://github.com/vercel-labs/skills) CLI:

```bash
npx skills add uraveragechump/dotagents --skill unslop
```

To sync the full setup onto a machine, install Node 26 or later and run:

```bash
git clone https://github.com/uraveragechump/dotagents
cd dotagents
node cli/src/cli.ts apply
```

Run `node cli/src/cli.ts check --machine` at any time to see whether a machine matches the repository. To limit a machine to specific agents, list them in `~/.config/dotagents/machine.json`:

```json
{ "harnesses": ["claude-code", "codex"] }
```

## Credits

This repository includes skills from:

- [Anomaly](https://github.com/anomalyco/blood)
- [Anthropic](https://github.com/anthropics/skills)
- [Callstack](https://github.com/callstack/agent-device)
- [Cloudflare](https://github.com/cloudflare/skills)
- [Google](https://github.com/android/skills)
- [HugoRCD](https://github.com/HugoRCD/hr-folio)
- [Lauren Tan](https://github.com/cursor/plugins/tree/main/pstack), through pstack
- [Matt Pocock](https://github.com/mattpocock/skills)
- [shadcn](https://github.com/shadcn/improve)
- [Theo Browne](https://github.com/t3dotgg/tstack), through tstack
- [TypeSafe AI](https://github.com/typesafe-ai/skills)
- [Vercel](https://github.com/vercel-labs)
- [Video.js](https://github.com/videojs/skills)

Thanks to all of them. AdiRishi's own skills and code use the [MIT license](./LICENSE).
