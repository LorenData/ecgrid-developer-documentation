---
title: "Clone a Document Type"
---
{/* AI Attribution — Loren Data AI Use Policy §8.2 | Tool: Claude Code (Anthropic) | 2026-11-20: Add Simplify API reference page - NguyenLeVy13 */}

# Clone a Document Type

Creates a copy of a document type in the authenticated caller's account and returns the new document type id. The copy gets a generated name and alias derived from `docTypeName` and includes the structure, detectors and settings; rules are not copied. Available to hosts and resellers only.

## Endpoint

`POST /api/doc-types/{id}/clone`

## Access

| | |
|---|---|
| Account token | Not accepted. Use a browser session or a personal access token. |
| Permission | `DocTypeEdit`, `HostOrResellers` |
| Role | Host or reseller |

## Path Parameters

| Parameter | Type | Required | Description |
|---|---|---|---|
| `id` | guid | Yes | The id of the document type to copy. |

## Request Body

| Field | Type | Required | Description |
|---|---|---|---|
| `docTypeName` | string | Yes | The name of the document type being copied. It is used to work out a free name for the copy. |

```json
{
  "docTypeName": "Purchase Order CSV"
}
```

## Response

`200 OK` with the id of the copy.

```json
{
  "docTypeId": "b7e49c10-2d5a-4f83-8a61-0c9d3e2f1a47"
}
```

| Field | Type | Description |
|---|---|---|
| `docTypeId` | guid | The id of the new document type. |

## Errors

| Status | When |
|---|---|
| `400` | `docTypeName` is empty. |
| `404` | The document type does not exist, or its name does not start with `docTypeName`. |

Authentication and permission errors are listed in the [overview](../overview.md#errors).

## Code Examples

### cURL

```bash
curl -X POST "https://{host}/api/doc-types/{id}/clone" \
  -H "Authorization: Bearer {token}" \
  -H "Content-Type: application/json" \
  -d '{"docTypeName":"Purchase Order CSV"}'
```

### C#

```csharp
using var client = new HttpClient { BaseAddress = new Uri("https://{host}") };
client.DefaultRequestHeaders.Authorization = new AuthenticationHeaderValue("Bearer", token);

var response = await client.PostAsJsonAsync($"/api/doc-types/{docTypeId}/clone", new
{
    docTypeName = "Purchase Order CSV"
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
      "docTypeName": "Purchase Order CSV"
    }
    """;

HttpClient client = HttpClient.newHttpClient();
HttpRequest request = HttpRequest.newBuilder(URI.create("https://{host}/api/doc-types/{id}/clone"))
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
const response = await fetch("https://{host}/api/doc-types/{id}/clone", {
  method: "POST",
  headers: {
    Authorization: "Bearer {token}",
    "Content-Type": "application/json",
  },
  body: JSON.stringify({ docTypeName: "Purchase Order CSV" }),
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
    "https://{host}/api/doc-types/{id}/clone",
    headers={"Authorization": "Bearer {token}"},
    json={"docTypeName": "Purchase Order CSV"},
)
response.raise_for_status()
print(response.text)
```

## See Also

- [Get a Document Type](get-doc-type.md)
- [Update a Document Type](update-doc-type.md)
- [API Overview](../overview.md)
