---
title: list-document-errors
---

{/*
AI Attribution — Loren Data AI Use Policy §8.2
Tool: Claude Code (Anthropic)
2026-12-09: list-document-errors tool reference from mcp.ecgrid.io tools.json - Greg Kolinski
*/}

# list-document-errors

List the documents that ended in an error state in a date range, with why each failed where Simplify can say. Use to answer "which documents failed last week", "why did the 850 from partner X fail", or "what went wrong in flow Y".

"Error state" is a document in a failed status in a flow run that failed or only partly failed (some branches completed, others failed), inbound (while receiving and translating) or outbound (on the way out). Rejected documents and documents that matched no flow are not included.

Give `fromDate` and `toDate` (both required, `yyyy-MM-dd`, UTC, inclusive; at most 366 days apart). Optionally narrow with `docType`, `flowName` or `tradingPartner` (exact name, ignoring case and accents). Only the caller's own account is searched: Simplify shows a flow run and its errors only to the account that owns the flow, so a reseller sees its own flows, not its customers'; a customer's errors need that customer's own token. Rows are newest first and paged (default 10, at most 25 per page). A range with more than 1,000 failed flow runs is refused: narrow the dates.

Each row says which flow, partner and document type failed and when, and the error details (`errorType`, `errorMessage`, `recommendedAction`, `errorDetails`) where Simplify recorded them. `recommendedAction` is Simplify's suggested fix for that category of error, not advice specific to the document; you may explain the error in plain language yourself from the fields given. Failures surface as AUTH_INVALID / NOT_FOUND / VALIDATION_ERROR / BACKEND_ERROR.

## Tool Name

`translation_document_list-document-errors`

## Auth Level Required

Simplify PAT (scoped to caller's connections) — token scope must include `DocumentRead` AND `FlowInstanceRead`. A token with only `DocumentRead` sees this tool but is refused with a permission error naming `FlowInstanceRead`.

## Parameters

| Parameter | Type | Required | Description |
|---|---|---|---|
| `request.fromDate` | string (date) | Yes | First day to look at, inclusive, as `yyyy-MM-dd` (UTC). Example: `2026-09-01`. |
| `request.toDate` | string (date) | Yes | Last day to look at, inclusive through end of day, as `yyyy-MM-dd` (UTC). Must be on or after `fromDate`, and no more than 366 days after it. |
| `request.docType` | string \| null | No | Only errors on documents of this document type, by name (for example `850` or `Invoice`). Case- and accent-insensitive. |
| `request.flowName` | string \| null | No | Only errors from the flow with this exact name. Case- and accent-insensitive. |
| `request.tradingPartner` | string \| null | No | Only errors on documents exchanged with the trading partner with this exact name. Case- and accent-insensitive. |
| `request.page` | integer \| null | No | 1-based page number over the matching errors, newest first. Omit for the first page. |
| `request.pageSize` | integer \| null | No | Errors per page, 1-25. Omit for the default of 10. |

## Response

Returns a page of failed document rows, newest first, with error details where Simplify recorded them.

```json
{
  "totalCount": 24,
  "totalPages": 3,
  "errors": [
    {
      "documentId": "c3d4e5f6-a7b8-9012-cdef-345678901234",
      "flowName": "850 Inbound",
      "tradingPartner": "ACME Co.",
      "docType": "850",
      "direction": "Inbound",
      "failedOn": "2026-09-28T14:10:33Z",
      "errorType": "MapValidationFailed",
      "errorMessage": "Element BEG02 missing on IT1 segment 3",
      "recommendedAction": "Verify the inbound 850 includes BEG02 on every IT1 segment.",
      "errorDetails": "Segment IT1*3 did not include required element BEG02."
    }
  ]
}
```

## Response Fields

| Field | Type | Description |
|---|---|---|
| `totalCount` | integer | Total matching failed documents across all pages |
| `totalPages` | integer | Total pages at the requested page size |
| `errors` | array | Page of failed document rows, newest first |
| `errors[].documentId` | string (GUID) | GUID id of the failed document in Simplify |
| `errors[].flowName` | string | Name of the flow that failed |
| `errors[].tradingPartner` | string | Trading partner the document was exchanged with |
| `errors[].docType` | string | Document type (e.g. `850`, `Invoice`) |
| `errors[].direction` | string | `Inbound` or `Outbound` |
| `errors[].failedOn` | string (ISO 8601) | UTC timestamp when Simplify recorded the failure |
| `errors[].errorType` | string \| null | Error category Simplify recorded, when known |
| `errors[].errorMessage` | string \| null | Short description of the failure |
| `errors[].recommendedAction` | string \| null | Simplify's suggested fix for this category of error |
| `errors[].errorDetails` | string \| null | Longer technical detail recorded alongside the error |

## Example Call

```json
{
  "jsonrpc": "2.0",
  "id": 1,
  "method": "tools/call",
  "params": {
    "name": "translation_document_list-document-errors",
    "arguments": {
      "request": {
        "fromDate": "2026-09-01",
        "toDate": "2026-09-30",
        "tradingPartner": "ACME Co."
      }
    }
  }
}
```

## Example Prompts

- `Which documents failed last week?`
- `Why did the 850 from ACME Co. fail yesterday?`
- `Show me errors in the Invoices Outbound flow for September`

## See Also

- [count-processed-documents](./count-processed-documents.md) — totals of documents the flows produced in a range
- [search-documents](./search-documents.md) — look up a specific document by extracted identifier
