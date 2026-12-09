---
title: list-lookup-values
---

{/*
AI Attribution — Loren Data AI Use Policy §8.2
Tool: Claude Code (Anthropic)
2026-12-09: list-lookup-values tool reference from mcp.ecgrid.io tools.json - Greg Kolinski
*/}

# list-lookup-values

Read the entries inside one Simplify lookup table. Use to answer "what does this table translate X into", or to check whether a particular code is cross-referenced at all.

Needs the table's GUID id, which comes from [list-lookup-tables](./list-lookup-tables.md) — call that first when the user names a table instead of giving an id. Each entry pairs a key (`name`) with the result it maps to (`value`); the `contains` filter matches either side, because the backend offers no way to search just one.

Returns a page of entries plus `totalCount`/`totalPages`; a table the caller may not see comes back empty rather than as an error, so an empty result does not prove the table is empty.

> ℹ️ **Interactive UI Component:** When the host renders this result in an interactive UI panel, the user already sees every row. Do NOT reproduce the data as a table or bullet list, even when answering a question about it — reply in prose only.

## Tool Name

`translation_lookup-table_list-lookup-values`

## Auth Level Required

Simplify PAT (scoped to caller's connections) — token scope must include `LookupTableRead`

## Parameters

| Parameter | Type | Required | Description |
|---|---|---|---|
| `request.lookupTableId` | string (GUID) | Yes | GUID id of the lookup table to read, as returned by [list-lookup-tables](./list-lookup-tables.md). |
| `request.contains` | string \| null | No | Return only entries whose KEY or VALUE contains this text (case-insensitive). One parameter covers both sides on purpose — the backend matches either, and there is no way to search only one. |
| `request.page` | integer \| null | No | 1-based page number. Omit for the first page. |
| `request.pageSize` | integer \| null | No | Rows per page, 1-100. Omit for the default of 50. |
| `request.sortBy` | string \| null | No | Column to sort by — `Name` (the key) or `Value`. Omit to let the backend order by its own key. |
| `request.sortDesc` | boolean \| null | No | Sort descending instead of ascending. Only read when `sortBy` is set. |

## Response

Returns a page of key/value entries plus pagination totals.

```json
{
  "totalCount": 1250,
  "totalPages": 25,
  "entries": [
    {
      "name": "ACME-123",
      "value": "SKU-POLO-M-BLU",
      "description": null
    },
    {
      "name": "ACME-124",
      "value": "SKU-POLO-M-RED",
      "description": null
    }
  ]
}
```

## Response Fields

| Field | Type | Description |
|---|---|---|
| `totalCount` | integer | Total matching entries across all pages |
| `totalPages` | integer | Total pages at the requested page size |
| `entries` | array | Page of lookup entries |
| `entries[].name` | string | The key — what a map matches on |
| `entries[].value` | string | The result — what the map substitutes in |
| `entries[].description` | string \| null | Free-text note on the entry, when present |

## Example Call

```json
{
  "jsonrpc": "2.0",
  "id": 1,
  "method": "tools/call",
  "params": {
    "name": "translation_lookup-table_list-lookup-values",
    "arguments": {
      "request": {
        "lookupTableId": "7d8e9f0a-1b2c-3d4e-5f67-890123456789",
        "contains": "ACME"
      }
    }
  }
}
```

## Example Prompts

- `What does my Partner SKU table translate ACME-123 into?`
- `Does the Ship-via Codes table have an entry for UPS?`
- `Show me the entries in lookup table 7d8e9f0a-...`

## See Also

- [list-lookup-tables](./list-lookup-tables.md) — find the table id
- [update-lookup-values](./update-lookup-values.md) — change entries
- [create-lookup-table](./create-lookup-table.md) — create a new table
