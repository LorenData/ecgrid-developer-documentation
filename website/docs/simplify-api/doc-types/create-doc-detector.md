---
title: "Create a Document Type Detector"
---
{/* AI Attribution — Loren Data AI Use Policy §8.2 | Tool: Claude Code (Anthropic) | 2026-11-20: Add Simplify API reference page - NguyenLeVy13 */}

# Create a Document Type Detector

Adds a detector to a document type, owned by the authenticated caller's account, and returns it. A detector identical to an existing one is rejected. The document type id in the path must match the body.

## Endpoint

`POST /api/doc-types/{docTypeId}/detectors`

## Access

| | |
|---|---|
| Account token | `write`: needs the `simplify:read` and `simplify:write` scopes |
| Permission | `DocTypeEdit` |

## Path Parameters

| Parameter | Type | Required | Description |
|---|---|---|---|
| `docTypeId` | guid | Yes | The id of the document type. It must match `docTypeId` in the body. |

## Request Body

| Field | Type | Required | Description |
|---|---|---|---|
| `docTypeId` | guid | Yes | The id of the document type. It must match the id in the path. |
| `priority` | integer | No | The order in which detectors are tried. |
| `formatType` | string | No | The format the detector applies to, such as `Xml`, `Json`, `Csv` or `Excel`. |
| `path` | string | Conditional | Required for `Xml` and `Json` (an XPath or JSON path). Required for `Excel` as a cell reference. |
| `textToFind` | string | Conditional | Required for every format except `Xml` and `Json`. |
| `enableMultiline` | boolean | No | Whether the text search spans several lines. |

```json
{
  "docTypeId": "3f1c8a52-7b40-4d1e-9a63-5e2b1c0d9f84",
  "priority": 1,
  "formatType": "Xml",
  "path": "/Order/Header/DocumentType"
}
```

## Response

`200 OK` with the new detector.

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
| `400` | `docTypeId` in the path and in the body differ, or `docTypeId` is empty. |
| `400` | `path` or `textToFind` is missing for the format, or an Excel `path` is not a valid cell reference. |
| `400` | The detector duplicates an existing detector. |

Authentication and permission errors are listed in the [overview](../overview.md#errors).

## Code Examples

### cURL

```bash
curl -X POST "https://{host}/api/doc-types/{docTypeId}/detectors" \
  -H "Authorization: Bearer {token}" \
  -H "Content-Type: application/json" \
  -d '{"docTypeId":"{docTypeId}","priority":1,"formatType":"Xml","path":"/Order/Header/DocumentType"}'
```

### C#

```csharp
using var client = new HttpClient { BaseAddress = new Uri("https://{host}") };
client.DefaultRequestHeaders.Authorization = new AuthenticationHeaderValue("Bearer", token);

var response = await client.PostAsJsonAsync($"/api/doc-types/{docTypeId}/detectors", new
{
    docTypeId,
    priority = 1,
    formatType = "Xml",
    path = "/Order/Header/DocumentType"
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
      "docTypeId": "{docTypeId}",
      "priority": 1,
      "formatType": "Xml",
      "path": "/Order/Header/DocumentType"
    }
    """;

HttpClient client = HttpClient.newHttpClient();
HttpRequest request = HttpRequest.newBuilder(URI.create("https://{host}/api/doc-types/{docTypeId}/detectors"))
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
const response = await fetch("https://{host}/api/doc-types/{docTypeId}/detectors", {
  method: "POST",
  headers: {
    Authorization: "Bearer {token}",
    "Content-Type": "application/json",
  },
  body: JSON.stringify({
    docTypeId: "{docTypeId}",
    priority: 1,
    formatType: "Xml",
    path: "/Order/Header/DocumentType",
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
    "https://{host}/api/doc-types/{docTypeId}/detectors",
    headers={"Authorization": "Bearer {token}"},
    json={
        "docTypeId": "{docTypeId}",
        "priority": 1,
        "formatType": "Xml",
        "path": "/Order/Header/DocumentType",
    },
)
response.raise_for_status()
print(response.text)
```

## See Also

- [List Document Type Detectors](get-doc-detector-list.md)
- [Update a Document Type Detector](update-doc-detector.md)
- [Delete a Document Type Detector](delete-doc-detector.md)
- [API Overview](../overview.md)
