---
title: list-map-links
---

{/*
AI Attribution — Loren Data AI Use Policy §8.2
Tool: Claude Code (Anthropic)
2026-12-09: list-map-links tool reference from mcp.ecgrid.io tools.json - Greg Kolinski
*/}

# list-map-links

Show what is mapped to or from the elements of one Simplify map. Use to answer "what is linked to BEG02 in my 850 map", "where does this field come from", or "which elements are not mapped yet".

Get the `mapId` from [list-maps](./list-maps.md) first. Narrow with `element` — it matches the destination element name, the destination path, and the source path, so it finds the element whichever side of the map it sits on. By default only elements that have something mapped to them are returned; pass `linkedOnly: false` to also see unmapped destination elements.

Results come back in document order. Paging is applied by this server rather than by Simplify, and every page re-reads the whole map, so prefer narrowing with `element` over walking pages.

> ℹ️ **Interactive UI Component:** When the host renders this result in an interactive UI panel, the user already sees every row. Do NOT reproduce the data as a table or bullet list, even when answering a question about it — reply in prose only.

## Tool Name

`translation_map_list-map-links`

## Auth Level Required

Simplify PAT (scoped to caller's connections) — token scope must include `MapRead`

## Parameters

| Parameter | Type | Required | Description |
|---|---|---|---|
| `request.mapId` | string (GUID) | Yes | GUID id of the map to read, as returned by [list-maps](./list-maps.md). |
| `request.element` | string \| null | No | Return only links whose destination element name, destination path, or SOURCE path contains this text (case-insensitive). Matching the source side too is deliberate: the tree is built over the map's DESTINATION structure, so an element name like `BEG02` appears in the source path instead whenever that document is the map's input. |
| `request.linkedOnly` | boolean | No | When `true` (the default), return only elements that actually have something mapped. Set `false` to also list destination elements with nothing feeding them — useful for finding gaps, but a full document structure is hundreds of elements. |
| `request.page` | integer \| null | No | 1-based page number. Omit for the first page. |
| `request.pageSize` | integer \| null | No | Rows per page, 1-100. Omit for the default of 50. |

## Response

Returns a page of field links in document order plus pagination totals.

```json
{
  "totalCount": 180,
  "totalPages": 4,
  "links": [
    {
      "destElementName": "BEG02",
      "destPath": "Header.BEG.BEG02",
      "sourcePath": "Order.Header.PurchaseOrderType",
      "linked": true
    },
    {
      "destElementName": "BEG03",
      "destPath": "Header.BEG.BEG03",
      "sourcePath": null,
      "linked": false
    }
  ]
}
```

## Response Fields

| Field | Type | Description |
|---|---|---|
| `totalCount` | integer | Total matching links across all pages |
| `totalPages` | integer | Total pages at the requested page size |
| `links` | array | Page of field links in document order |
| `links[].destElementName` | string | Destination element name |
| `links[].destPath` | string | Full path to the destination element |
| `links[].sourcePath` | string \| null | Path to the source value, when linked |
| `links[].linked` | boolean | `true` when the destination has something feeding it |

## Example Call

```json
{
  "jsonrpc": "2.0",
  "id": 1,
  "method": "tools/call",
  "params": {
    "name": "translation_map_list-map-links",
    "arguments": {
      "request": {
        "mapId": "m1b2c3d4-e5f6-7890-abcd-ef1234567890",
        "element": "BEG02"
      }
    }
  }
}
```

## Example Prompts

- `What is linked to BEG02 in my 850 map?`
- `Where does the ship-to name come from in this map?`
- `Which elements are not mapped yet in this map?`

## See Also

- [list-maps](./list-maps.md) — find the map id
- [get-partner-map](./get-partner-map.md) — the same view with a trading partner's overlay and rules
