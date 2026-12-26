#!/usr/bin/env node
import { createRequire } from 'node:module';
import { spawn } from 'node:child_process';
import { dirname, resolve } from 'node:path';

const endpoint = 'https://cashfloai.gpsfinance.com.au/mcp';
const name = 'cashflo-ai';
const args = process.argv.slice(2);
const config = (kind) => {
  if (kind === 'vscode') return { servers: { [name]: { type: 'http', url: endpoint } } };
  if (kind === 'cursor') return { mcpServers: { [name]: { url: endpoint } } };
  if (kind === 'stdio') return { mcpServers: { [name]: { command: 'npx', args: ['-y', 'cashflo-ai-mcp@1.1.0'] } } };
  throw new Error('Choose vscode, cursor, or stdio.');
};
if (args[0] === '--help' && args.length === 1) {
  console.log('Cashflo.AI MCP connector\nUsage: cashflo-ai-mcp [--config vscode|cursor|stdio | --endpoint | --help]\nWithout arguments, runs an MCP stdio bridge to the hosted service. Native HTTP is preferred.');
} else if (args[0] === '--endpoint' && args.length === 1) {
  console.log(endpoint);
} else if (args[0] === '--config' && args.length === 2) {
  try { console.log(JSON.stringify(config(args[1]), null, 2)); }
  catch (error) { console.error(error.message); process.exitCode = 2; }
} else if (args.length) {
  console.error('Unsupported arguments. Run with --help.');
  process.exitCode = 2;
} else {
  // Resolve the pinned package without invoking a shell or accepting arbitrary endpoints.
  const require = createRequire(import.meta.url);
  const manifest = require.resolve('mcp-remote/package.json');
  const proxy = resolve(dirname(manifest), 'dist/proxy.js');
  const child = spawn(process.execPath, [proxy, endpoint], { stdio: 'inherit' });
  child.on('error', error => { console.error('Could not start the MCP bridge:', error.message); process.exitCode = 1; });
  child.on('exit', (code, signal) => { process.exitCode = code ?? (signal ? 1 : 0); });
  for (const signal of ['SIGINT', 'SIGTERM']) process.on(signal, () => child.kill(signal));
}
