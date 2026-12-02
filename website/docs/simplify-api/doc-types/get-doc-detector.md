---
title: "Get a Document Type Detector"
---
{/* AI Attribution — Loren Data AI Use Policy §8.2 | Tool: Claude Code (Anthropic) | 2026-11-20: Add Simplify API reference page - NguyenLeVy13 */}

# Get a Document Type Detector

Returns one detector of a document type, including whether it is owned by the authenticated caller's account. Returns 404 if the detector does not exist.

## Endpoint

`GET /api/doc-types/{docTypeId}/detectors/{id}`

## Access

| | |
|---|---|
| Account token | `read`: needs the `simplify:read` scope |
| Permission | `DocTypeRead` |

## Path Parameters

| Parameter | Type | Required | Description |
|---|---|---|---|
| `docTypeId` | guid | Yes | The id of the document type. |
| `id` | guid | Yes | The id of the detector. |

## Response

`200 OK` with the detector.

```json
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

| Status | When |
|---|---|
| `404` | The detector does not exist for this document type. |

Authentication and permission errors are listed in the [overview](../overview.md#errors).

## Code Examples

### cURL

```bash
curl "https://{host}/api/doc-types/{docTypeId}/detectors/{id}" \
  -H "Authorization: Bearer {token}"
```

### C#

```csharp
using var client = new HttpClient { BaseAddress = new Uri("https://{host}") };
client.DefaultRequestHeaders.Authorization = new AuthenticationHeaderValue("Bearer", token);

var detector = await client.GetFromJsonAsync<JsonElement>($"/api/doc-types/{docTypeId}/detectors/{detectorId}");
```

### Java

```java
import java.net.URI;
import java.net.http.HttpClient;
import java.net.http.HttpRequest;
import java.net.http.HttpResponse;

HttpClient client = HttpClient.newHttpClient();
HttpRequest request = HttpRequest.newBuilder(URI.create("https://{host}/api/doc-types/{docTypeId}/detectors/{id}"))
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
const response = await fetch("https://{host}/api/doc-types/{docTypeId}/detectors/{id}", {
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
    "https://{host}/api/doc-types/{docTypeId}/detectors/{id}",
    headers={"Authorization": "Bearer {token}"},
)
response.raise_for_status()
print(response.text)
```

## See Also

- [List Document Type Detectors](get-doc-detector-list.md)
- [Update a Document Type Detector](update-doc-detector.md)
- [API Overview](../overview.md)
