---
title: "Reprocess a Flow Run Document"
---
{/* AI Attribution — Loren Data AI Use Policy §8.2 | Tool: Claude Code (Anthropic) | 2026-11-20: Add Simplify API reference page - NguyenLeVy13 */}

# Reprocess a Flow Run Document

Resets the document and the steps after it in the flow run owned by the authenticated caller, then runs them again in the background. Returns 404 if the flow run or document is not found, and 400 if the document cannot be reprocessed, for example when it is still pending or is a trigger document.

## Endpoint

`POST /api/flow-instances/{flowInstanceId}/doc/{documentId}/reprocess`

## Access

| | |
|---|---|
| Account token | `write`: needs the `simplify:read` and `simplify:write` scopes |
| Permission | `FlowInstanceEdit` |

## Path Parameters

| Parameter | Type | Required | Description |
|---|---|---|---|
| `flowInstanceId` | guid | Yes | The id of the flow run. Must equal `flowInstanceId` in the body. |
| `documentId` | guid | Yes | The id of the document to reprocess. Must equal `documentId` in the body. |

## Request Body

| Field | Type | Required | Description |
|---|---|---|---|
| `flowInstanceId` | guid | Yes | The flow run. Must equal the path value. |
| `documentId` | guid | Yes | The document. Must not be empty and must equal the path value. |

```json
{
  "flowInstanceId": "8a1b2c3d-4e5f-4a6b-8c7d-9e0f1a2b3c4d",
  "documentId": "3f2b8c1e-7a4d-4e5b-9c0a-1d2e3f4a5b6c"
}
```

## Response

`204 No Content` when the documents are reset and queued to run again. The flow run goes back to `Pending`.

## Errors

| Status | When |
|---|---|
| `400` | The ids in the path and body differ, `documentId` is empty, or the document cannot be reprocessed (it is pending, accepted, a trigger document, or its step was deleted). |
| `404` | The flow run or the document does not exist in the caller's account. |

Authentication and permission errors are listed in the [overview](../overview.md#errors).

## Code Examples

### cURL

```bash
curl -X POST "https://{host}/api/flow-instances/{flowInstanceId}/doc/{documentId}/reprocess" \
  -H "Authorization: Bearer {token}" \
  -H "Content-Type: application/json" \
  -d '{"flowInstanceId":"{flowInstanceId}","documentId":"{documentId}"}'
```

### C#

```csharp
using var client = new HttpClient { BaseAddress = new Uri("https://{host}") };
client.DefaultRequestHeaders.Authorization = new AuthenticationHeaderValue("Bearer", token);

var response = await client.PostAsJsonAsync(
    $"/api/flow-instances/{flowInstanceId}/doc/{documentId}/reprocess",
    new { flowInstanceId, documentId });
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
      "flowInstanceId": "{flowInstanceId}",
      "documentId": "{documentId}"
    }
    """;

HttpClient client = HttpClient.newHttpClient();
HttpRequest request = HttpRequest.newBuilder(URI.create("https://{host}/api/flow-instances/{flowInstanceId}/doc/{documentId}/reprocess"))
    .header("Authorization", "Bearer {token}")
    .header("Content-Type", "application/json")
    .POST(HttpRequest.BodyPublishers.ofString(body))
    .build();

HttpResponse<String> response = client.send(request, HttpResponse.BodyHandlers.ofString());
if (response.statusCode() >= 400) {
    throw new IllegalStateException(response.statusCode() + " " + response.body());
}
System.out.println(response.statusCode());
```

### Node.js

```javascript
const response = await fetch("https://{host}/api/flow-instances/{flowInstanceId}/doc/{documentId}/reprocess", {
  method: "POST",
  headers: {
    Authorization: "Bearer {token}",
    "Content-Type": "application/json",
  },
  body: JSON.stringify({ flowInstanceId: "{flowInstanceId}", documentId: "{documentId}" }),
});
if (!response.ok) {
  throw new Error(`${response.status} ${await response.text()}`);
}
console.log(response.status);
```

### Python

```python
import requests

response = requests.post(
    "https://{host}/api/flow-instances/{flowInstanceId}/doc/{documentId}/reprocess",
    headers={"Authorization": "Bearer {token}"},
    json={"flowInstanceId": "{flowInstanceId}", "documentId": "{documentId}"},
)
response.raise_for_status()
print(response.status_code)
```

## See Also

- [Execute Bulk Action on Flow Runs](bulk-action-flow-instance.md)
- [Get Flow Runs with Filtering and Pagination](get-flow-instance-data-grid.md)
- [API Overview](../overview.md)
