# Cashflo.AI MCP connector

Official lightweight CLI adapter for the hosted Cashflo.AI Australian finance MCP service. It supports mortgage and refinance modelling, business acquisition, equipment and commercial property finance, car and personal loans, novated leasing and authorised finance enquiries. The remote service performs all financial processing.

## Connect
Native Streamable HTTP is recommended when your assistant supports it: add the URL `https://cashfloai.gpsfinance.com.au/mcp` to your client's connector settings. For stdio-only MCP clients, this package runs the pinned open-source `mcp-remote` bridge against the same endpoint. It does not implement or duplicate the server tools.

After npm publication:
```json
{"mcpServers":{"cashflo-ai":{"command":"npx","args":["-y","cashflo-ai-mcp@1.1.0"]}}}
```
Generate native configuration with `npx cashflo-ai-mcp@1.1.0 --config vscode` (or `cursor` / `stdio`). Review and merge into existing settings; the CLI does not overwrite configuration files. Node.js 22+ required. No API key required for connection. Host-specific account entitlements may apply.

The adapter forwards MCP traffic to the hosted Cashflo.AI service through the third-party bridge and does not add a telemetry feature. Native HTTP is preferred for platform attribution; stdio wrappers may obscure the original host. Tool availability is discovered at runtime. No credit enquiry or application is submitted by installing the connector. Finance enquiries require explicit authorisation and lender approval is separate.

[Product](https://gpsfinance.com.au/cashflo-ai/) · [Developer documentation](https://gpsfinance.com.au/cashflo-ai/developers/) · [Privacy](https://gpsfinance.com.au/cashflo-ai/privacy/) · [Terms](https://gpsfinance.com.au/cashflo-ai/terms/) · [Support](https://gpsfinance.com.au/cashflo-ai/support/)

## Licence
MIT covers only this CLI and its distributed integration documentation. The hosted service, proprietary financial intelligence, lender policies, financial models, backend, trademarks and data are excluded. Third-party dependencies retain their own licences. No grant to the hosted software or financial data is made.
