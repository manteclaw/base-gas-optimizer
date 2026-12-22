# Base L2 Gas Optimizer

**Monitor and optimize Base L2 gas prices.**

Check current gas fees on Base L2, analyze historical patterns, and recommend optimal transaction timing. Save up to 70% on gas by waiting for the right moment.

## Usage

```yaml
- uses: manteclaw/base-gas-optimizer@v1
  with:
    alchemy_api_key: ${{ secrets.ALCHEMY_API_KEY }}
    max_gas_gwei: 5
    target_gas_gwei: 1.5
    action: 'recommend'
```

Or wait for cheap gas:

```yaml
- uses: manteclaw/base-gas-optimizer@v1
  with:
    alchemy_api_key: ${{ secrets.ALCHEMY_API_KEY }}
    target_gas_gwei: 1.0
    action: 'wait'
    wait_timeout_minutes: 120
```

## Inputs

| Input | Required | Default | Description |
|-------|----------|---------|-------------|
| `alchemy_api_key` | ✅ | — | Alchemy API key |
| `max_gas_gwei` | ❌ | `5` | Max acceptable gas |
| `target_gas_gwei` | ❌ | `1.5` | Target gas price |
| `check_history_hours` | ❌ | `24` | History to analyze |
| `action` | ❌ | `recommend` | check/wait/recommend |
| `wait_timeout_minutes` | ❌ | `60` | Max wait time |
| `discord_webhook` | ❌ | — | Alert webhook |

## Outputs

| Output | Description |
|--------|-------------|
| `current_gas_gwei` | Current base fee |
| `recommended_gas_gwei` | Suggested gas |
| `optimal_time` | Best time to transact |
| `savings_percent` | Savings vs current |
| `should_wait` | Wait or go now |

## Pricing

**Free** on GitHub Marketplace.

---
<!-- manteclaw-funnel -->
**More from Manteclaw:** free MCP server with 100 tools (no API key) — add `https://manteclaw-mcp-lite.fly.dev/mcp` to your MCP client. Paid per-call x402 APIs (signed receipts, five chains): https://manteclaw-x402.fly.dev/ · Offline dev-tool bundles: [Ethereum Protocol Toolkit](https://payhip.com/b/K2cGD) and more at https://payhip.com/Manteclaw
