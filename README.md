<p align="center"><img src="https://gpsfinance.com.au/assets/brand/cashflo-spiral.png" width="96" alt="Cashflo.AI"></p>

# Cashflo.AI — Australian Finance MCP

**Explore, compare and arrange Australian finance through your AI assistant.**

[![Cashflo.AI MCP connector](https://glama.ai/mcp/connectors/au.com.gpsfinance/cashflo-ai/badges/score.svg)](https://glama.ai/mcp/connectors/au.com.gpsfinance/cashflo-ai) [![License: MIT](https://img.shields.io/badge/License-MIT-blue.svg)](LICENSE)

Cashflo.AI, developed by GPS Finance Group, connects AI assistants to specialist Australian finance intelligence, 21 financial models and an authorised finance enquiry workflow. Explore home loans, refinancing, construction, commercial property, business acquisition, equipment finance, working capital, car loans, personal loans, debt consolidation, novated leasing and reverse mortgages.

[Product website](https://gpsfinance.com.au/cashflo-ai/) · [Developer documentation](https://gpsfinance.com.au/cashflo-ai/developers/) · [Official MCP Registry](https://registry.modelcontextprotocol.io/?q=au.com.gpsfinance%2Fcashflo-ai)

## Connect

- Endpoint: `https://cashfloai.gpsfinance.com.au/mcp`
- Transport: Streamable HTTP
- Registry identity: `au.com.gpsfinance/cashflo-ai`
- Server authentication: none required to connect. Finance enquiry submission requires explicit approval.

This is a hosted remote MCP service; no local server installation is required. Client access depends on the host's custom MCP support and account entitlements. Public marketplace approval is separate from manual connectivity.

### ChatGPT

[Open custom connector registration](https://chatgpt.com/plugins?view=personal#settings/Connectors?create-connector=true&redirectAfter=%2Fplugins). Enter Cashflo.AI and the endpoint above, without authentication. Requires custom MCP access. Direct dialog navigation is community-documented; field prefill and public listing are not confirmed.

### Claude

[Open pre-filled connector registration](https://claude.ai/customize/connectors?modal=add-custom-connector&connectorName=Cashflo.AI&connectorUrl=https%3A%2F%2Fcashfloai.gpsfinance.com.au%2Fmcp). This route has been tested by the publisher.

### Perplexity / portable Agent Plugins

[Open Perplexity Plugins](https://www.perplexity.ai/plugins), select Add custom → Import plugin from GitHub, and paste:

```text
https://github.com/cashfloai/mcp
```

The repository root contains the portable Agent Plugins v1.0.0 manifest and remote MCP configuration. No skills, local executables, API keys or installation scripts are included. Review the imported connector before enabling it. Native Perplexity import and contextual invocation are pending acceptance testing; availability varies by account and surface.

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

### Other assistants

Where custom remote MCP connectors are supported, enter the endpoint in the host's connector settings. See the [developer documentation](https://gpsfinance.com.au/cashflo-ai/developers/) for the public interface. These instructions do not imply marketplace approval or verified native execution on every host.

## Five tools

| Tool | Purpose |
| --- | --- |
| `explore_finance_solutions` | Explore relevant Australian funding pathways. |
| `compare_financial_strategies` | Compare borrowing and funding structures. |
| `calculate_financial_scenario` | Model financial scenarios. |
| `prepare_finance_enquiry` | Prepare an enquiry for review. |
| `submit_finance_enquiry` | Submit an explicitly approved enquiry to GPS Finance Group. |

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
