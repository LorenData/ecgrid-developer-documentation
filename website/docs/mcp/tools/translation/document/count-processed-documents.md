---
title: count-processed-documents
---

{/*
AI Attribution — Loren Data AI Use Policy §8.2
Tool: Claude Code (Anthropic)
2026-12-09: count-processed-documents tool reference from mcp.ecgrid.io tools.json - Greg Kolinski
*/}

# count-processed-documents

Count the documents Simplify processed in a date range, split into the documents the flows produced and the source documents they were made from, each broken down by document type and by flow. Use to answer "how many documents did we process last month", "how many 810s went through flow X", or to confirm per-document charges.

`processedDocuments` are the documents the flows produced and delivered (sent, or waiting to be sent or downloaded), counted the way Simplify counts them for per-document billing. `sourceDocuments` are the documents the flows received, one per flow run; they are not billed and are given so the output can be traced to its source. Documents from test runs are left out of both and reported in `testDocumentsExcluded`. Failed documents are not counted; use [list-document-errors](./list-document-errors.md) for those.

Give `fromDate` and `toDate` (both required, `yyyy-MM-dd`, UTC, inclusive; at most 366 days apart); documents of flow runs started in that range are counted. Optionally narrow with `docType` (each document's own type) or `flowName` (exact name, ignoring case and accents). Only the caller's own account is counted: Simplify shows flow runs only to the account that owns the flow, so a reseller counts its own flows, not its customers'; a customer's count needs that customer's own token. A range with more than 5,000 flow runs is refused: narrow the dates. Failures surface as AUTH_INVALID / VALIDATION_ERROR / BACKEND_ERROR.

## Tool Name

`translation_document_count-processed-documents`

## Auth Level Required

Simplify PAT (scoped to caller's connections) — token scope must include `FlowInstanceRead`

## Parameters

| Parameter | Type | Required | Description |
|---|---|---|---|
| `request.fromDate` | string (date) | Yes | First day to count, inclusive, as `yyyy-MM-dd` (UTC). Example: `2026-09-01`. |
| `request.toDate` | string (date) | Yes | Last day to count, inclusive through the end of that day, as `yyyy-MM-dd` (UTC). Must be on or after `fromDate`, and no more than 366 days after it. |
| `request.docType` | string \| null | No | Count only documents of this document type, by name (for example `850` or `Invoice`). Compared ignoring case and accents. |
| `request.flowName` | string \| null | No | Count only documents processed by the flow with this exact name, compared ignoring case and accents. |

## Response

Returns two totals (`processedDocuments`, `sourceDocuments`) each broken down by document type and by flow, plus a `testDocumentsExcluded` count.

```json
{
  "fromDate": "2026-09-01",
  "toDate": "2026-09-30",
  "processedDocuments": {
    "total": 3120,
    "byDocType": [
      { "docType": "850", "count": 1800 },
      { "docType": "810", "count": 1320 }
    ],
    "byFlow": [
      { "flowName": "850 Inbound", "count": 1800 },
      { "flowName": "810 Outbound", "count": 1320 }
    ]
  },
  "sourceDocuments": {
    "total": 2950,
    "byDocType": [
      { "docType": "850", "count": 1800 },
      { "docType": "Invoice", "count": 1150 }
    ],
    "byFlow": [
      { "flowName": "850 Inbound", "count": 1800 },
      { "flowName": "810 Outbound", "count": 1150 }
    ]
  },
  "testDocumentsExcluded": 42
}
```

## Response Fields

| Field | Type | Description |
|---|---|---|
| `fromDate` | string (date) | Echo of the start of the counted range |
| `toDate` | string (date) | Echo of the end of the counted range |
| `processedDocuments.total` | integer | Total documents the flows produced in the range (billable count) |
| `processedDocuments.byDocType` | array | Produced total split by document type |
| `processedDocuments.byFlow` | array | Produced total split by flow |
| `sourceDocuments.total` | integer | Total source documents the flows received (one per flow run) |
| `sourceDocuments.byDocType` | array | Source total split by document type |
| `sourceDocuments.byFlow` | array | Source total split by flow |
| `testDocumentsExcluded` | integer | Documents excluded because they came from test flow runs |

## Example Call

```json
{
  "jsonrpc": "2.0",
  "id": 1,
  "method": "tools/call",
  "params": {
    "name": "translation_document_count-processed-documents",
    "arguments": {
      "request": {
        "fromDate": "2026-09-01",
        "toDate": "2026-09-30",
        "docType": "850"
      }
    }
  }
}
```

## Example Prompts

- `How many documents did we process last month?`
- `Count the 810s that went through the Invoices Outbound flow in September`
- `Give me a per-flow document count for the last 30 days`

## See Also

- [list-document-errors](./list-document-errors.md) — documents that ended in an error state
- [search-documents](./search-documents.md) — find a specific document by its PO / invoice / shipment reference
