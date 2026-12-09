---
title: list-maps
---

{/*
AI Attribution — Loren Data AI Use Policy §8.2
Tool: Claude Code (Anthropic)
2026-12-09: list-maps tool reference from mcp.ecgrid.io tools.json - Greg Kolinski
*/}

# list-maps

List the Simplify transformation maps the calling user can see. Use to answer "what maps do I have", or to find a map's id before asking what is linked inside it.

A map has no name: identify one by its description plus its source and destination document types. The EDI transaction-set number a user means by "my 850 map" is in `sourceDocTypeAlias` or `destDocTypeAlias`, so read those rather than guessing — the 850 may be either the map's input or its output.

Returns a page of map summaries plus `totalCount`/`totalPages`.

> ℹ️ **Interactive UI Component:** When the host renders this result in an interactive UI panel, the user already sees every row. Do NOT reproduce the data as a table or bullet list, even when answering a question about it — reply in prose only.

## Tool Name

`translation_map_list-maps`

## Auth Level Required

Simplify PAT (scoped to caller's connections) — token scope must include `MapRead`

## Parameters

| Parameter | Type | Required | Description |
|---|---|---|---|
| `request.page` | integer \| null | No | 1-based page number. Omit for the first page. |
| `request.pageSize` | integer \| null | No | Rows per page, 1-100. Omit for the Simplify default of 50. |
| `request.description` | string \| null | No | Return only maps whose description contains this text (case-insensitive). |
| `request.mapPack` | string \| null | No | Return only maps whose map-pack name contains this text (case-insensitive). |
| `request.sourceDocType` | string \| null | No | Return only maps whose source document type NAME contains this text. Matches the full name, not the short alias, so `Purchase Order` matches but `850` may not — prefer listing without filters and reading `sourceDocTypeAlias`. |
| `request.destDocType` | string \| null | No | Return only maps whose destination document type NAME contains this text. Same name-not-alias caveat. |
| `request.sortBy` | string \| null | No | Column to sort by — `Description`, `MapPack`, `SourceDocType`, or `DestDocType`. |
| `request.sortDesc` | boolean \| null | No | Sort descending when `true`. |

## Response

Returns a page of map summaries plus pagination totals.

```json
{
  "totalCount": 18,
  "totalPages": 1,
  "maps": [
    {
      "mapId": "m1b2c3d4-e5f6-7890-abcd-ef1234567890",
      "description": "850 to NetSuite SalesOrder",
      "mapPack": "Retail",
      "sourceDocType": "ANSI X12 850 Purchase Order",
      "sourceDocTypeAlias": "850",
      "destDocType": "NetSuite Sales Order",
      "destDocTypeAlias": "SalesOrder"
    }
  ]
}
```

## Response Fields

| Field | Type | Description |
|---|---|---|
| `totalCount` | integer | Total matching maps across all pages |
| `totalPages` | integer | Total pages at the requested page size |
| `maps` | array | Page of map summaries |
| `maps[].mapId` | string (GUID) | GUID id — pass to [list-map-links](./list-map-links.md) or [get-partner-map](./get-partner-map.md) |
| `maps[].description` | string | Map description |
| `maps[].mapPack` | string | Map-pack name the map belongs to |
| `maps[].sourceDocType` | string | Full source document type name |
| `maps[].sourceDocTypeAlias` | string | Short alias of the source document type (e.g. `850`) |
| `maps[].destDocType` | string | Full destination document type name |
| `maps[].destDocTypeAlias` | string | Short alias of the destination document type |

## Example Call

```json
{
  "jsonrpc": "2.0",
  "id": 1,
  "method": "tools/call",
  "params": {
    "name": "translation_map_list-maps",
    "arguments": {
      "request": {
        "description": "SalesOrder"
      }
    }
  }
}
```

## Example Prompts

- `What maps do I have?`
- `Find my 850 to NetSuite map`
- `Show me all my maps in the Retail map-pack`

## See Also

- [list-map-links](./list-map-links.md) — read what is mapped where inside one map
- [list-partner-maps](./list-partner-maps.md) — the maps used per trading partner
- [get-partner-map](./get-partner-map.md) — a map with a trading partner's rules overlay
