# Numpay Payment Copilot

**Runnable developer demo · v0.1.0 · MIT**

A payment-intent parser and review UI. The user edits and confirms a sample; it never broadcasts a transaction.

![Demo screenshot](docs/screenshot.png)

## Run locally

Requires Node.js 22.12+ (Node 24 recommended). No production Numpay account is needed.

```bash
git clone https://github.com/NumPay-Payments/numpay-payment-copilot.git
cd numpay-payment-copilot
npm start
```

Open http://localhost:3000. Use `PORT=3001 npm start` to change the port.

## What you can try

- Parse email, international phone and wallet recipients.
- Reject ambiguous instructions and unsupported currencies.
- Edit amount and recipient before sample confirmation.
- Inspect the structured intent returned by the backend.

## Example

```text
Send $25.50 USDC to alex@example.com for lunch
```

## Validation

```bash
npm test
```

## Optional AI mode

The default engine is a local rule parser, clearly labeled in the UI. To use a real model, copy `.env.example` to `.env`, set `AI_API_KEY` and `AI_MODEL`, and optionally change `AI_API_URL` to a compatible HTTPS chat-completions endpoint. Restart the server. Inputs are sent to that provider only when model mode is configured. Model output is validated before review. No key is shipped to the browser. Model-provider billing may apply.

## Scope

This repository is an independent example, not a production Numpay integration or a claim that an experimental feature is live in the Numpay app. No production customer records are included. Review inputs before taking any financial action outside the demo.

## Contributing

See [CONTRIBUTING.md](CONTRIBUTING.md) and [SECURITY.md](SECURITY.md). [MIT licensed](LICENSE).
