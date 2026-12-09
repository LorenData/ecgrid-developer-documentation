---
title: search-documents
---

{/*
AI Attribution — Loren Data AI Use Policy §8.2
Tool: Claude Code (Anthropic)
2026-12-09: search-documents tool reference from mcp.ecgrid.io tools.json - Greg Kolinski
*/}

# search-documents

Search the calling user's Simplify documents by an extracted document identifier (a PO number, invoice number, shipment reference, or similar value captured from the document's content). Use to answer "was PO 12345 processed", "find the document for invoice X", or to get the ECGrid parcel id for a document so it can be tracked with the ECGrid MCP's parcel tools.

A match returns every document produced by the same processing run as the identifier, not only the one carrying it — the identifier commonly lives on a different document (e.g. an inbound trigger) than the one carrying the ECGrid parcel id (e.g. the outbound send). Only documents still in Simplify's live tables are found; documents older than the account's archive retention window are not searchable through this tool.

Supports paging (`page`, `pageSize`) and an optional created-date range; `page`/`pageSize`/`totalCount`/`totalPages` count matched processing runs, not the document rows returned — the result array can be longer than `pageSize`. `ecgridParcelId` is present only when the document was sent through ECGrid; it is `null` for documents sent through any other integration.

> ℹ️ **Interactive UI Component:** When the host renders this result in an interactive UI panel, the user already sees every row. Do NOT reproduce the data as a table or bullet list, even when answering a question about it — reply in prose only.

## Tool Name

`translation_document_search-documents`

## Auth Level Required

Simplify PAT (scoped to caller's connections) — token scope must include `FlowInstanceRead`

## Parameters

| Parameter | Type | Required | Description |
|---|---|---|---|
| `request.identifier` | string | Yes | The extracted document identifier to search for (PO number, invoice number, shipment reference, or similar value captured from the document's content). Matched exactly against Simplify's extracted values — not a substring search. |
| `request.createdOnStart` | string (date-time) \| null | No | Only return matches created on or after this UTC date. |
| `request.createdOnEnd` | string (date-time) \| null | No | Only return matches created on or before this UTC date. |
| `request.page` | integer \| null | No | 1-based page number. Counts matched flow instances, not document rows returned — a single flow instance can produce more than one row, so the result array may be longer than `pageSize`. |
| `request.pageSize` | integer \| null | No | Flow instances per page, 1-100. Omit for the Simplify default of 50. |

## Response

Returns the documents produced by every flow instance whose extracted values contain the identifier, plus pagination totals that count flow instances.

```json
{
  "totalCount": 2,
  "totalPages": 1,
  "documents": [
    {
      "documentId": "d4e5f6a7-b8c9-0123-defa-234567890123",
      "flowInstanceId": "e5f6a7b8-c9d0-1234-efab-345678901234",
      "flowName": "850 Inbound",
      "docType": "850",
      "direction": "Inbound",
      "createdOn": "2026-09-14T10:04:12Z",
      "identifier": "PO-12345",
      "ecgridParcelId": null
    },
    {
      "documentId": "f6a7b8c9-d0e1-2345-fabc-456789012345",
      "flowInstanceId": "e5f6a7b8-c9d0-1234-efab-345678901234",
      "flowName": "850 Inbound",
      "docType": "855",
      "direction": "Outbound",
      "createdOn": "2026-09-14T10:04:15Z",
      "identifier": "PO-12345",
      "ecgridParcelId": 98765432
    }
  ]
}
```

## Response Fields

| Field | Type | Description |
|---|---|---|
| `totalCount` | integer | Total matched flow instances across all pages |
| `totalPages` | integer | Total pages of flow instances at the requested page size |
| `documents` | array | All document rows from every matched flow instance on this page |
| `documents[].documentId` | string (GUID) | GUID id of the document in Simplify |
| `documents[].flowInstanceId` | string (GUID) | GUID id of the flow instance (processing run) that produced the document |
| `documents[].flowName` | string | Name of the flow that produced the document |
| `documents[].docType` | string | Document type (e.g. `850`, `Invoice`) |
| `documents[].direction` | string | `Inbound` or `Outbound` |
| `documents[].createdOn` | string (ISO 8601) | UTC timestamp when Simplify created this document row |
| `documents[].identifier` | string | The matched identifier Simplify extracted |
| `documents[].ecgridParcelId` | integer \| null | ECGrid parcel id when the document was sent through ECGrid; `null` otherwise |

## Example Call

```json
{
  "jsonrpc": "2.0",
  "id": 1,
  "method": "tools/call",
  "params": {
    "name": "translation_document_search-documents",
    "arguments": {
      "request": {
        "identifier": "PO-12345"
      }
    }
  }
}
```

## Example Prompts

- `Was PO-12345 processed?`
- `Find the document for invoice INV-9988 and give me its ECGrid parcel id`
- `Search for shipment reference SHP-77 last month`

## See Also

- [count-processed-documents](./count-processed-documents.md) — totals over a date range
- [list-document-errors](./list-document-errors.md) — failed documents in a date range
