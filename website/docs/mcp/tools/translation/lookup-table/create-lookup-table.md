---
title: create-lookup-table
---

{/*
AI Attribution — Loren Data AI Use Policy §8.2
Tool: Claude Code (Anthropic)
2026-12-09: create-lookup-table tool reference from mcp.ecgrid.io tools.json - Greg Kolinski
*/}

# create-lookup-table

Create a new Simplify lookup table, optionally loaded with initial entries. Use when the user wants a new cross-reference table. To change an existing table use [update-lookup-values](./update-lookup-values.md) instead.

Give `name` (required; must not match any lookup table the caller can already see, compared ignoring case, accents and trailing spaces) and optionally `caseSensitive` (default `false`) and `entries` (0 to 1000, each `key`, `value`, optional `description`). Nothing existing is overwritten, so it is applied immediately and needs no confirmation. Every entry is checked before anything is created: a blank, over-long or duplicate key is refused with the offending keys named.

Creating the table and loading the entries are two backend calls. If the entries fail to load after the table was created, the table is kept, `partial` is `true`, and `warnings` says so: the table exists and is empty, so do NOT call create again (the name is taken) — load it with [update-lookup-values](./update-lookup-values.md) using the returned `lookupTableId`.

On success it returns `lookupTableId`, `name`, `caseSensitive` and `entriesWritten`. Failures surface as AUTH_INVALID / VALIDATION_ERROR / BACKEND_ERROR.

## Tool Name

`translation_lookup-table_create-lookup-table`

## Auth Level Required

Simplify PAT with lookup-table write authority — token scope must include `LookupTableEdit` (and `LookupTableRead`)

## Parameters

| Parameter | Type | Required | Description |
|---|---|---|---|
| `request.name` | string | Yes | Name of the new lookup table. Unique among all lookup tables the caller can see (its own, its reseller's, and the global ones), compared ignoring case, accents and trailing spaces. Max 256 characters. |
| `request.caseSensitive` | boolean | No | Whether keys are compared with case significant. Default `false` — `ABC` and `abc` are the same key. |
| `request.entries` | array \| null | No | Initial entries to load, 0 to 1000. Omit to create an empty table. Keys must be unique within the call; keys differing only in case, accents, or trailing spaces count as the same key. |
| `request.entries[].key` | string | Yes | The key looked up — what a map matches on, e.g. the partner's own code. Not blank, max 128 characters. Unique within the call. |
| `request.entries[].value` | string | Yes | The result returned for that key — what the map substitutes in. May be empty text; max 750 characters. |
| `request.entries[].description` | string \| null | No | Free-text note on the entry. Max 400 characters. |

## Response

Returns the new table's id, its `caseSensitive` setting, the number of entries loaded, and any partial-load warnings.

```json
{
  "lookupTableId": "7d8e9f0a-1b2c-3d4e-5f67-890123456789",
  "name": "Partner SKU → Internal SKU",
  "caseSensitive": false,
  "entriesWritten": 3,
  "partial": false,
  "warnings": []
}
```

## Response Fields

| Field | Type | Description |
|---|---|---|
| `lookupTableId` | string (GUID) | GUID id of the new table — use with [list-lookup-values](./list-lookup-values.md) or [update-lookup-values](./update-lookup-values.md) |
| `name` | string | Name of the new table |
| `caseSensitive` | boolean | Whether keys are compared with case significant |
| `entriesWritten` | integer | Number of entries Simplify actually loaded |
| `partial` | boolean | `true` when the table was created but the initial entries failed to load |
| `warnings` | array of string | Human-readable warnings, e.g. a partial-load message |

## Example Call

```json
{
  "jsonrpc": "2.0",
  "id": 1,
  "method": "tools/call",
  "params": {
    "name": "translation_lookup-table_create-lookup-table",
    "arguments": {
      "request": {
        "name": "Partner SKU → Internal SKU",
        "entries": [
          { "key": "ACME-123", "value": "SKU-POLO-M-BLU" },
          { "key": "ACME-124", "value": "SKU-POLO-M-RED" },
          { "key": "ACME-125", "value": "SKU-POLO-L-BLU", "description": "Large blue polo" }
        ]
      }
    }
  }
}
```

## Example Prompts

- `Create a lookup table called "Partner SKU → Internal SKU" with these entries ...`
- `Make a new empty cross-reference table named "Ship-via Codes"`

## See Also

- [list-lookup-tables](./list-lookup-tables.md) — find existing tables the caller can see
- [update-lookup-values](./update-lookup-values.md) — add, overwrite or replace entries in an existing table
