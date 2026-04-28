#!/usr/bin/env node
import { McpServer } from '@modelcontextprotocol/sdk/server/mcp.js';
import { StdioServerTransport } from '@modelcontextprotocol/sdk/server/stdio.js';
import { CallToolResult } from '@modelcontextprotocol/sdk/types.js';
import { tools } from './tools/index.js';

const createMcpServer = () => {
  const server = new McpServer(
    {
      name: 'MCP Server',
      version: '0.0.0'
    },
    {
      capabilities: {
        tools: {},
        resources: {},
        prompts: {}
      }
    }
  );

  // Register tools
  if (tools?.length) {
    for (const tool of tools) {
      server.tool(tool.name as string, tool.description as string, tool.args || {}, tool.handle as () => Promise<CallToolResult>);
    }
  }

  return server;
};

async function main() {
  const server = createMcpServer();
  const transport = new StdioServerTransport();
  await server.connect(transport);
}

main().catch((error) => {
  console.error('Server error:', error);
  process.exit(1);
});