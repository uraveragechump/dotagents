import { defineConfig } from "./cli/src/config.ts";

const tstack = "https://github.com/t3dotgg/tstack/tree/b4260d887cf22bd26617cdf86847138577d46414";
const pstack = "https://github.com/cursor/plugins/tree/ecaecf2a4bcdf75d2e0ebfcd3a20dcdbcb2320a8/pstack";
const mattpocock = "https://github.com/mattpocock/skills/tree/6634aff3416b6cd9cc6ac825ab68349096ff35eb";
const videojs = "https://github.com/videojs/skills/tree/66afaeb4508f324b0b554700d52cb6a5a7a5b14c";
const addedCodexMetadata = "Added agents/openai.yaml.";

export default defineConfig({
	harnesses: {
		"claude-code": {
			skills: "~/.claude/skills",
			instructions: "~/.claude/CLAUDE.md",
		},
		codex: {
			skills: "~/.codex/skills",
			instructions: "~/.codex/AGENTS.md",
			instructionsSection: "instructions/codex.md",
		},
		cursor: {
			skills: "~/.cursor/skills",
			instructions: "~/.cursor/AGENTS.md",
		},
		antigravity: {
			skills: "~/.gemini/config/skills",
			instructions: "~/.gemini/AGENTS.md",
		},
	},
	defaultHarnesses: ["claude-code", "codex", "antigravity"],
	skills: {
		"agent-browser": {
			harnesses: ["claude-code", "codex", "cursor", "antigravity"],
			upstream:
				"https://github.com/vercel-labs/agent-browser/tree/4afc37cda839e2b6c6811c8967cfea98e8193492/skills/agent-browser",
			changes: addedCodexMetadata,
		},
		"agent-device": {
			harnesses: ["claude-code", "codex", "cursor", "antigravity"],
			upstream:
				"https://github.com/callstack/agent-device/tree/2ef50960cf45aa02636bed9ae3dd31943b2815d0/skills/agent-device",
			changes: addedCodexMetadata,
		},
		"android-cli": {
			upstream:
				"https://github.com/android/skills/tree/8e780adf75c24cefcd8d0f239c4b9cd0a4227724/devtools/android-cli",
			changes: `Added LICENSE.txt from the repository root, which SKILL.md's license field points to. ${addedCodexMetadata}`,
		},
		"babysit-pr": {
			harnesses: ["claude-code", "codex", "cursor", "antigravity"],
			upstream: `${tstack}/skills/babysit-pr`,
			changes: `Added a step that updates the explain-pr artifact after review commits. ${addedCodexMetadata}`,
		},
		"before-and-after": {
			harnesses: ["claude-code", "codex", "cursor", "antigravity"],
		},
		blood: {
			upstream:
				"https://github.com/anomalyco/blood/tree/28624cebc12c350a2f943bf6546c1f2a28b73ff3/skills/blood",
			changes: addedCodexMetadata,
		},
		brainstorm: {},
		"cf-cli": {
			upstream:
				"https://github.com/cloudflare/skills/tree/632f781b4a1f889050af7dbf70e83375135ba1ad/skills/cf-cli",
			changes: addedCodexMetadata,
		},
		"claude-code-review": {
			harnesses: ["claude-code"],
		},
		"codebase-design": {
			upstream: `${mattpocock}/skills/engineering/codebase-design`,
		},
		council: {
			upstream: `${tstack}/skills/council`,
			changes: `Defaults to the latest flagship from each provider. Names GPT-6.3 Astra instead of GPT Sol and Gemini 4 Neon instead of Gemini Pro. Members the user names replace the default, regardless of count or provider. ${addedCodexMetadata}`,
		},
		"create-formal-verification-skill": {
			upstream: `${pstack}/skills/create-formal-verification-skill`,
			changes: addedCodexMetadata,
		},
		"create-verification-skill": {
			upstream: `${pstack}/skills/create-verification-skill`,
			changes: `Writes the generated verify skill to .agents/skills instead of .cursor/skills. ${addedCodexMetadata}`,
		},
		"domain-modeling": {
			upstream: `${mattpocock}/skills/engineering/domain-modeling`,
		},
		"engineering-principles": {
			upstream: `${pstack}/skills`,
			changes:
				"Combines pstack's principle-* skills and benchmark-checklist into one skill. Each references/<name>.md is a copy of pstack/skills/<name>/SKILL.md. Links to other principles point to their reference files, and mentions of pstack skills and playbooks that this repository does not have are removed. SKILL.md, the index that says when each principle applies, and agents/openai.yaml are written here.",
		},
		"explain-pr": {
			harnesses: ["claude-code", "codex", "cursor", "antigravity"],
		},
		"file-pr": {
			harnesses: ["claude-code", "codex", "cursor", "antigravity"],
			upstream: `${tstack}/skills/file-pr`,
			changes: `Replaced upstream's title guidance, which asked for a title that explains why the change matters, with a Title section. It covers PR and commit titles, sets the format to \`type(area): description\`, and asks for the result of the change in literal words. Moved the guidance and examples for the PR description opening to pr-writing, and refers to that skill instead. Added a paragraph that says when to use explain-pr. ${addedCodexMetadata}`,
		},
		"frontend-design": {
			upstream:
				"https://github.com/anthropics/skills/tree/dbd4588f9e1033efb41dad4bef2f7947c8993d44/skills/frontend-design",
			changes: addedCodexMetadata,
		},
		"full-send": {
			upstream: `${tstack}/skills/full-send`,
			changes: "Added a step that runs review-loop before opening the PR, and a rule against force-pushing the default branch.",
		},
		"full-stop": {
			upstream: `${tstack}/skills/full-stop`,
			changes: "Added a step that runs review-loop before opening the PR, and a rule against force-pushing the default branch.",
		},
		grilling: {
			upstream: `${mattpocock}/skills/productivity/grilling`,
		},
		improve: {
			upstream:
				"https://github.com/shadcn/improve/tree/cac56e1ebd3c279aa9153616cfeac7b174ab90f9/skills/improve",
			changes: `Added disable-model-invocation so only the user can invoke the skill. ${addedCodexMetadata}`,
		},
		"leaving-pr-comments": {
			harnesses: ["claude-code", "codex", "cursor", "antigravity"],
			upstream: `${tstack}/skills/leaving-pr-comments`,
		},
		"maintain-formal-verification-skill": {
			upstream: `${pstack}/skills/maintain-formal-verification-skill`,
			changes: addedCodexMetadata,
		},
		"maintain-verification-skill": {
			upstream: `${pstack}/skills/maintain-verification-skill`,
			changes: `Looks for the verify skill in .agents/skills instead of .cursor/skills. ${addedCodexMetadata}`,
		},
		"monitor-thread": {},
		"orchestrate-claude": {
			harnesses: ["claude-code"],
		},
		"orchestrate-codex": {
			harnesses: ["codex"],
		},
		"pr-writing": {
			harnesses: ["claude-code", "codex", "cursor", "antigravity"],
			upstream:
				"https://github.com/HugoRCD/hr-folio/tree/6a7870e59a2b7b24d824242234a7cdc8bf64a1aa/skills/pr-writing",
			changes: `The description lists only when to invoke the skill. The body has four sections in place of upstream's ordered list: file-pr's simple opening and examples, the upstream "Say how to try it" section, optional reviewer details with good and bad examples, and the upstream evidence table. Technical explanations and upstream's guidance on what CI doesn't show go in the details section. Removed the upstream AI attribution, approval requirements, ELI5, and the final checklist. Replaced the browser-tool line with when a PR needs screenshots or video, pointing to the before-and-after skill, which carries the "Keep it honest" rules for media. Removed the rest of "Keep it honest". ${addedCodexMetadata}`,
		},
		"review-loop": {
			upstream: `${tstack}/skills/sol-loop`,
			changes: `Renamed from sol-loop to review-loop and replaced hardcoded GPT Sol references with a configurable reviewer model declared at the top of SKILL.md, currently Claude Opus 5.6. The Reviewer section resolves the configured reviewer model across T3 providers, preferring its native provider when more than one offers it, and across native or custom subagents, and reports a blocker instead of substituting a model. Replaced the instruction to appease the reviewer with a requirement to verify findings. The reviewer must trace bugs to observable failures and judge rare cases by impact. The author declines unsupported claims without adding code, tests, or follow-ups unless new evidence warrants reconsideration. Updated the PR note to "Reviewed with review-loop: <N> rounds with <model>. Verdict: approved". ${addedCodexMetadata}`,
		},
		statechart: {
			upstream: `${pstack}/skills/statechart`,
			changes: addedCodexMetadata,
		},
		"technical-writing": {
			upstream: `${pstack}/skills/technical-writing`,
			changes: `Removed disable-model-invocation so the model can invoke the skill. ${addedCodexMetadata}`,
		},
		"typesafe-ai": {
			upstream:
				"https://github.com/typesafe-ai/skills/tree/302eea662c54bca6730873fe245bec1d69ebc23d/skills/typesafe-ai",
			changes: addedCodexMetadata,
		},
		"typescript-best-practices": {
			upstream: `${pstack}/skills/typescript-best-practices`,
			changes: `Removed disable-model-invocation so the model can invoke the skill. References to standalone pstack principle skills point to the reference files in engineering-principles instead. ${addedCodexMetadata}`,
		},
		"ui-sdk": {
			upstream:
				"https://github.com/vercel-labs/ui/tree/c6507be6c850ecf69147101ec01d8b8aeff181c6/packages/core/skills/ui-sdk",
			changes: `Added LICENSE.txt from the repository root, because the Apache 2.0 license requires a copy with each redistribution. ${addedCodexMetadata}`,
		},
		unslop: {
			upstream: `${pstack}/skills/unslop`,
			changes: `Removed disable-model-invocation so the model can invoke the skill. The description keeps "Must always apply." so the model loads the skill for all writing. Upstream dropped that sentence in bc697d0. ${addedCodexMetadata}`,
		},
		videojs: {
			upstream: `${videojs}/skills/videojs`,
			changes: addedCodexMetadata,
		},
		"videojs-skin": {
			upstream: `${videojs}/skills/videojs-skin`,
			changes: addedCodexMetadata,
		},
		"videojs-ui": {
			upstream: `${videojs}/skills/videojs-ui`,
			changes: addedCodexMetadata,
		},
		"walk-me-through": {},
		wayfinder: {
			upstream: `${mattpocock}/skills/engineering/wayfinder`,
		},
		"writing-for-agents": {
			upstream: `${mattpocock}/skills/productivity/writing-for-agents`,
		},
		"writing-tests": {
			upstream: `${mattpocock}/skills/engineering/tdd`,
			changes:
				"Renamed from tdd to writing-tests. Rewrote the description to list only when to invoke the skill, and updated the intro and agents/openai.yaml to cover good and bad tests, seams, and mocking without TDD. Kept tests.md and mocking.md unchanged. Removed the TDD red-green loop section, the horizontal-slicing anti-pattern, and the requirement to confirm seams with the user before writing any test.",
		},
	},
});
