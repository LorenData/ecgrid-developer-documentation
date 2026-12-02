---
title: "Get EDI Configurations with Filtering and Pagination"
---
{/* AI Attribution — Loren Data AI Use Policy §8.2 | Tool: Claude Code (Anthropic) | 2026-11-20: Add Simplify API reference page - NguyenLeVy13 */}

# Get EDI Configurations with Filtering and Pagination

Returns a paginated list of the EDI configurations owned by the authenticated caller's account. Supports filtering and sorting by the fields of the result.

## Endpoint

`POST /api/edi-configs/grid`

## Access

| | |
|---|---|
| Account token | `read`: needs the `simplify:read` scope |
| Permission | `EdiConfigRead` |

## Request Body

Standard grid request, see [Pagination](../overview.md#pagination).

| Field | Type | Required | Description |
|---|---|---|---|
| `page` | integer | No | Page number, starting at 1. |
| `pageSize` | integer | No | Items per page. Default 50, maximum 100. |
| `orders[]` | array | No | Sort rules. Each has `id` (a response field name) and `desc` (boolean). |
| `filters[]` | array | No | Filters. Each has `id` (a response field name) and `values[]`. |

```json
{
  "page": 1,
  "pageSize": 50,
  "orders": [{ "id": "docTypeName", "desc": false }]
}
```

## Response

`200 OK` with `{ "items": [...], "meta": {...} }`. The `meta` object is described in the [overview](../overview.md#pagination). Each item is an EDI configuration.

```json
{
  "items": [
    {
      "id": "2b9e4f70-6c13-4d58-a0e7-1f3a5c8d9b64",
      "docTypeId": "3f1c8a52-7b40-4d1e-9a63-5e2b1c0d9f84",
      "docTypeName": "X12 850 Purchase Order",
      "segmentTerminator": "~",
      "elementSeparator": "*",
      "componentSeparator": ">",
      "decimalIndicator": ".",
      "releaseCharacter": "?",
      "ediQualifier": "ZZ",
      "ediId": "ACMECORP",
      "gsId": "ACME"
    }
  ],
  "meta": {}
}
```

| Field | Type | Description |
|---|---|---|
| `id` | guid | The configuration id. |
| `docTypeId` | guid | The EDI document type it applies to. Missing for the authenticated caller's default configuration. |
| `docTypeName` | string | The name of that document type. |
| `segmentTerminator` | string | The character that ends a segment. |
| `elementSeparator` | string | The character that separates elements. |
| `componentSeparator` | string | The character that separates components. |
| `decimalIndicator` | string | The decimal mark. |
| `releaseCharacter` | string | The escape character. |
| `ediQualifier` | string | The caller's EDI qualifier. |
| `ediId` | string | The caller's EDI id. |
| `gsId` | string | The caller's GS id. |

## Errors

Authentication and permission errors are listed in the [overview](../overview.md#errors).

## Code Examples

### cURL

```bash
curl -X POST "https://{host}/api/edi-configs/grid" \
  -H "Authorization: Bearer {token}" \
  -H "Content-Type: application/json" \
  -d '{"page":1,"pageSize":50}'
```

### C#

```csharp
using var client = new HttpClient { BaseAddress = new Uri("https://{host}") };
client.DefaultRequestHeaders.Authorization = new AuthenticationHeaderValue("Bearer", token);

var response = await client.PostAsJsonAsync("/api/edi-configs/grid", new { page = 1, pageSize = 50 });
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
      "page": 1,
      "pageSize": 50
    }
    """;

HttpClient client = HttpClient.newHttpClient();
HttpRequest request = HttpRequest.newBuilder(URI.create("https://{host}/api/edi-configs/grid"))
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
const response = await fetch("https://{host}/api/edi-configs/grid", {
  method: "POST",
  headers: {
    Authorization: "Bearer {token}",
    "Content-Type": "application/json",
  },
  body: JSON.stringify({ page: 1, pageSize: 50 }),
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
    "https://{host}/api/edi-configs/grid",
    headers={"Authorization": "Bearer {token}"},
    json={"page": 1, "pageSize": 50},
)
response.raise_for_status()
print(response.text)
```

## See Also

- [Get an EDI Configuration](get-edi-config.md)
- [Create an EDI Configuration](create-edi-config.md)
- [API Overview](../overview.md)
