---
title: "List Document Type Detectors"
---
{/* AI Attribution — Loren Data AI Use Policy §8.2 | Tool: Claude Code (Anthropic) | 2026-11-20: Add Simplify API reference page - NguyenLeVy13 */}

# List Document Type Detectors

Returns all detectors that apply to a document type for the authenticated caller in a single response: the global defaults, those of the caller's reseller, and the caller's own.

## Endpoint

`GET /api/doc-types/{docTypeId}/detectors/list`

## Access

| | |
|---|---|
| Account token | `read`: needs the `simplify:read` scope |
| Permission | `DocTypeRead` |

## Path Parameters

| Parameter | Type | Required | Description |
|---|---|---|---|
| `docTypeId` | guid | Yes | The id of the document type. |

## Response

`200 OK` with an array of detectors.

```json
[
  {
    "id": "8a2d5c61-90b3-4e7f-b1a4-6c3d2e1f0a95",
    "priority": 1,
    "docTypeId": "3f1c8a52-7b40-4d1e-9a63-5e2b1c0d9f84",
    "formatType": "Xml",
    "path": "/Order/Header/DocumentType",
    "enableMultiline": false,
    "isOwner": true,
    "creatorLevel": "Customer"
  }
]
```

| Field | Type | Description |
|---|---|---|
| `id` | guid | The detector id. |
| `priority` | integer | The order in which detectors are tried. |
| `docTypeId` | guid | The document type the detector belongs to. |
| `formatType` | string | The format the detector applies to. |
| `path` | string | The path to look for (XML, JSON) or the cell (Excel). |
| `textToFind` | string | The text or pattern to look for. |
| `enableMultiline` | boolean | Whether the text search spans several lines. |
| `isOwner` | boolean | Whether the detector was created by the authenticated caller's account. |
| `creatorLevel` | string | Who created the detector: `Global`, `Reseller` or `Customer`. |

## Errors

Authentication and permission errors are listed in the [overview](../overview.md#errors).

## Code Examples

### cURL

```bash
curl "https://{host}/api/doc-types/{docTypeId}/detectors/list" \
  -H "Authorization: Bearer {token}"
```

### C#

```csharp
using var client = new HttpClient { BaseAddress = new Uri("https://{host}") };
client.DefaultRequestHeaders.Authorization = new AuthenticationHeaderValue("Bearer", token);

var detectors = await client.GetFromJsonAsync<JsonElement>($"/api/doc-types/{docTypeId}/detectors/list");
```

### Java

```java
import java.net.URI;
import java.net.http.HttpClient;
import java.net.http.HttpRequest;
import java.net.http.HttpResponse;

HttpClient client = HttpClient.newHttpClient();
HttpRequest request = HttpRequest.newBuilder(URI.create("https://{host}/api/doc-types/{docTypeId}/detectors/list"))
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
const response = await fetch("https://{host}/api/doc-types/{docTypeId}/detectors/list", {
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
    "https://{host}/api/doc-types/{docTypeId}/detectors/list",
    headers={"Authorization": "Bearer {token}"},
)
response.raise_for_status()
print(response.text)
```

## See Also

- [Get a Document Type Detector](get-doc-detector.md)
- [Create a Document Type Detector](create-doc-detector.md)
- [Clone Document Type Detectors](clone-doc-detectors.md)
- [API Overview](../overview.md)
