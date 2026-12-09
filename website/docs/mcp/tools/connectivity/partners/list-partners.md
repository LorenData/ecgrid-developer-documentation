---
title: list-partners
---

{/*
AI Attribution — Loren Data AI Use Policy §8.2
Tool: Claude Code (Anthropic)
2026-07-06: list-partners tool reference - Greg Kolinski
2026-12-09: Lift missing semantics from tools.json spec (3-path routing matrix, asymmetric anchor, mailbox shortcut, known limitation, schema-required) - Greg Kolinski
*/}

# list-partners

List ECGrid interconnects (trading-partner relationships), scoped to what the caller's APIKey can see. Use for discovery: browsing partners on a network, finding all pending or suspended interconnects, listing every partner of one mailbox, or pulling every interconnect between two specific ECGrid IDs. To list the trading partners of a mailbox, call this tool with `mailboxId` set to that mailbox ID — it returns every interconnect for the mailbox in a single call. Omitting all filters returns every visible interconnect. This tool deliberately bypasses the response cache so results always reflect current state.

> ℹ️ **Interactive UI Component:** This tool renders a visual widget in Claude Desktop and Claude.ai alongside the AI's response.

## Tool Name

`connectivity_partner_list-partners`

## Auth Level Required

Any (scoped to caller's APIKey)

## Routing matrix

This tool maps to three distinct backend SOAP calls depending on which fields are supplied. Picking the wrong combination silently changes the result — understanding the routing is essential to getting correct output.

| Path | Backend call | Triggered when | Notes |
|---|---|---|---|
| **PATH A** | `InterconnectListByECGridIDAsync` | BOTH `ecgridId1` AND `ecgridId2` are concrete IDs AND `status` is omitted or `NoStatusChange` | Returns ALL partnerships between those two IDs regardless of status. `status` is silently ignored by this SOAP method — do NOT rely on a status filter on PATH A. |
| **PATH B** | `InterconnectListByStatus[Ex]` | `status` is a real value (not `NoStatusChange`) AND `ecgridId1` is a concrete ID (>= 1) | The tool suppresses `ecgridId2` from the backend request so the status branch is used; `ecgridId1` becomes the anchor passed to the SOAP call. If `ecgridId2` is also concrete, a client-side post-filter checks both TP1 and TP2 sides. This path correctly returns Terminated-status records. Adding `networkId` / `mailboxId` scopes to `InterconnectListByStatusEx`. |
| **PATH C** | `InterconnectListByStatus[Ex]` | Both ECGrid IDs are absent / `-1`, regardless of status | Returns all visible interconnects with the given status. `NoStatusChange` (or omitting `status`) returns every interconnect regardless of status. Adding `networkId` / `mailboxId` scopes to `InterconnectListByStatusEx`. |

### Choosing the right call

- All partnerships between two specific IDs, any status → `ecgridId1` + `ecgridId2`, omit `status` (PATH A).
- All partnerships for one ID (your own ECGrid ID), any status → `ecgridId1` only, omit `status` (PATH C with ECGridID anchor).
- All partnerships for any ECGrid ID (reliable) → set `mailboxId` to the owning mailbox, omit ECGrid-ID fields (PATH C via StatusEx).
- Partnerships for one ID filtered by status → `ecgridId1` + explicit `status`, omit `ecgridId2` (PATH B).
- Partnerships between two IDs filtered by status → `ecgridId1` + `ecgridId2` + explicit `status` (PATH B with post-filter).
- All pending/active/etc. across a mailbox → `mailboxId` + `status` (PATH C via StatusEx).
- All interconnects visible to the API key → omit everything (PATH C, `NoStatusChange` default).

> ⚠️ **KNOWN LIMITATION — single-ID anchor:** When a single `ecgridId1` anchor is supplied (without a pair), the underlying SOAP call only indexes IDs belonging to the calling account. Externally-owned ECGrid IDs used as anchors may return `count: 0` even when real partnerships exist. The same limitation applies in PATH B. `mailboxId` scoping (PATH C via StatusEx) is authoritative and does NOT have this restriction — prefer it when possible. Additionally on PATH A, ECGridOS may exclude partnerships where the anchor ID (`ecgridId1`) has a Terminated status; if you need Terminated-status records for a specific ID, use PATH B instead.

> ⚠️ **ASYMMETRIC ANCHOR:** `ecgridId1` is the anchor in all paths. Placing your target ID only in `ecgridId2` does NOT work — it must go in `ecgridId1`. Use `-1` on the OTHER side to mean "any partner".

> 📝 **MAILBOX SHORTCUT:** To list all trading partners of a mailbox, set `mailboxId` and omit the ECGrid-ID fields. A concrete `mailboxId` without `networkId` resolves the owning network automatically; a `mailboxId` that matches no mailbox surfaces as NOT_FOUND.

## Parameters

All six properties listed below are schema-required — the key MUST appear in the JSON payload — but each accepts `null` to opt out of that filter. Calling with every field set to `null` returns every interconnect visible to the APIKey.

| Parameter | Type | Required | Description |
|---|---|---|---|
| `request.ecgridId1` | integer \| null | Yes | ECGrid ID #1 in an interconnect pair filter — the ANCHOR side. The backend routes on `ecgridId1` as the anchor: if you want to filter by one specific ECGrid ID it MUST go here, not in `ecgridId2`. Pass `null` to skip this filter — do NOT send `-1` as a value. Supply a concrete (>= 1) value to activate pair filtering; set `ecgridId2` to `-1` or `null` to mean "any partner". |
| `request.ecgridId2` | integer \| null | Yes | ECGrid ID #2 in an interconnect pair filter — the SECONDARY side only. A concrete value here is only meaningful when `ecgridId1` is also concrete (filtering for the exact pair). Pass `null` to skip this filter. Set to `-1` to mean "any" on this side when `ecgridId1` holds the anchor ID. |
| `request.status` | string \| null | Yes | Filter by interconnect status. Pass `null` to skip this filter (treated as `NoStatusChange` — list every visible interconnect regardless of status). Allowed values: `Pending`, `Completed`, `Canceled`, `Delayed`, `Problem`, `AuthorizationRequired`, `NoStatusChange`. Unknown values are rejected as VALIDATION_ERROR. Routing impact: see Routing matrix above. |
| `request.networkId` | integer \| null | Yes | Restrict results to one ECGrid network. Pass `null` to skip this filter. Sentinel: `-1` = any network. Only meaningful when combined with `status`; ignored otherwise. |
| `request.mailboxId` | integer \| null | Yes | Restrict results to one mailbox. Pass `null` to skip this filter. A concrete value (>= 1) works without `networkId` — the tool resolves the owning network automatically. Sentinels: `-1` = any mailbox, `0` = the network's root mailbox. The `-1` / `0` sentinels still require `networkId` to be meaningful. A `mailboxId` matching no mailbox surfaces as NOT_FOUND. |
| `request.maxDays` | integer \| null | Yes | Traffic-recency window in days. Pass `null` to skip this filter — the tool sends `-1` (no limit), NOT the backend's built-in 30-day default, so a bare call also surfaces older / idle interconnects. A positive N looks back N days and returns only interconnects with traffic within that window. Only meaningful when combined with `status`. |

## Response

Returns a count and array of interconnect records. Each record has the same shape as `connectivity_partner_get-partner-by-id`. An empty `partners` array with `count = 0` is a successful outcome, not an error.

```json
{
  "count": 2,
  "partners": [
    {
      "interconnectId": 12345,
      "uniqueId": "abc123def456",
      "created": "2024-01-15T10:30:00Z",
      "modified": "2024-06-01T08:00:00Z",
      "activated": "2024-01-20T09:00:00Z",
      "completed": "2024-01-20T09:15:00Z",
      "canceled": null,
      "delayed": null,
      "lastTraffic": "2026-07-05T14:22:00Z",
      "status": "Completed",
      "contactName": "Jane Smith",
      "contactEmail": "jane.smith@acme.example.com",
      "reference1": "PO-2024-001",
      "reference2": null,
      "as2Id1": "ACME-AS2",
      "as2Id2": "BETA-AS2",
      "tp1": {
        "ecgridId": 6928311,
        "qualifier": "ZZ",
        "id": "ACMECORP",
        "networkId": 7,
        "networkName": "Loren Data Corp",
        "mailboxId": 142,
        "mailboxName": "acme-prod@example.com",
        "description": "ACME Corporation Production",
        "useType": "Production"
      },
      "tp2": {
        "ecgridId": 7100042,
        "qualifier": "ZZ",
        "id": "BETACORP",
        "networkId": 7,
        "networkName": "Loren Data Corp",
        "mailboxId": 200,
        "mailboxName": "beta-prod@example.com",
        "description": "Beta Corporation Production",
        "useType": "Production"
      },
      "requestor": { "userId": 1001, "loginName": "jane.smith@acme.example.com" },
      "contact": { "userId": 1002, "loginName": "support@lorendata.com" },
      "netOps": { "userId": 1003, "loginName": "netops@lorendata.com" }
    }
  ]
}
```

## Response Fields

| Field | Type | Description |
|---|---|---|
| `count` | integer | Number of interconnect records returned |
| `partners` | array | Array of interconnect records (may be empty) |
| `partners[].interconnectId` | integer | The numeric interconnect ID (primary key) |
| `partners[].status` | string | Lifecycle status — Pending, Completed, Canceled, Delayed, Problem, or AuthorizationRequired |
| `partners[].created` | string | ISO 8601 timestamp — when the interconnect was created |
| `partners[].lastTraffic` | string \| null | ISO 8601 timestamp — most recent EDI traffic across this relationship |
| `partners[].tp1` | object | TP1 ECGrid ID summary — network, mailbox, qualifier/id, description, useType |
| `partners[].tp2` | object | TP2 ECGrid ID summary — same shape as `tp1` |
| `partners[].contactName` | string \| null | Human-readable name of the partner-side contact |
| `partners[].contactEmail` | string \| null | Email address of the partner-side contact |
| `partners[].as2Id1` | string \| null | AS2 identifier for the TP1 side |
| `partners[].as2Id2` | string \| null | AS2 identifier for the TP2 side |

See [get-partner-by-id](./get-partner-by-id.md) for the complete field list on each record.

## UI Component

When this tool is called from Claude Desktop or Claude.ai, the response includes a visual widget rendered from `ui://partner/list.html` displaying the interconnect list alongside the AI's text response.

## Example Call

```json
{
  "jsonrpc": "2.0",
  "id": 1,
  "method": "tools/call",
  "params": {
    "name": "connectivity_partner_list-partners",
    "arguments": {
      "request": {
        "mailboxId": 142,
        "status": "Completed"
      }
    }
  }
}
```

## Example Prompts

- `List all trading partners for mailbox 142`
- `Show partners with Problem status on network 7`
- `List active partners from the last 30 days`

## See Also

- [get-partner-by-id](./get-partner-by-id.md) — look up a single interconnect by ID (cached, faster)
- [check-partner-config](./check-partner-config.md) — health-check a specific partner's configuration
- [get-partner-document-counts](./get-partner-document-counts.md) — view EDI document volume for a trading partner
