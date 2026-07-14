# Ethereum Contracts

Hardhat + TypeScript project with `SimpleRegistry` — a sample contract that emits `ValueSet` / `ValueCleared` for the backend event listener and indexer.

## Setup

```bash
npm install
cp .env.example .env   # fill for Sepolia only
```

## Commands

```bash
npm run compile
npm test
npm run node                 # local chain on :8545
npm run deploy:local         # deploy to localhost (run node first)
npm run deploy:sepolia
```

## ABI export

`scripts/deploy.ts` writes `exports/SimpleRegistry.json` with `{ address, abi, chainId }`.

Copy into:

- Backend: `CONTRACT_ADDRESS` (+ paste ABI into `backend/libs/common/src/abis/SimpleRegistry.json` if needed)
- Frontend: `VITE_CONTRACT_ADDRESS`

## Separate git remote

This folder is its own git repository:

```bash
git remote add origin <your-contracts-repo-url>
git push -u origin main
```
