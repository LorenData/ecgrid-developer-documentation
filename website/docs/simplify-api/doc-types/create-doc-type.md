---
title: "Create a Document Type"
---
{/* AI Attribution — Loren Data AI Use Policy §8.2 | Tool: Claude Code (Anthropic) | 2026-11-20: Add Simplify API reference page - NguyenLeVy13 */}

# Create a Document Type

Creates a document type in the authenticated caller's account and returns it. EDI formats (ANSI X12, EDIFACT) are rejected; use the EDI document type endpoint instead. Available to hosts and resellers only.

## Endpoint

`POST /api/doc-types`

## Access

| | |
|---|---|
| Account token | Not accepted. Use a browser session or a personal access token. |
| Permission | `DocTypeEdit`, `HostOrResellers` |
| Role | Host or reseller |

## Request Body

| Field | Type | Required | Description |
|---|---|---|---|
| `name` | string | Yes | The document type name. Maximum 150 characters. |
| `alias` | string | Yes | A short alias. Maximum 150 characters. |
| `formatType` | string | No | The format: `Xml`, `Json`, `Fixed`, `Delimiter`, `Epicor`, `Excel`, `Pdf`, `Csv`, `JsonRpc` or `CsvDimension`. Defaults to `Xml` when missing or not recognised. `AnsiX12` and `EdiFact` are rejected. |
| `description` | string | No | Free-text description. |
| `recordDelimiterType` | string | No | `Default`, `Fixed`, `Character` or `String`. Defaults to `Default`. |
| `recordDelimiterValue` | string | No | The record delimiter, when the type needs a value. |
| `fieldDelimiterType` | string | No | `Default`, `Fixed`, `Character` or `String`. Defaults to `Default`. |
| `fieldDelimiterValue` | string | No | The field delimiter, when the type needs a value. |
| `defaultFieldOpenQuote` | string | No | The default opening quote character for fields. |
| `defaultFieldCloseQuote` | string | No | The default closing quote character for fields. |

```json
{
  "name": "Purchase Order CSV",
  "alias": "purchase-order-csv",
  "formatType": "Csv",
  "description": "Purchase orders exported from the warehouse system."
}
```

## Response

`200 OK` with the new document type.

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
| `400` | `name` or `alias` is empty or longer than 150 characters, or `formatType` is `AnsiX12` or `EdiFact`. |

Authentication and permission errors are listed in the [overview](../overview.md#errors).

## Code Examples

### cURL

```bash
curl -X POST "https://{host}/api/doc-types" \
  -H "Authorization: Bearer {token}" \
  -H "Content-Type: application/json" \
  -d '{"name":"Purchase Order CSV","alias":"purchase-order-csv","formatType":"Csv"}'
```

### C#

```csharp
using var client = new HttpClient { BaseAddress = new Uri("https://{host}") };
client.DefaultRequestHeaders.Authorization = new AuthenticationHeaderValue("Bearer", token);

var response = await client.PostAsJsonAsync("/api/doc-types", new
{
    name = "Purchase Order CSV",
    alias = "purchase-order-csv",
    formatType = "Csv"
});
response.EnsureSuccessStatusCode();
```

### Java

```java
import java.net.URI;
import java.net.http.HttpClient;
import java.net.http.HttpRequest;
import java.net.http.HttpResponse;

String body = """
    {
      "name": "Purchase Order CSV",
      "alias": "purchase-order-csv",
      "formatType": "Csv"
    }
    """;

HttpClient client = HttpClient.newHttpClient();
HttpRequest request = HttpRequest.newBuilder(URI.create("https://{host}/api/doc-types"))
    .header("Authorization", "Bearer {token}")
    .header("Content-Type", "application/json")
    .POST(HttpRequest.BodyPublishers.ofString(body))
    .build();

HttpResponse<String> response = client.send(request, HttpResponse.BodyHandlers.ofString());
if (response.statusCode() >= 400) {
    throw new IllegalStateException(response.statusCode() + " " + response.body());
}
System.out.println(response.body());
```

### Node.js

```javascript
const response = await fetch("https://{host}/api/doc-types", {
  method: "POST",
  headers: {
    Authorization: "Bearer {token}",
    "Content-Type": "application/json",
  },
  body: JSON.stringify({
    name: "Purchase Order CSV",
    alias: "purchase-order-csv",
    formatType: "Csv",
  }),
});
if (!response.ok) {
  throw new Error(`${response.status} ${await response.text()}`);
}
console.log(await response.text());
```

### Python

```python
import requests

response = requests.post(
    "https://{host}/api/doc-types",
    headers={"Authorization": "Bearer {token}"},
    json={
        "name": "Purchase Order CSV",
        "alias": "purchase-order-csv",
        "formatType": "Csv",
    },
)
response.raise_for_status()
print(response.text)
```

## See Also

- [Get a Document Type](get-doc-type.md)
- [Check Document Type Availability](check-doc-type-availability.md)
- [Update a Document Type](update-doc-type.md)
- [API Overview](../overview.md)
