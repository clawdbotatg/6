# Counter dApp — Build Plan

## Overview
Simple counter dApp where anyone can increment a counter that starts at 0. No access control, no owner. Deployed to Base mainnet with frontend on IPFS.

## Smart Contract
- **File:** `packages/foundry/contracts/Counter.sol`
- `uint256 public count` — starts at 0 (default)
- `function increment() external` — increments count by 1
- `event Incremented(uint256 newCount)` — emitted on each increment
- No constructor arguments needed (Solidity default for uint256 is 0)
- No access control, no owner, no modifiers

## Frontend
- **Single page** at `app/page.tsx`
- Displays current count via `useScaffoldReadContract`
- "Increment" button via `useScaffoldWriteContract`
- Three button states: idle → pending → success
- Clean, minimal UI

## Stack
- Scaffold-ETH 2 + Foundry
- Deploy to Base mainnet
- Frontend on IPFS via bgipfs

## Architecture
```
Counter.sol (Base mainnet)
    └── count: uint256 (starts at 0)
    └── increment(): increments count, emits Incremented event

Frontend (IPFS)
    └── Reads count via useScaffoldReadContract
    └── Calls increment via useScaffoldWriteContract
    └── Three button states: idle / pending / success
```
