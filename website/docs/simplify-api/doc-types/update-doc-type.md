---
title: "Update a Document Type"
---
{/* AI Attribution — Loren Data AI Use Policy §8.2 | Tool: Claude Code (Anthropic) | 2026-11-20: Add Simplify API reference page - NguyenLeVy13 */}

# Update a Document Type

Updates the name, alias, format, delimiters and user identifier XPath of a document type owned by the authenticated caller's account. The id in the path must match the body. Available to hosts and resellers only.

## Endpoint

`PUT /api/doc-types/{id}`

## Access

| | |
|---|---|
| Account token | Not accepted. Use a browser session or a personal access token. |
| Permission | `DocTypeEdit`, `HostOrResellers` |
| Role | Host or reseller |

## Path Parameters

| Parameter | Type | Required | Description |
|---|---|---|---|
| `id` | guid | Yes | The id of the document type. It must match `id` in the body. |

## Request Body

| Field | Type | Required | Description |
|---|---|---|---|
| `id` | guid | Yes | The id of the document type. It must match the id in the path. |
| `name` | string | Yes | The document type name. Maximum 150 characters. |
| `alias` | string | Yes | A short alias. Maximum 150 characters. |
| `formatType` | string | No | `Xml`, `AnsiX12`, `EdiFact`, `Fixed`, `Delimiter`, `Json`, `Epicor`, `Excel`, `Pdf`, `Csv`, `JsonRpc` or `CsvDimension`. |
| `description` | string | No | Free-text description. |
| `recordDelimiterType` | string | No | `Default`, `Fixed`, `Character` or `String`. |
| `recordDelimiterValue` | string | No | The record delimiter, when the type needs a value. |
| `fieldDelimiterType` | string | No | `Default`, `Fixed`, `Character` or `String`. |
| `fieldDelimiterValue` | string | No | The field delimiter, when the type needs a value. |
| `defaultFieldOpenQuote` | string | No | The default opening quote character for fields. |
| `defaultFieldCloseQuote` | string | No | The default closing quote character for fields. |
| `userIdentifierXpath` | string | No | The XPath that identifies the user in a document. |

```json
{
  "id": "3f1c8a52-7b40-4d1e-9a63-5e2b1c0d9f84",
  "name": "Purchase Order CSV",
  "alias": "purchase-order-csv",
  "formatType": "Csv",
  "recordDelimiterType": "Default",
  "fieldDelimiterType": "Character",
  "fieldDelimiterValue": ","
}
```

## Response

`204 No Content` when the document type is updated.

## Errors

| Status | When |
|---|---|
| `400` | `id` in the path and in the body differ, or `name` or `alias` is empty or longer than 150 characters. |
| `404` | The document type does not exist or does not belong to the authenticated caller's account. |

Authentication and permission errors are listed in the [overview](../overview.md#errors).

## Code Examples

### cURL

```bash
curl -X PUT "https://{host}/api/doc-types/{id}" \
  -H "Authorization: Bearer {token}" \
  -H "Content-Type: application/json" \
  -d '{"id":"{id}","name":"Purchase Order CSV","alias":"purchase-order-csv","formatType":"Csv"}'
```

### C#

```csharp
using var client = new HttpClient { BaseAddress = new Uri("https://{host}") };
client.DefaultRequestHeaders.Authorization = new AuthenticationHeaderValue("Bearer", token);

var response = await client.PutAsJsonAsync($"/api/doc-types/{docTypeId}", new
{
    id = docTypeId,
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
      "id": "{id}",
      "name": "Purchase Order CSV",
      "alias": "purchase-order-csv",
      "formatType": "Csv"
    }
    """;

HttpClient client = HttpClient.newHttpClient();
HttpRequest request = HttpRequest.newBuilder(URI.create("https://{host}/api/doc-types/{id}"))
    .header("Authorization", "Bearer {token}")
    .header("Content-Type", "application/json")
    .PUT(HttpRequest.BodyPublishers.ofString(body))
    .build();

HttpResponse<String> response = client.send(request, HttpResponse.BodyHandlers.ofString());
if (response.statusCode() >= 400) {
    throw new IllegalStateException(response.statusCode() + " " + response.body());
}
System.out.println(response.statusCode());
```

### Node.js

```javascript
const response = await fetch("https://{host}/api/doc-types/{id}", {
  method: "PUT",
  headers: {
    Authorization: "Bearer {token}",
    "Content-Type": "application/json",
  },
  body: JSON.stringify({
    id: "{id}",
    name: "Purchase Order CSV",
    alias: "purchase-order-csv",
    formatType: "Csv",
  }),
});
if (!response.ok) {
  throw new Error(`${response.status} ${await response.text()}`);
}
console.log(response.status);
```

### Python

```python
import requests

response = requests.put(
    "https://{host}/api/doc-types/{id}",
    headers={"Authorization": "Bearer {token}"},
    json={
        "id": "{id}",
        "name": "Purchase Order CSV",
        "alias": "purchase-order-csv",
        "formatType": "Csv",
    },
)
response.raise_for_status()
print(response.status_code)
```

## See Also

- [Get a Document Type](get-doc-type.md)
- [Create a Document Type](create-doc-type.md)
- [Delete a Document Type](delete-doc-type.md)
- [API Overview](../overview.md)
