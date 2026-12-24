# Security reporting

Report suspected vulnerabilities privately through https://gpsfinance.com.au/cashflo-ai/support/ or kk@gpsfinance.com.au. Do not post credentials, personal financial information or live enquiry details in public GitHub issues.

## Integration security

The public integration repository contains configuration, documentation and an optional npm stdio adapter. It does not contain lender policies, private financial intelligence or service credentials. The adapter pins its transport dependency, uses the fixed HTTPS endpoint and has no install hooks or embedded secrets. Prefer native Streamable HTTP when supported. Never include real customer records, account credentials, private enquiry links or identifiers in public reports. A finance enquiry requires explicit first-party review and authorisation. See [privacy](https://gpsfinance.com.au/cashflo-ai/privacy/) and [support](https://gpsfinance.com.au/cashflo-ai/support/).
