---
title: list-trading-partners
---

{/*
AI Attribution — Loren Data AI Use Policy §8.2
Tool: Claude Code (Anthropic)
2026-12-09: list-trading-partners tool reference from mcp.ecgrid.io tools.json - Greg Kolinski
*/}

# list-trading-partners

List the trading partners the calling Simplify account is connected to, with each partner's integration keys and EDI ids (qualifier, id and GS id per document type). Use to answer "who am I trading with", "which partners are connected", "what is partner X's EDI id", or "which integration key does this partner use".

Every partner listed is connected: Simplify has no separate connection status. Filter with `partnerName`, which matches the partner name and its integration keys. Pass a `partnerLinkId` from the results to [get-partner-map](../map/get-partner-map.md). Returns a page of partners plus `totalCount`/`totalPages`.

## Tool Name

`translation_partner_list-trading-partners`

## Auth Level Required

Simplify PAT (scoped to caller's connections) — token scope must include `PartnerLinkRead` AND `PartnerRead`. A token with only `PartnerLinkRead` sees this tool but is refused with a permission error naming `PartnerRead`.

## Parameters

| Parameter | Type | Required | Description |
|---|---|---|---|
| `request.partnerName` | string \| null | No | Return only trading partners whose name or integration key contains this text (case-insensitive). |
| `request.page` | integer \| null | No | 1-based page number. Omit for the first page. |
| `request.pageSize` | integer \| null | No | Rows per page, 1-100. Omit for the default of 50. |

## Response

Returns a page of trading partners with their integration keys and per-document EDI ids.

```json
{
  "totalCount": 42,
  "totalPages": 1,
  "partners": [
    {
      "partnerLinkId": "p1b2c3d4-e5f6-7890-abcd-ef1234567890",
      "partnerName": "ACME Co.",
      "integrationKeys": ["ACME", "ACME-PROD"],
      "ediIds": [
        {
          "docType": "850",
          "qualifier": "ZZ",
          "id": "ACMEPO",
          "gsId": "ACMEPO"
        },
        {
          "docType": "810",
          "qualifier": "ZZ",
          "id": "ACMEINV",
          "gsId": "ACMEINV"
        }
      ]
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
| `partners[].partnerLinkId` | string (GUID) | GUID id of the trading-partner link — pass to [get-partner-map](../map/get-partner-map.md) |
| `partners[].partnerName` | string | Trading partner name |
| `partners[].integrationKeys` | array of string | Integration keys the partner is known by |
| `partners[].ediIds` | array | EDI ids per document type |
| `partners[].ediIds[].docType` | string | Document type (e.g. `850`, `810`) |
| `partners[].ediIds[].qualifier` | string | EDI interchange qualifier (e.g. `ZZ`, `01`, `14`) |
| `partners[].ediIds[].id` | string | Interchange id (ISA06 / ISA08) |
| `partners[].ediIds[].gsId` | string | Group id (GS02 / GS03) |

## Example Call

```json
{
  "jsonrpc": "2.0",
  "id": 1,
  "method": "tools/call",
  "params": {
    "name": "translation_partner_list-trading-partners",
    "arguments": {
      "request": {
        "partnerName": "ACME"
      }
    }
  }
}
```

## Example Prompts

- `Who am I trading with?`
- `What is ACME Co.'s EDI id for 850?`
- `Which integration key does Globex Corp. use?`

## See Also

- [list-partner-maps](../map/list-partner-maps.md) — the maps used per trading partner
- [get-partner-map](../map/get-partner-map.md) — field-level detail of one partner's map
