---
title: update-lookup-values
---

{/*
AI Attribution — Loren Data AI Use Policy §8.2
Tool: Claude Code (Anthropic)
2026-12-09: update-lookup-values tool reference from mcp.ecgrid.io tools.json - Greg Kolinski
*/}

# update-lookup-values

Write entries into a Simplify lookup table the caller created: add or overwrite entries (`Merge`), or make the table hold exactly the given entries (`Replace`). Use when the user wants to add, change or bulk-load cross-reference entries. To see what a table holds first, read it with [list-lookup-values](./list-lookup-values.md). Not for deleting a single entry or the table itself, and not for creating a table — use [create-lookup-table](./create-lookup-table.md) for that.

Needs the table's GUID id from [list-lookup-tables](./list-lookup-tables.md) (call that first when the user names a table), and only tables with `isOwner` true can be changed. Give `mode` (required), `entries` (1 to 1000, each `key`, `value`, optional `description`) and, for `Replace`, the confirmation described below. Both modes are safe to repeat with the same input.

`Merge` overwrites the value and description of any key that already exists and keeps all other keys; it is applied immediately and needs no confirmation. `Replace` DELETES every current entry that is not in `entries`, so it ALWAYS requires the user's own confirmation and you must never supply it on their behalf. Two things can happen. If the client can ask the user directly, the server returns a request for input instead of a result: the user is asked to agree, the client re-sends this call with their answer, and there is nothing further for you to do — do NOT retry with `confirm:true`, it is ignored on that path. Otherwise the first call (with `confirm` omitted/false) replaces nothing and returns a preview (`applied:false`) with a message stating how many entries would be deleted and loaded; present it and, ONLY after the user explicitly confirms, call again with `confirm:true`.

Every entry is checked before anything is written: a blank, over-long or duplicate key is refused with the offending keys named. On success it returns `applied:true` with `entriesWritten` and `totalCountAfter`. Failures surface as AUTH_INVALID / NOT_FOUND / VALIDATION_ERROR / BACKEND_ERROR.

## Tool Name

`translation_lookup-table_update-lookup-values`

## Auth Level Required

Simplify PAT with lookup-table write authority — token scope must include `LookupTableEdit` (and `LookupTableRead`)

## Parameters

| Parameter | Type | Required | Description |
|---|---|---|---|
| `request.lookupTableId` | string (GUID) | Yes | GUID id of the lookup table to change. The table must be one the caller created (`isOwner` true); shared tables cannot be changed. |
| `request.mode` | string | Yes | `Merge` upserts each given entry and keeps every other key already in the table. `Replace` makes the table hold EXACTLY the entries in the call — every current entry not listed is deleted. |
| `request.entries` | array | Yes | 1 to 1000 entries to write. Keys must be unique within the call; keys differing only in case, accents or trailing spaces count as the same key. For `Replace`, this list is the complete new content of the table. |
| `request.entries[].key` | string | Yes | The key looked up. Not blank, max 128 characters. |
| `request.entries[].value` | string | Yes | The result returned for that key. May be empty text; max 750 characters. |
| `request.entries[].description` | string \| null | No | Free-text note on the entry, max 400 characters. |
| `request.confirm` | boolean | No | Confirmation flag for `Replace` only. Omit (or `false`) to get a non-destructive PREVIEW. Set `true` to actually replace. Ignored for `Merge`, and ignored on a client that asks the user directly. Default `false`. |

## Response

Returns `applied`, the number of entries written, and the new total.

```json
{
  "applied": true,
  "mode": "Merge",
  "entriesWritten": 3,
  "totalCountAfter": 1253,
  "message": "3 entries merged into 'Partner SKU → Internal SKU'."
}
```

## Response Fields

| Field | Type | Description |
|---|---|---|
| `applied` | boolean | `true` when Simplify wrote the change; `false` for a preview |
| `mode` | string | Echo of the mode used — `Merge` or `Replace` |
| `entriesWritten` | integer | Number of entries Simplify actually wrote |
| `totalCountAfter` | integer | Number of entries in the table after the write |
| `message` | string | Human-readable summary, or preview message when `applied` is `false` |

## Example Call

```json
{
  "jsonrpc": "2.0",
  "id": 1,
  "method": "tools/call",
  "params": {
    "name": "translation_lookup-table_update-lookup-values",
    "arguments": {
      "request": {
        "lookupTableId": "7d8e9f0a-1b2c-3d4e-5f67-890123456789",
        "mode": "Merge",
        "entries": [
          { "key": "ACME-126", "value": "SKU-POLO-L-RED" },
          { "key": "ACME-127", "value": "SKU-POLO-XL-BLU" }
        ]
      }
    }
  }
}
```

## Example Prompts

- `Add two new entries to my Partner SKU table ...`
- `Replace all the entries in Ship-via Codes with these values ... (preview first)`
- `Change the value for ACME-123 in the Partner SKU table`

## See Also

- [list-lookup-tables](./list-lookup-tables.md) — find the table id
- [list-lookup-values](./list-lookup-values.md) — read current entries first
- [create-lookup-table](./create-lookup-table.md) — create a new table instead
