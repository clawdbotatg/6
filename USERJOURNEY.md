# Counter dApp — User Journey

## Happy Path

1. **User opens the app** → sees the current count displayed prominently (starts at 0)
2. **User connects wallet** via RainbowKit button in the header
3. **User is on wrong network** → app shows "Switch to Base" button
4. **User clicks "Switch to Base"** → wallet prompts network switch → UI updates
5. **User clicks "Increment"** → button shows "Incrementing..." with spinner, disabled
6. **Wallet popup appears** → user confirms transaction
7. **Transaction pending** → button remains disabled with pending state
8. **Transaction confirmed** → button briefly shows "✓ Done!" then returns to "Increment"
9. **Count updates** → displayed count increments by 1

## Edge Cases

### No Wallet
- User sees the count (read-only, no wallet needed)
- "Increment" button shows "Connect Wallet" or is disabled with tooltip

### User Rejects Transaction
- Wallet popup appears → user clicks "Reject"
- Button returns to idle "Increment" state
- No error toast needed (user intentionally cancelled)

### Insufficient Gas
- Transaction fails with insufficient funds
- Error message shown: "Not enough ETH for gas"
- Button returns to idle state

### Network Issues
- RPC call fails → count shows loading/error state
- Transaction fails → error shown, button returns to idle
