# GridHub MCP Server

Live and historical electricity market data, golf weather and sanctions screening for AI agents, over the [Model Context Protocol](https://modelcontextprotocol.io).

**Endpoint:** `https://api.grid-hub.app/mcp` — hosted, Streamable HTTP, stateless. Nothing to install.

**Electricity:** 25 grid zones — US ISOs (CAISO, ERCOT, PJM, MISO, NYISO, ISO-NE, SPP), 12 European bidding zones, Great Britain, and the five Australian NEM regions — normalised into one JSON schema. Sourced from EIA, ENTSO-E, NESO, Elexon and AEMO; every response carries its licence and attribution.

**Golf weather:** 114 famous courses worldwide, with hourly forecasts, a 0-100 playability score and the best four hours to play each day. Sourced from MET Norway (CC BY 4.0), with gusts, thunder chance and alerts from the US National Weather Service for US courses.

**Sanctions screening:** one name against the US (OFAC), UK and EU lists. Finds spelling variants, aliases and other scripts, and says when each list was last checked. It is an aid, not a legal decision: a possible match needs a check by a person, and no match does not clear anyone. The EU list covers asset freezes only. Searched names are not stored. [What it finds and what it cannot do](https://grid-hub.app/compliance).

## Tools

| Tool | What it returns |
|---|---|
| `get_zone_brief` | Current price / demand (and carbon intensity for GB) ranked against the zone's own last 30 days (percentile, vs-median, min/max), 24h trend, generation mix (GB, US-CAISO), and a one-sentence summary. Best for "is electricity cheap or clean in X right now?" |
| `find_cheapest_hours` | Price now, when it changes, and the cheapest window of N hours ahead, for 12 European zones. Best for "when should I charge the car?" |
| `get_latest` | Price now (`price_now`, European zones) and the most recent value of every metric one zone publishes, with unit and timestamp |
| `get_history` | Time series for one metric over a start/end window (up to 31 days per call) |
| `get_map_snapshot` | Headline values for all 25 zones at once, with `price_now` for European zones — compare or rank zones |
| `list_zones` | Zone ids, names, sources, currencies, licences (free) |
| `get_status` | Ingestion freshness per source and zone (free) |
| `get_golf_weather` | Forecast for one course: now, hourly, about 9 days ahead, best 4-hour tee window per day, score with reasons |
| `find_best_golf_weather` | Courses ranked by playing weather for one date; filter by region or country |
| `list_golf_courses` | Course ids, names and positions (free) |
| `screen_sanctions` | Possible matches for a person, company, ship or aircraft on three sanctions lists, with score, list reference, programs and birth years |

A positive `interchange` value means power flowing **out** of the zone you asked about. `lightning: "unknown"` means the source has no thunder data for that course. It does not mean safe.

## Access

No signup needed to start:

1. **Samples** — connect with no credentials. Tools return a few real values, at least 24 hours old, so you can see the format. The sanctions tool returns a fixed example. Results are clearly marked.
2. **Free trial key** — 100 calls in total; a sanctions check takes 10. Instant email signup at [grid-hub.app/developers](https://grid-hub.app/developers#free-key), or `POST https://api.grid-hub.app/v1/keys/signup` with `{"email": "..."}`. Send as `Authorization: Bearer <ghk_key>`.
3. **x402 pay-per-call** — USDC on Base, $0.001–$0.003 per call, via the `X-PAYMENT` header. See [the x402 flow](https://grid-hub.app/developers).

## Setup

**Claude Code**
```bash
claude mcp add --transport http gridhub https://api.grid-hub.app/mcp \
  --header "Authorization: Bearer YOUR_KEY"
```

**Cursor** (`.cursor/mcp.json`)
```json
{
  "mcpServers": {
    "gridhub": {
      "url": "https://api.grid-hub.app/mcp",
      "headers": { "Authorization": "Bearer YOUR_KEY" }
    }
  }
}
```

**VS Code** (`.vscode/mcp.json`)
```json
{
  "inputs": [
    { "type": "promptString", "id": "gridhub-key", "description": "GridHub key", "password": true }
  ],
  "servers": {
    "gridhub": {
      "type": "http",
      "url": "https://api.grid-hub.app/mcp",
      "headers": { "Authorization": "Bearer ${input:gridhub-key}" }
    }
  }
}
```

**Claude on the web and desktop** — add `https://api.grid-hub.app/mcp` as a custom connector. If your account shows **Request headers**, put the key there. If not, use sample mode, or pass the key as the optional `api_key` tool argument.

More detail: [step-by-step guide for each app](https://grid-hub.app/blog/connect-ai-assistant-live-data).

**Local stdio bridge** — for clients that only support local (stdio) servers. It proxies to the hosted endpoint via `mcp-remote`; nothing runs locally except the bridge.
```json
{
  "mcpServers": {
    "gridhub": {
      "command": "npx",
      "args": ["-y", "github:GridHub-APIs/gridhub-mcp"],
      "env": { "GRIDHUB_API_KEY": "YOUR_KEY" }
    }
  }
}
```
Or with Docker: `docker build -t gridhub-mcp . && docker run -i -e GRIDHUB_API_KEY=YOUR_KEY gridhub-mcp`. Omit the key for sample mode.

**Any client, no key** — omit the header. You'll get sample-mode data and a note on how to upgrade.

## Protocol

- Streamable HTTP, stateless: one JSON-RPC message per POST, JSON response. No sessions, no SSE.
- Speaks MCP `2026-07-28` (header-mirrored requests, no handshake) and `2025-03-26` through `2025-11-25` (`initialize` handshake).
- Tool results include `structuredContent` alongside the text block.
- Rate limits and quotas are those of the underlying [REST API](https://api.grid-hub.app/llms.txt); the MCP layer adds none of its own.

## Related

- REST API docs: https://grid-hub.app/developers
- OpenAPI: https://api.grid-hub.app/openapi.json
- `llms.txt`: https://api.grid-hub.app/llms.txt
- Official MCP Registry entry: `app.grid-hub/gridhub`

## License

The code in this repository is MIT licensed. Data returned by the service is subject to each source's licence, stated in every response (`license` and `attribution` fields).
