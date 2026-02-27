# Claude Code SDK — Hello World

Minimal examples showing how to invoke Claude Code programmatically using the [Anthropic Agent SDK](https://www.npmjs.com/package/@anthropic-ai/claude-agent-sdk).

## Prerequisites

- [Claude Code CLI](https://docs.anthropic.com/en/docs/claude-code) installed and authenticated
- Node.js 18+

## Setup

```bash
npm install
```

## Examples

### 1. Basic — Send a prompt, get a result

```bash
npx tsx src/main.ts
```

Sends a single prompt and streams the response. Shows how to handle `system`, `assistant`, and `result` message types.

### 2. Custom tools — Give Claude domain-specific capabilities

```bash
npx tsx src/with-tools.ts
```

Creates an in-process MCP server with a `get_weather` tool that Claude can call. Demonstrates `createSdkMcpServer` and the `tool` helper.

### 3. Multi-turn sessions — Persistent conversation memory

```bash
npx tsx src/with-session.ts
```

Runs a two-turn conversation where Claude remembers context from the first turn using `persistSession` and `resume`.

## Key Concepts

| Concept | Description |
|---------|-------------|
| `query()` | Async generator that streams messages from Claude Code |
| `createSdkMcpServer()` | Creates an in-process MCP server to expose custom tools |
| `tool()` | Helper to define a typed tool with Zod schema validation |
| `persistSession` / `resume` | Enable multi-turn conversations with session persistence |
| `permissionMode` | Controls tool permission behavior (`bypassPermissions` for non-interactive use) |

## Message Types

The `query()` generator yields messages with these types:

- **`system`** — Session lifecycle events (init, etc.)
- **`assistant`** — Claude's streaming text and tool-use blocks
- **`result`** — Final result (`success`) or error (`error`, `max_turns`, etc.)
