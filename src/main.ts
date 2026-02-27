/**
 * Hello World — Invoking Claude Code via the Anthropic Agent SDK
 *
 * Prerequisites:
 *   1. Claude Code CLI installed (https://docs.anthropic.com/en/docs/claude-code)
 *   2. npm install
 *
 * Run:
 *   npx tsx src/main.ts
 */

import { query } from '@anthropic-ai/claude-agent-sdk';

async function main() {
  const prompt = 'What is 2 + 2? Reply with just the number.';

  console.log(`Sending prompt: "${prompt}"\n`);

  for await (const message of query({
    prompt,
    options: {
      cwd: process.cwd(),
      permissionMode: 'bypassPermissions',
      allowDangerouslySkipPermissions: true,
      model: 'sonnet',
    },
  })) {
    switch (message.type) {
      case 'system':
        if (message.subtype === 'init') {
          console.log(`Session started: ${message.session_id}`);
        }
        break;

      case 'assistant':
        if (message.message?.content) {
          for (const block of message.message.content) {
            if (block.type === 'text') {
              process.stdout.write(block.text);
            }
          }
        }
        break;

      case 'result':
        console.log('\n');
        if (message.subtype === 'success') {
          console.log(`Result: ${message.result}`);
        } else {
          console.error(`Error (${message.subtype}):`, message.errors);
        }
        break;
    }
  }
}

main().catch(console.error);
