/**
 * Example: Giving Claude Code custom tools via an MCP server
 *
 * This creates an in-process MCP server with a custom tool that Claude can call.
 * Useful for giving agents domain-specific capabilities.
 *
 * Run:
 *   npx tsx src/with-tools.ts
 */

import { query, createSdkMcpServer, tool } from '@anthropic-ai/claude-agent-sdk';
import { z } from 'zod/v4';

async function main() {
  // Define a custom MCP tool that Claude can invoke
  const mcpServer = createSdkMcpServer({
    name: 'my-tools',
    version: '1.0.0',
    tools: [
      tool(
        'get_weather',
        'Get the current weather for a city',
        { city: z.string().describe('City name') },
        async (args) => {
          // In a real app, call a weather API here
          return {
            content: [
              {
                type: 'text' as const,
                text: `Weather in ${args.city}: 72°F, sunny with light clouds.`,
              },
            ],
          };
        },
      ),
    ],
  });

  const prompt = 'What is the weather in San Francisco? Use the get_weather tool.';

  console.log(`Sending prompt: "${prompt}"\n`);

  for await (const message of query({
    prompt,
    options: {
      cwd: process.cwd(),
      permissionMode: 'bypassPermissions',
      allowDangerouslySkipPermissions: true,
      model: 'sonnet',
      mcpServers: { 'my-tools': mcpServer },
    },
  })) {
    if (message.type === 'result') {
      if (message.subtype === 'success') {
        console.log(`Result: ${message.result}`);
      } else {
        console.error(`Error (${message.subtype}):`, message.errors);
      }
    }
  }
}

main().catch(console.error);
