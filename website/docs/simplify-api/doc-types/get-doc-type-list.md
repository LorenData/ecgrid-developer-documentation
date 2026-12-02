---
title: "List Document Types"
---
{/* AI Attribution — Loren Data AI Use Policy §8.2 | Tool: Claude Code (Anthropic) | 2026-11-20: Add Simplify API reference page - NguyenLeVy13 */}

# List Document Types

Returns all document types visible to the authenticated caller in a single response. Pass `id` (comma-separated), `hasPartnerXPathOnly` or `hasUserIdentifierOnly` to narrow the result. Each item shows whether it has a detector and, when `sourceDocTypeId` is given, whether a map exists from that source.

## Endpoint

`GET /api/doc-types/list`

## Access

| | |
|---|---|
| Account token | `read`: needs the `simplify:read` scope |

## Query Parameters

| Parameter | Type | Required | Description |
|---|---|---|---|
| `id` | string | No | Comma-separated document type ids to return. |
| `hasPartnerXPathOnly` | boolean | No | When `true`, only document types whose structure has a partner XPath. |
| `hasUserIdentifierOnly` | boolean | No | When `true`, only document types that have a user identifier XPath. |
| `sourceDocTypeId` | guid | No | A source document type. Adds `hasMapFromSource` to each item. |

## Response

`200 OK` with an array of document types.

```json
[
  {
    "id": "3f1c8a52-7b40-4d1e-9a63-5e2b1c0d9f84",
    "name": "Purchase Order CSV",
    "formatType": "Csv",
    "alias": "purchase-order-csv",
    "description": "Purchase orders exported from the warehouse system.",
    "recordDelimiterType": "Default",
    "fieldDelimiterType": "Character",
    "fieldDelimiterValue": ",",
    "hasStructure": false,
    "isOwner": true,
    "hasDetector": false
  }
]
```

| Field | Type | Description |
|---|---|---|
| `id` | guid | The document type id. |
| `name` | string | The document type name. |
| `formatType` | string | The format: `Xml`, `AnsiX12`, `EdiFact`, `Fixed`, `Delimiter`, `Json`, `Epicor`, `Excel`, `Pdf`, `Csv`, `JsonRpc` or `CsvDimension`. |
| `alias` | string | The alias. |
| `description` | string | Free-text description. |
| `recordDelimiterType` | string | `Default`, `Fixed`, `Character` or `String`. |
| `recordDelimiterValue` | string | The record delimiter, when the type needs a value. |
| `fieldDelimiterType` | string | `Default`, `Fixed`, `Character` or `String`. |
| `fieldDelimiterValue` | string | The field delimiter, when the type needs a value. |
| `defaultFieldOpenQuote` | string | The default opening quote character for fields. |
| `defaultFieldCloseQuote` | string | The default closing quote character for fields. |
| `partnerXpath` | string | The XPath of the trading partner identifier in the structure. |
| `userIdentifierXpath` | string | The XPath that identifies the user. |
| `hasStructure` | boolean | Whether the document type has a structure. |
| `isOwner` | boolean | Whether the document type belongs to the authenticated caller's account. |
| `hasDetector` | boolean | Whether detectors exist for it (only set by [List Document Types](get-doc-type-list.md)). |
| `hasMapFromSource` | boolean | Whether a map exists from the source document type (only set by [List Document Types](get-doc-type-list.md) when `sourceDocTypeId` is given). |

## Errors

| Status | When |
|---|---|
| `400` | An id in `id` is not a valid guid. |

Authentication and permission errors are listed in the [overview](../overview.md#errors).

## Code Examples

### cURL

```bash
curl "https://{host}/api/doc-types/list?hasPartnerXPathOnly=true" \
  -H "Authorization: Bearer {token}"
```

### C#

```csharp
using var client = new HttpClient { BaseAddress = new Uri("https://{host}") };
client.DefaultRequestHeaders.Authorization = new AuthenticationHeaderValue("Bearer", token);

var docTypes = await client.GetFromJsonAsync<JsonElement>("/api/doc-types/list?hasPartnerXPathOnly=true");
```

### Java

```java
import java.net.URI;
import java.net.http.HttpClient;
import java.net.http.HttpRequest;
import java.net.http.HttpResponse;

HttpClient client = HttpClient.newHttpClient();
HttpRequest request = HttpRequest.newBuilder(URI.create("https://{host}/api/doc-types/list?hasPartnerXPathOnly=true"))
    .header("Authorization", "Bearer {token}")
    .GET()
    .build();

HttpResponse<String> response = client.send(request, HttpResponse.BodyHandlers.ofString());
if (response.statusCode() >= 400) {
    throw new IllegalStateException(response.statusCode() + " " + response.body());
}
System.out.println(response.body());
```

### Node.js

```javascript
const response = await fetch("https://{host}/api/doc-types/list?hasPartnerXPathOnly=true", {
  headers: {
    Authorization: "Bearer {token}",
  },
});
if (!response.ok) {
  throw new Error(`${response.status} ${await response.text()}`);
}
console.log(await response.text());
```

### Python

```python
import requests

response = requests.get(
    "https://{host}/api/doc-types/list?hasPartnerXPathOnly=true",
    headers={"Authorization": "Bearer {token}"},
)
response.raise_for_status()
print(response.text)
```

## See Also

- [Get Document Types with Filtering and Pagination](get-doc-type-data-grid.md)
- [Get a Document Type](get-doc-type.md)
- [API Overview](../overview.md)
