---
title: list-lookup-tables
---

{/*
AI Attribution — Loren Data AI Use Policy §8.2
Tool: Claude Code (Anthropic)
2026-12-09: list-lookup-tables tool reference from mcp.ecgrid.io tools.json - Greg Kolinski
*/}

# list-lookup-tables

List the Simplify lookup tables — also called cross-reference tables — the calling user can see. Use to answer "what lookup tables do I have" or "what cross-reference tables do I have for translating partner codes", or to find a table's id before reading the entries inside it.

A lookup table is the cross-reference a map consults to translate one system's code into another's — a partner's item number into an internal SKU, for example. The rows returned here are the tables themselves, NOT their entries: for those, call [list-lookup-values](./list-lookup-values.md) with the `lookupTableId`.

Returns a page of table summaries plus `totalCount`/`totalPages`.

> ℹ️ **Interactive UI Component:** When the host renders this result in an interactive UI panel, the user already sees every row. Do NOT reproduce the data as a table or bullet list, even when answering a question about it — reply in prose only.

## Tool Name

`translation_lookup-table_list-lookup-tables`

## Auth Level Required

Simplify PAT (scoped to caller's connections) — token scope must include `LookupTableRead`

## Parameters

| Parameter | Type | Required | Description |
|---|---|---|---|
| `request.name` | string \| null | No | Return only tables whose name contains this text (case-insensitive). |
| `request.page` | integer \| null | No | 1-based page number. Omit for the first page. |
| `request.pageSize` | integer \| null | No | Rows per page, 1-100. Omit for the default of 50. |
| `request.sortBy` | string \| null | No | Column to sort by — `Name`. Omit to let the backend order by its own key. |
| `request.sortDesc` | boolean \| null | No | Sort descending instead of ascending. Only read when `sortBy` is set. |

## Response

Returns a page of lookup-table summaries plus pagination totals.

```json
{
  "totalCount": 8,
  "totalPages": 1,
  "lookupTables": [
    {
      "lookupTableId": "7d8e9f0a-1b2c-3d4e-5f67-890123456789",
      "name": "Partner SKU → Internal SKU",
      "caseSensitive": false,
      "entryCount": 1250,
      "isOwner": true
    },
    {
      "lookupTableId": "8e9f0a1b-2c3d-4e5f-6789-0123456789ab",
      "name": "Ship-via Codes",
      "caseSensitive": false,
      "entryCount": 42,
      "isOwner": false
    }
  ]
}
```

## Response Fields

| Field | Type | Description |
|---|---|---|
| `totalCount` | integer | Total matching tables across all pages |
| `totalPages` | integer | Total pages at the requested page size |
| `lookupTables` | array | Page of table summaries |
| `lookupTables[].lookupTableId` | string (GUID) | GUID id — pass to [list-lookup-values](./list-lookup-values.md) or [update-lookup-values](./update-lookup-values.md) |
| `lookupTables[].name` | string | Table name |
| `lookupTables[].caseSensitive` | boolean | Whether keys are compared with case significant |
| `lookupTables[].entryCount` | integer | Number of entries currently in the table |
| `lookupTables[].isOwner` | boolean | `true` when the caller created the table and can edit it; `false` for shared or global tables |

## Example Call

```json
{
  "jsonrpc": "2.0",
  "id": 1,
  "method": "tools/call",
  "params": {
    "name": "translation_lookup-table_list-lookup-tables",
    "arguments": {
      "request": {
        "name": "SKU"
      }
    }
  }
}
```

## Example Prompts

- `What lookup tables do I have?`
- `Find my Partner SKU cross-reference table`
- `Show me my cross-reference tables for translating partner codes`

## See Also

- [list-lookup-values](./list-lookup-values.md) — read the entries inside one table
- [create-lookup-table](./create-lookup-table.md) — create a new table
- [update-lookup-values](./update-lookup-values.md) — change entries in an existing table
