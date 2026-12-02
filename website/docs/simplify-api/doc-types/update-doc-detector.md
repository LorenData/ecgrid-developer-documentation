---
title: "Update a Document Type Detector"
---
{/* AI Attribution — Loren Data AI Use Policy §8.2 | Tool: Claude Code (Anthropic) | 2026-11-20: Add Simplify API reference page - NguyenLeVy13 */}

# Update a Document Type Detector

Replaces the settings of a detector created by the authenticated caller's account. The ids in the path must match the body. A change that makes it identical to another detector is rejected.

## Endpoint

`PUT /api/doc-types/{docTypeId}/detectors/{id}`

## Access

| | |
|---|---|
| Account token | `write`: needs the `simplify:read` and `simplify:write` scopes |
| Permission | `DocTypeEdit` |

## Path Parameters

| Parameter | Type | Required | Description |
|---|---|---|---|
| `docTypeId` | guid | Yes | The id of the document type. It must match `docTypeId` in the body. |
| `id` | guid | Yes | The id of the detector. It must match `id` in the body. |

## Request Body

| Field | Type | Required | Description |
|---|---|---|---|
| `id` | guid | Yes | The id of the detector. |
| `docTypeId` | guid | Yes | The id of the document type. |
| `priority` | integer | No | The order in which detectors are tried. |
| `formatType` | string | No | The format the detector applies to, such as `Xml`, `Json`, `Csv` or `Excel`. |
| `path` | string | Conditional | Required for `Xml` and `Json` (an XPath or JSON path). Required for `Excel` as a cell reference. |
| `textToFind` | string | Conditional | Required for every format except `Xml` and `Json`. |
| `enableMultiLine` | boolean | No | Whether the text search spans several lines. |

```json
{
  "id": "8a2d5c61-90b3-4e7f-b1a4-6c3d2e1f0a95",
  "docTypeId": "3f1c8a52-7b40-4d1e-9a63-5e2b1c0d9f84",
  "priority": 1,
  "formatType": "Csv",
  "textToFind": "PURCHASE ORDER",
  "enableMultiLine": false
}
```

## Response

`204 No Content` when the detector is updated.

## Errors

| Status | When |
|---|---|
| `400` | `id` or `docTypeId` in the path and in the body differ, or `id` is empty. |
| `400` | `path` or `textToFind` is missing for the format, or an Excel `path` is not a valid cell reference. |
| `400` | The detector duplicates an existing detector. |
| `404` | The detector does not exist or was not created by the authenticated caller's account. |

Authentication and permission errors are listed in the [overview](../overview.md#errors).

## Code Examples

### cURL

```bash
curl -X PUT "https://{host}/api/doc-types/{docTypeId}/detectors/{id}" \
  -H "Authorization: Bearer {token}" \
  -H "Content-Type: application/json" \
  -d '{"id":"{id}","docTypeId":"{docTypeId}","priority":1,"formatType":"Csv","textToFind":"PURCHASE ORDER"}'
```

### C#

```csharp
using var client = new HttpClient { BaseAddress = new Uri("https://{host}") };
client.DefaultRequestHeaders.Authorization = new AuthenticationHeaderValue("Bearer", token);

var response = await client.PutAsJsonAsync($"/api/doc-types/{docTypeId}/detectors/{detectorId}", new
{
    id = detectorId,
    docTypeId,
    priority = 1,
    formatType = "Csv",
    textToFind = "PURCHASE ORDER"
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
      "docTypeId": "{docTypeId}",
      "priority": 1,
      "formatType": "Csv",
      "textToFind": "PURCHASE ORDER"
    }
    """;

HttpClient client = HttpClient.newHttpClient();
HttpRequest request = HttpRequest.newBuilder(URI.create("https://{host}/api/doc-types/{docTypeId}/detectors/{id}"))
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
const response = await fetch("https://{host}/api/doc-types/{docTypeId}/detectors/{id}", {
  method: "PUT",
  headers: {
    Authorization: "Bearer {token}",
    "Content-Type": "application/json",
  },
  body: JSON.stringify({
    id: "{id}",
    docTypeId: "{docTypeId}",
    priority: 1,
    formatType: "Csv",
    textToFind: "PURCHASE ORDER",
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
    "https://{host}/api/doc-types/{docTypeId}/detectors/{id}",
    headers={"Authorization": "Bearer {token}"},
    json={
        "id": "{id}",
        "docTypeId": "{docTypeId}",
        "priority": 1,
        "formatType": "Csv",
        "textToFind": "PURCHASE ORDER",
    },
)
response.raise_for_status()
print(response.status_code)
```

## See Also

- [Get a Document Type Detector](get-doc-detector.md)
- [Create a Document Type Detector](create-doc-detector.md)
- [Delete a Document Type Detector](delete-doc-detector.md)
- [API Overview](../overview.md)
