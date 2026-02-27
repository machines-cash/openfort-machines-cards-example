# Openfort Wallets + Machines Cards Demo

Minimal reference app for teams using Openfort embedded wallets and adding Machines cards through `/partner/v1`.

## Introduction

This demo includes the full end-user flow:

- Sign in with Openfort email auth
- Create a Machines partner session
- Complete KYC + terms
- Create and manage virtual cards
- Add funds and submit withdrawals

## Deploy

Deploy to Vercel and configure environment variables in project settings.

[![Deploy with Vercel](https://vercel.com/button)](https://vercel.com/new/clone?repository-url=https%3A%2F%2Fgithub.com%2Fmachines-cash%2Fopenfort-machines-cards-example)

## Setup

1. Clone and install:

```bash
git clone https://github.com/machines-cash/openfort-machines-cards-example.git
cd openfort-machines-cards-example
npm install
```

2. Create local env file:

```bash
cp .env.example .env.local
```

3. Fill required variables:

- `NEXT_PUBLIC_OPENFORT_PUBLISHABLE_KEY`
- `NEXT_PUBLIC_OPENFORT_SHIELD_PUBLISHABLE_KEY`
- `MACHINES_PARTNER_BASE_URL`
- `MACHINES_PARTNER_API_KEY`

4. Run the app:

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Environment Reference

### Client

- `NEXT_PUBLIC_OPENFORT_PUBLISHABLE_KEY`
- `NEXT_PUBLIC_OPENFORT_SHIELD_PUBLISHABLE_KEY`
- `NEXT_PUBLIC_OPENFORT_POLICY_ID` (enables sponsored transactions)
- `NEXT_PUBLIC_OPENFORT_DEFAULT_CHAIN` (`base-sepolia` for sandbox, `base` for production)
- `NEXT_PUBLIC_WALLETCONNECT_PROJECT_ID` (optional)
- `NEXT_PUBLIC_EVM_RUSD_TOKEN` (sandbox default: Base Sepolia rUSD)
- `NEXT_PUBLIC_MACHINES_PARTNER_EXTERNAL_USER_PREFIX` (optional, defaults to `openfort-demo`)

### Server

- `MACHINES_PARTNER_BASE_URL`
- `MACHINES_PARTNER_API_KEY`
- `MACHINES_PARTNER_DEFAULT_SCOPES`
- `MACHINES_PARTNER_EXTERNAL_USER_PREFIX` (optional)
- `OPENFORT_SECRET_KEY`
- `OPENFORT_SHIELD_PUBLISHABLE_KEY`
- `OPENFORT_SHIELD_SECRET_KEY`
- `OPENFORT_SHIELD_ENCRYPTION_SHARE`

## Build and Tests

```bash
npm run build
npm test
```

## Security Notes

- Keep partner keys server-side only.
- Do not commit live keys.
- Validate in dev first, then production.
