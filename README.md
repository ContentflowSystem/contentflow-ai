# ContentFlow for AI apps

Connect [ContentFlow](https://contentflow.click) to the AI app you already use. The AI learns the product, checks what your workspace has set up, plans campaigns, journeys and in-app content as drafts for a person to approve, and answers results questions, in Arabic or English.

This repository holds the plugin and extension files for each AI app. They all point to the same hosted ContentFlow MCP server, `https://api.contentflow.click/mcp`, and carry the same six skills. Setup steps for every app: [Connect an AI app](https://dev.contentflow.click/ai-apps.html).

## Install

| App | How |
|-----|-----|
| Claude (web, desktop, Cowork) | Connectors directory: search for ContentFlow. Or add `https://api.contentflow.click/mcp` as a custom connector. |
| Claude Code | `/plugin marketplace add ContentflowSystem/contentflow-ai` then `/plugin install contentflow@contentflow` |
| ChatGPT | Apps: search for ContentFlow. |
| Codex | `codex mcp add contentflow --url https://api.contentflow.click/mcp` for the connector; add this repository as a plugin in Codex for the skills too |
| Cursor | Cursor Marketplace, or [Add to Cursor](https://dev.contentflow.click/ai-apps.html#editors) |
| VS Code + GitHub Copilot | Extensions view, search `@mcp contentflow`, or [Install in VS Code](https://dev.contentflow.click/ai-apps.html#editors) |
| Gemini CLI | `gemini extensions install https://github.com/ContentflowSystem/contentflow-ai` |
| Microsoft 365 Copilot | Agent Store (coming). The package is in `microsoft/`. |
| Perplexity, Le Chat, Gemini Enterprise, others | Add `https://api.contentflow.click/mcp` as a custom remote connector with OAuth. |

The first time, the app opens ContentFlow in your browser: sign in, check the workspace name and click **Allow**. A workspace admin must turn on **Allow AI apps to connect** in Settings → AI assistant first.

## Skills

| Skill | For |
|-------|-----|
| `contentflow-setup-app` | Connect a mobile or web app: SDK, push and in-app content you can edit without a release |
| `contentflow-plan-campaign` | Plan a campaign or journey for the right audience in Arabic and English, as a draft for approval |
| `contentflow-review-results` | Answer how something did, compare channels or segments, and say what to change |
| `contentflow-translations` | Find text missing in one of your languages and draft the translations |
| `contentflow-fix-delivery` | Find out why a message or in-app content did not reach people |
| `contentflow-product-tour` | Explain what ContentFlow can do for your business, and what it does not do |

## What the AI can and cannot do

- It reads and plans. It can create drafts for review; it never approves, sends, publishes or pays.
- It sees what your role sees, in your own workspace only.
- Personal data stays in ContentFlow: user and device ids, emails, phone numbers, push tokens and secrets are removed before anything reaches the AI.
- Privacy: [Privacy for AI apps](https://dev.contentflow.click/ai-apps.html#privacy) and the [privacy policy](https://contentflow.click/privacy.html).

## Files

| Path | Read by |
|------|---------|
| `skills/` | Claude, Codex, Cursor, Gemini CLI (via `GEMINI.md`) |
| `plugin/` (the Claude plugin: manifest, connector, skills), `.claude-plugin/marketplace.json` | Claude and Claude Code |
| `.codex-plugin/plugin.json` | Codex and ChatGPT |
| `.cursor-plugin/plugin.json`, `mcp.json` | Cursor |
| `gemini-extension.json`, `GEMINI.md` | Gemini CLI |
| `server.json` | The official MCP Registry (VS Code, GitHub Copilot and other clients read it) |
| `microsoft/appPackage/` | Microsoft 365 Copilot and Teams |

The skills are copied from the ContentFlow product repository, where they are tested against the server's tools. `scripts/check.mjs` validates every manifest; it runs on each push.

## Support

support@contentflow.click
