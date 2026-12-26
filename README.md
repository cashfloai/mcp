<p align="center"><img src="https://gpsfinance.com.au/assets/brand/cashflo-spiral.png" width="96" alt="Cashflo.AI"></p>

# Cashflo.AI — Australian Finance MCP

**Explore, compare and arrange Australian finance through your AI assistant.**

[![Cashflo.AI MCP connector](https://glama.ai/mcp/connectors/au.com.gpsfinance/cashflo-ai/badges/score.svg)](https://glama.ai/mcp/connectors/au.com.gpsfinance/cashflo-ai) [![License: MIT](https://img.shields.io/badge/License-MIT-blue.svg)](LICENSE)

Cashflo.AI, developed by GPS Finance Group, connects AI assistants to specialist Australian finance intelligence, financial models and an authorised finance enquiry workflow. Explore home loans, refinancing, construction, commercial property, business acquisition, equipment finance, working capital, car loans, personal loans, debt consolidation, novated leasing and reverse mortgages.

[Product website](https://gpsfinance.com.au/cashflo-ai/) · [Developer documentation](https://gpsfinance.com.au/cashflo-ai/developers/) · [Official MCP Registry](https://registry.modelcontextprotocol.io/?q=au.com.gpsfinance%2Fcashflo-ai)

## Connect

- Endpoint: `https://cashfloai.gpsfinance.com.au/mcp`
- Transport: Streamable HTTP
- Registry identity: `au.com.gpsfinance/cashflo-ai`
- Server authentication: none required to connect. Finance enquiry submission requires explicit approval.

This is a hosted remote MCP service; no local server installation is required. Client access depends on the host's custom MCP support and account entitlements. Public marketplace approval is separate from manual connectivity.

### ChatGPT

[Open custom connector registration](https://chatgpt.com/plugins?view=personal#settings/Connectors?create-connector=true&redirectAfter=%2Fplugins). Enter Cashflo.AI and the endpoint above, without authentication. Requires custom MCP access. The official ChatGPT listing is available at https://chatgpt.com/plugins/plugin_asdk_app_6b078f5220dc81918f00331da0f5cd7c. Custom connector availability depends on the account.

### Claude

[Open pre-filled connector registration](https://claude.ai/customize/connectors?modal=add-custom-connector&connectorName=Cashflo.AI&connectorUrl=https%3A%2F%2Fcashfloai.gpsfinance.com.au%2Fmcp). This route has been tested by the publisher.

### Perplexity / portable Agent Plugins

[Open Perplexity Plugins](https://www.perplexity.ai/plugins), select Add custom → Import plugin from GitHub, and paste:

```text
https://github.com/cashfloai/mcp
```

The repository root contains the portable Agent Plugins v1.0.0 manifest and remote MCP configuration. The portable manifest references only the hosted MCP connector; the optional npm adapter lives separately in `npm/` and is not invoked by the portable manifest. No API keys or install hooks are required. Review the imported connector before enabling it. Native Perplexity import and contextual invocation are pending acceptance testing; availability varies by account and surface.

### Claude Code

```bash
claude mcp add --transport http cashflo-ai https://cashfloai.gpsfinance.com.au/mcp
```

For Claude's conversational interface, add the endpoint using its custom connector settings where available.

### Cursor

Merge [configs/cursor.json](configs/cursor.json) into your project's `.cursor/mcp.json` or global MCP configuration.

```json
{
  "mcpServers": {
    "cashflo-ai": {
      "url": "https://cashfloai.gpsfinance.com.au/mcp"
    }
  }
}
```

### VS Code

Merge [configs/vscode.json](configs/vscode.json) into `.vscode/mcp.json`.

```json
{
  "servers": {
    "cashflo-ai": {
      "type": "http",
      "url": "https://cashfloai.gpsfinance.com.au/mcp"
    }
  }
}
```

### Gemini, Muse, Mistral, Grok Bot, Microsoft 365 Copilot and GitHub Copilot

See the [platform-specific installation guide](docs/platform-installation.md) for supported custom connector routes, public review portals and verification steps. [Install directly in VS Code](https://vscode.dev/redirect?url=vscode%3Amcp%2Finstall%3F%257B%2522name%2522%253A%2522cashflo-ai%2522%252C%2522type%2522%253A%2522http%2522%252C%2522url%2522%253A%2522https%253A%252F%252Fcashfloai.gpsfinance.com.au%252Fmcp%2522%257D) (review the configuration before confirming).

### Other assistants

Where custom remote MCP connectors are supported, enter the endpoint in the host's connector settings. See the [developer documentation](https://gpsfinance.com.au/cashflo-ai/developers/) for the public interface. These instructions do not imply marketplace approval or verified native execution on every host.

## Financial capabilities

The hosted Cashflo.AI 1.1.0 service exposes a specialist tool catalogue. Clients discover current operations using `tools/list`; no tool schemas are hard-coded in this repository.

| Capability | Purpose |
| --- | --- |
| Funding exploration | Explore relevant Australian funding pathways. |
| Finance comparisons | Compare borrowing and funding structures. |
| Financial modelling | Model financial scenarios. |
| Enquiry preparation | Prepare an enquiry for review. |
| Authorised enquiry submission | Submit an explicitly approved enquiry to GPS Finance Group. |

## Optional npm connector

The [MIT-licensed npm adapter](npm/) supports clients that need a local stdio bridge to the hosted MCP service. It pins `mcp-remote` and includes tested client-configuration commands. The native HTTP endpoint is preferred for direct installation and source attribution. The [public npm package `cashflo-ai-mcp`](https://www.npmjs.com/package/cashflo-ai-mcp) is published separately from the hosted MCP release. Use `npx -y cashflo-ai-mcp@latest` with Node.js 22+ where stdio is required, or check `npm view cashflo-ai-mcp version` before pinning a specific published version.

## Machine-readable discovery

See [agent metadata](.well-known/agent.json) and [AI-readable documentation](llms.txt). These describe the hosted MCP service, not a separate A2A endpoint or local financial engine.

## Try these prompts

- Compare refinancing a $600,000 mortgage from 6.2% to 5.8%, with 25 years remaining and $1,000 switching costs over five years.
- Our landlord is selling our warehouse for $1.8 million. We also need $250,000 for equipment and $150,000 in working capital. Compare funding structures.
- Compare paying $40,000 cash for a car versus financing at 7% for five years and retaining savings in a 6% mortgage offset. Assume no fees or balloon.
- I'm 72, my home is worth $1.1 million and I want to access $100,000 without selling. What should I explore?

More examples: [examples/prompts.md](examples/prompts.md).

## Australian finance use cases

- Home purchase, refinancing, construction and retirement equity.
- Business acquisitions, equipment purchases, working capital and commercial property.
- Vehicle finance, novated leasing, personal loans and debt consolidation.
- Compare borrowing structures, repayments, cash preservation and funding costs.
- Connect an authorised finance enquiry with a qualified finance specialist.

## Independent discovery

Browse the [Glama connector listing](https://glama.ai/mcp/connectors/au.com.gpsfinance/cashflo-ai) to inspect available tools, endpoint health and quality score. You can also use the [MCP Inspector](https://glama.ai/mcp/inspector) to explore the service. Do not submit real personal information in public testing environments.

Additional public discovery: [MCPTRY](https://mcptry.com/servers/au.com.gpsfinance/cashflo-ai) · [Awesome MCP Servers](https://mcpservers.org/servers/gpsfinance-com-au-cashflo-ai).

## Enquiries and support

Cashflo.AI provides financial information and modelling, not professional advice or guaranteed loan approval. An enquiry is sent only after explicit approval; the lender determines loan approval.

[Privacy](https://gpsfinance.com.au/cashflo-ai/privacy/) · [Terms](https://gpsfinance.com.au/cashflo-ai/terms/) · [Support](https://gpsfinance.com.au/cashflo-ai/support/)

## Licence and scope

This is the official public integration and documentation repository, not the source code of the hosted financial engine. The MIT licence covers only the integration files and documentation distributed in this repository, excluding third-party materials and brand trademarks. The Cashflo.AI service, proprietary financial intelligence, backend software and lender data are not licensed by this repository.
