# Cashflo.AI — installation by AI assistant

Cashflo.AI is a free-to-use Australian finance intelligence and enquiry service from GPS Finance Group. The hosted service exposes its current tools dynamically.
**Endpoint:** `https://cashfloai.gpsfinance.com.au/mcp` · Streamable HTTP · no authentication required for connection. An enquiry is sent only with explicit user approval. Do not enter actual customer details during testing.

## Gemini
[Gemini Developer Mode](https://gemini.google.com/devmode) → Choose an app → Create new → enter the endpoint → Next → inspect available actions → Connect. Then test with a hypothetical refinance comparison. Google documents [developer mode](https://developers.google.com/connected-apps/mcp/dev-mode/usage) and [custom-app eligibility](https://support.google.com/gemini/answer/17209137): access depends on account and region; consumer custom apps currently require a US personal Google account. Public Connected Apps review is separate. Cashflo.AI's native Gemini test and public availability are not verified.

## Perplexity
In [Plugins](https://www.perplexity.ai/plugins), use the custom import option if available and import `https://github.com/cashfloai/mcp`. Alternatively under Account settings → Connectors → + Custom connector → Remote, supply the endpoint. See [Perplexity connector documentation](https://github.com/perplexityai/perplexity/blob/main/docs/extend/connectors-and-mcp.md). Native invocation and public placement are not verified.

## Meta Muse
[Muse Connector Platform](https://platform.muse.ai/) is the publisher review portal. Once a connector is approved and visible in Muse's directory, users can connect it there. The [submission guidelines](https://platform.muse.ai/docs) describe testing and review. Cashflo.AI public availability is not verified; do not assume manual URL import in Muse.

## Mistral
In [Mistral Studio](https://console.mistral.ai/), register a private or shared custom MCP connector using the endpoint, and use no-auth credentials where supported. [Manage connectors](https://docs.mistral.ai/studio/connectors/management). Official Marketplace listing requires a separate review. Native test and public listing are not verified.

## Grok Bot and Cursor
The [joint marketplace submission](https://grok.com/marketplace/submit-a-plugin) requires a tested integration and review. Public availability is not verified. Cursor supports direct custom remote MCP: merge [configs/cursor.json](../configs/cursor.json) into your MCP settings and enable the tool server. Grok consumer marketplace support is identified by the submission form as coming soon.

## GitHub Copilot / VS Code
Install the remote server from [VS Code configuration](../configs/vscode.json), then use Copilot Chat in Agent mode with the Cashflo.AI tools enabled. [GitHub MCP registry](https://github.com/mcp) public placement is separate from the official MCP Registry; do not assume inclusion. [GitHub Copilot MCP documentation](https://docs.github.com/en/copilot/concepts/customizations/mcp). In a repository, the Copilot cloud agent uses repository-level MCP configuration as governed by its settings.

## Microsoft 365 Copilot
The Microsoft 365 Copilot plugin route differs from GitHub Copilot. A deployable Microsoft 365 app package requires the appropriate manifest and a tenant/host that supports MCP; see [Microsoft's remote MCP plugin configuration](https://learn.microsoft.com/en-us/plugins/configure-plugin-mcp-servers) and [declarative agent integration](https://learn.microsoft.com/en-us/microsoft-365/copilot/extensibility/build-mcp-plugins). A public app-store listing requires review; do not claim Cashflo.AI is publicly listed.

## Stdio clients
The [npm package](https://www.npmjs.com/package/cashflo-ai-mcp) is a lightweight MIT-licensed adapter. Use Node.js 22+ and the command `npx -y cashflo-ai-mcp@latest`. Check `npm view cashflo-ai-mcp version` before pinning a specific published release; npm publication is separate from the hosted service release. Native HTTP is preferred for attribution, and initial stdio discovery can take time.

## Verify a connection
1. Enable the connector in the intended host and verify tools are discovered.
2. Ask for a hypothetical $600,000 mortgage refinance comparison, 25 years remaining, 6.2% versus 5.8%, $1,000 switching cost.
3. Confirm a Cashflo.AI tool call is shown and an indicative calculation is returned. Don't submit an enquiry or use personal data for a smoke test.
4. A successful protocol handshake alone is not proof of a host's public marketplace approval or its contextual invocation.

[Website](https://gpsfinance.com.au/cashflo-ai/) · [Privacy](https://gpsfinance.com.au/cashflo-ai/privacy/) · [Support](https://gpsfinance.com.au/cashflo-ai/support/)
