---
title: "Get a Document Type"
---
{/* AI Attribution — Loren Data AI Use Policy §8.2 | Tool: Claude Code (Anthropic) | 2026-11-20: Add Simplify API reference page - NguyenLeVy13 */}

# Get a Document Type

Returns one document type, including its format, delimiters, partner XPath, and whether it is owned by the authenticated caller's account. Returns 404 if the document type does not exist.

## Endpoint

`GET /api/doc-types/{id}`

## Access

| | |
|---|---|
| Account token | `read`: needs the `simplify:read` scope |

## Path Parameters

| Parameter | Type | Required | Description |
|---|---|---|---|
| `id` | guid | Yes | The id of the document type. |

## Response

`200 OK` with the document type.

```json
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
| `404` | The document type does not exist. |

Authentication and permission errors are listed in the [overview](../overview.md#errors).

## Code Examples

### cURL

```bash
curl "https://{host}/api/doc-types/{id}" \
  -H "Authorization: Bearer {token}"
```

### C#

```csharp
using var client = new HttpClient { BaseAddress = new Uri("https://{host}") };
client.DefaultRequestHeaders.Authorization = new AuthenticationHeaderValue("Bearer", token);

var docType = await client.GetFromJsonAsync<JsonElement>($"/api/doc-types/{docTypeId}");
```

### Java

```java
import java.net.URI;
import java.net.http.HttpClient;
import java.net.http.HttpRequest;
import java.net.http.HttpResponse;

HttpClient client = HttpClient.newHttpClient();
HttpRequest request = HttpRequest.newBuilder(URI.create("https://{host}/api/doc-types/{id}"))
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
const response = await fetch("https://{host}/api/doc-types/{id}", {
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
    "https://{host}/api/doc-types/{id}",
    headers={"Authorization": "Bearer {token}"},
)
response.raise_for_status()
print(response.text)
```

## See Also

- [List Document Types](get-doc-type-list.md)
- [Update a Document Type](update-doc-type.md)
- [Get Document Type Dependencies](get-doc-type-dependencies.md)
- [API Overview](../overview.md)
