---
title: list-partner-maps
---

{/*
AI Attribution — Loren Data AI Use Policy §8.2
Tool: Claude Code (Anthropic)
2026-12-09: list-partner-maps tool reference from mcp.ecgrid.io tools.json - Greg Kolinski
*/}

# list-partner-maps

List the maps used when trading with each of the caller's trading partners: the maps the partner provides plus the calling account's own variants for that partner. Use to answer "which maps do I have for partner X", "does this partner have an 850 map", or "which partners have no maps yet".

Each map carries `origin`: `TradingPartner` when the partner provides it, `Account` when it is the calling account's own variant. Paging is over trading partners (default 10, at most 25 per page), not over maps, and a partner with no maps is kept with an empty list so the totals stay honest. Filter with `partnerName`.

## Tool Name

`translation_map_list-partner-maps`

## Auth Level Required

Simplify PAT (scoped to caller's connections) — token scope must include `MapRead` AND `PartnerLinkRead`. A token with only `MapRead` sees this tool but is refused with a permission error naming `PartnerLinkRead`.

## Parameters

| Parameter | Type | Required | Description |
|---|---|---|---|
| `request.partnerName` | string \| null | No | Return only the trading partners whose name or integration key contains this text (case-insensitive). |
| `request.page` | integer \| null | No | 1-based page number over trading partners. Omit for the first page. |
| `request.pageSize` | integer \| null | No | Trading partners per page, 1-25. Omit for the default of 10. |

## Response

Returns a page of trading partners, each with the maps used for that partner.

```json
{
  "totalCount": 12,
  "totalPages": 2,
  "partners": [
    {
      "partnerLinkId": "p1b2c3d4-e5f6-7890-abcd-ef1234567890",
      "partnerName": "ACME Co.",
      "maps": [
        {
          "mapId": "m1b2c3d4-e5f6-7890-abcd-ef1234567890",
          "description": "850 to NetSuite SalesOrder",
          "sourceDocTypeAlias": "850",
          "destDocTypeAlias": "SalesOrder",
          "origin": "TradingPartner"
        }
      ]
    },
    {
      "partnerLinkId": "p2b2c3d4-e5f6-7890-abcd-ef1234567890",
      "partnerName": "Globex Corp.",
      "maps": []
    }
  ]
}
```

## Response Fields

| Field | Type | Description |
|---|---|---|
| `totalCount` | integer | Total matching trading partners across all pages |
| `totalPages` | integer | Total pages at the requested page size |
| `partners` | array | Page of trading partners |
| `partners[].partnerLinkId` | string (GUID) | GUID id of the trading-partner link — pass to [get-partner-map](./get-partner-map.md) |
| `partners[].partnerName` | string | Trading partner name |
| `partners[].maps` | array | Maps used with this partner, possibly empty |
| `partners[].maps[].mapId` | string (GUID) | GUID id of the map |
| `partners[].maps[].description` | string | Map description |
| `partners[].maps[].sourceDocTypeAlias` | string | Short alias of the source document type |
| `partners[].maps[].destDocTypeAlias` | string | Short alias of the destination document type |
| `partners[].maps[].origin` | string | `TradingPartner` (the partner provides it) or `Account` (the caller's own variant) |

## Example Call

```json
{
  "jsonrpc": "2.0",
  "id": 1,
  "method": "tools/call",
  "params": {
    "name": "translation_map_list-partner-maps",
    "arguments": {
      "request": {
        "partnerName": "ACME"
      }
    }
  }
}
```

## Example Prompts

- `Which maps do I have for ACME Co.?`
- `Does Globex Corp. have an 850 map?`
- `Which trading partners have no maps yet?`

## See Also

- [get-partner-map](./get-partner-map.md) — field-level detail of one partner's map
- [list-trading-partners](../partner/list-trading-partners.md) — just the partners, with EDI ids
- [list-maps](./list-maps.md) — all maps the caller can see, without the partner overlay
