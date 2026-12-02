---
title: "Reprocess a Rejected Document"
---
{/* AI Attribution — Loren Data AI Use Policy §8.2 | Tool: Claude Code (Anthropic) | 2026-11-20: Add Simplify API reference page - NguyenLeVy13 */}

# Reprocess a Rejected Document

Sends a document visible to the authenticated caller through processing again: its error and EDI details are cleared, its status is set back to pending and it is queued. Returns 400 if the document is already pending or accepted, or cannot be traced to its trigger connection.

## Endpoint

`POST /api/docs/{DocumentId}/reprocess`

## Access

| | |
|---|---|
| Account token | `write`: needs the `simplify:read` and `simplify:write` scopes |
| Permission | `DocumentEdit` |

## Path Parameters

| Parameter | Type | Required | Description |
|---|---|---|---|
| `DocumentId` | guid | Yes | The id of the document. |

## Request Body

None.

## Response

`200 OK` with the id of the queued document.

```json
{
  "documentId": "7d1c5e90-2b3a-4f6d-8a7e-9c0b1d2e3f4a"
}
```

| Field | Type | Description |
|---|---|---|
| `documentId` | guid | The id of the document that was queued again. |

## Errors

| Status | When |
|---|---|
| `400` | The document cannot be reprocessed: it is still pending or accepted, or it has no sender or no connection to process it with. |
| `404` | The document does not exist. |

Authentication and permission errors are listed in the [overview](../overview.md#errors).

## Code Examples

### cURL

```bash
curl -X POST "https://{host}/api/docs/{documentId}/reprocess" \
  -H "Authorization: Bearer {token}"
```

### C#

```csharp
using var client = new HttpClient { BaseAddress = new Uri("https://{host}") };
client.DefaultRequestHeaders.Authorization = new AuthenticationHeaderValue("Bearer", token);

var response = await client.PostAsync($"/api/docs/{documentId}/reprocess", null);
response.EnsureSuccessStatusCode();
var json = await response.Content.ReadAsStringAsync();
```

### Java

```java
import java.net.URI;
import java.net.http.HttpClient;
import java.net.http.HttpRequest;
import java.net.http.HttpResponse;

HttpClient client = HttpClient.newHttpClient();
HttpRequest request = HttpRequest.newBuilder(URI.create("https://{host}/api/docs/{documentId}/reprocess"))
    .header("Authorization", "Bearer {token}")
    .POST(HttpRequest.BodyPublishers.noBody())
    .build();

HttpResponse<String> response = client.send(request, HttpResponse.BodyHandlers.ofString());
if (response.statusCode() >= 400) {
    throw new IllegalStateException(response.statusCode() + " " + response.body());
}
System.out.println(response.body());
```

### Node.js

```javascript
const response = await fetch("https://{host}/api/docs/{documentId}/reprocess", {
  method: "POST",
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

response = requests.post(
    "https://{host}/api/docs/{documentId}/reprocess",
    headers={"Authorization": "Bearer {token}"},
)
response.raise_for_status()
print(response.text)
```

## See Also

- [Reprocess Documents in Bulk](bulk-action-reject-document.md)
- [Get Rejected Documents with Filtering and Pagination](get-rejected-document-data-grid.md)
- [API Overview](../overview.md)
