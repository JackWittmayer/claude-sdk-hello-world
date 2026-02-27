/**
 * Example: Multi-turn conversation with session persistence
 *
 * Shows how to resume a session so Claude remembers prior context.
 *
 * Run:
 *   npx tsx src/with-session.ts
 */

import { query } from '@anthropic-ai/claude-agent-sdk';

async function chat(
  prompt: string,
  sessionId?: string,
): Promise<{ result: string; sessionId: string }> {
  let newSessionId = '';
  let resultText = '';

  for await (const message of query({
    prompt,
    options: {
      cwd: process.cwd(),
      resume: sessionId,
      permissionMode: 'bypassPermissions',
      allowDangerouslySkipPermissions: true,
      model: 'sonnet',
      persistSession: true,
    },
  })) {
    if (message.type === 'system' && message.subtype === 'init') {
      newSessionId = message.session_id;
    }
    if (message.type === 'result' && message.subtype === 'success') {
      resultText = message.result;
    }
  }

  return { result: resultText, sessionId: newSessionId };
}

async function main() {
  // Turn 1
  console.log('Turn 1: Asking Claude to remember a word...');
  const turn1 = await chat('Remember the word "banana". Just say OK.');
  console.log(`Response: ${turn1.result}\n`);

  // Turn 2 — resumes the same session
  console.log('Turn 2: Asking Claude to recall the word...');
  const turn2 = await chat('What word did I ask you to remember?', turn1.sessionId);
  console.log(`Response: ${turn2.result}\n`);
}

main().catch(console.error);
