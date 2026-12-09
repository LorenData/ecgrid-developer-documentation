---
title: get-partner-map
---

{/*
AI Attribution — Loren Data AI Use Policy §8.2
Tool: Claude Code (Anthropic)
2026-12-09: get-partner-map tool reference from mcp.ecgrid.io tools.json - Greg Kolinski
*/}

# get-partner-map

Show one trading-partner map in full: which fields feed which, and the rules that apply to this partner on both documents. Use to answer "how is my 850 from this partner mapped" or "what rules does this partner's map apply to BEG02".

Get `partnerLinkId` from [list-trading-partners](../partner/list-trading-partners.md) and `mapId` from [list-partner-maps](./list-partner-maps.md); the map must be one of that partner's maps. Narrow with `element` — it filters the field mappings and the rules alike. By default only elements that have something mapped to them are listed; pass `linkedOnly: false` to also see unmapped destination elements.

Field mappings are paged by this server and every page re-reads the whole map, so prefer narrowing with `element` over walking pages. Rules are those configured on the source and destination document types that apply to this partner, listed per side and capped at 200 each; `rulesTruncated` says when more exist. They are not a guarantee of exactly what runs at transaction time.

## Tool Name

`translation_map_get-partner-map`

## Auth Level Required

Simplify PAT (scoped to caller's connections) — token scope must include `MapRead`, `PartnerLinkRead`, and `RuleRead`

## Parameters

| Parameter | Type | Required | Description |
|---|---|---|---|
| `request.partnerLinkId` | string (GUID) | Yes | GUID id of the trading-partner link, as returned by [list-trading-partners](../partner/list-trading-partners.md) or [list-partner-maps](./list-partner-maps.md). |
| `request.mapId` | string (GUID) | Yes | GUID id of the map, as returned by [list-partner-maps](./list-partner-maps.md). It must be one of that trading partner's maps. |
| `request.element` | string \| null | No | Return only field mappings and rules whose element name or path contains this text (case-insensitive). |
| `request.linkedOnly` | boolean | No | When `true` (the default), return only elements that actually have something mapped. Set `false` to also list destination elements with nothing feeding them. |
| `request.page` | integer \| null | No | 1-based page number of the field mappings. Omit for the first page. |
| `request.pageSize` | integer \| null | No | Field mappings per page, 1-100. Omit for the default of 50. |

## Response

Returns the map's field mappings for this partner plus the rules that apply on both sides.

```json
{
  "partnerLinkId": "p1b2c3d4-e5f6-7890-abcd-ef1234567890",
  "mapId": "m1b2c3d4-e5f6-7890-abcd-ef1234567890",
  "mapDescription": "850 to NetSuite SalesOrder",
  "sourceDocTypeAlias": "850",
  "destDocTypeAlias": "SalesOrder",
  "totalCount": 240,
  "totalPages": 5,
  "fieldMappings": [
    {
      "destElementName": "BEG02",
      "destPath": "Header.BEG.BEG02",
      "sourcePath": "Order.Header.PurchaseOrderType",
      "linked": true
    }
  ],
  "sourceRules": [
    { "ruleName": "Require BEG02", "description": "BEG02 must not be blank" }
  ],
  "destRules": [],
  "sourceRulesTruncated": false,
  "destRulesTruncated": false
}
```

## Response Fields

| Field | Type | Description |
|---|---|---|
| `partnerLinkId` | string (GUID) | Echo of the trading-partner link id |
| `mapId` | string (GUID) | Echo of the map id |
| `mapDescription` | string | Description of the map |
| `sourceDocTypeAlias` | string | Short alias of the source document type (e.g. `850`) |
| `destDocTypeAlias` | string | Short alias of the destination document type |
| `totalCount` | integer | Total matching field mappings across all pages |
| `totalPages` | integer | Total pages at the requested page size |
| `fieldMappings` | array | Field mappings on this page |
| `fieldMappings[].destElementName` | string | Destination element name (e.g. `BEG02`) |
| `fieldMappings[].destPath` | string | Full path to the destination element |
| `fieldMappings[].sourcePath` | string \| null | Path to the source value, when linked |
| `fieldMappings[].linked` | boolean | `true` when the destination has something feeding it |
| `sourceRules` | array | Rules on the source document type that apply to this partner (capped at 200) |
| `destRules` | array | Rules on the destination document type that apply to this partner (capped at 200) |
| `sourceRulesTruncated` | boolean | `true` when more than 200 source rules exist |
| `destRulesTruncated` | boolean | `true` when more than 200 destination rules exist |

## Example Call

```json
{
  "jsonrpc": "2.0",
  "id": 1,
  "method": "tools/call",
  "params": {
    "name": "translation_map_get-partner-map",
    "arguments": {
      "request": {
        "partnerLinkId": "p1b2c3d4-e5f6-7890-abcd-ef1234567890",
        "mapId": "m1b2c3d4-e5f6-7890-abcd-ef1234567890",
        "element": "BEG02"
      }
    }
  }
}
```

## Example Prompts

- `How is my 850 from ACME Co. mapped?`
- `What rules does this partner's map apply to BEG02?`
- `Show me the unmapped destination elements in this partner's 850 map`

## See Also

- [list-partner-maps](./list-partner-maps.md) — find partner maps and their ids
- [list-map-links](./list-map-links.md) — read the field links of one map without the partner overlay
- [list-trading-partners](../partner/list-trading-partners.md) — find the `partnerLinkId`
