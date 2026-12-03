---
title: "Upload an Acknowledgement for a Document"
---
{/* AI Attribution — Loren Data AI Use Policy §8.2 | Tool: Claude Code (Anthropic) | 2026-11-20: Add Simplify API reference page - NguyenLeVy13 */}

# Upload an Acknowledgement for a Document

Uploads an EDI acknowledgement file for a document sent by the authenticated caller's account, and updates the document's acknowledgement status from the file's contents. Returns 400 if the document failed.

## Endpoint

`POST /api/docs/{documentId}/van/ack`

## Access

| | |
|---|---|
| Account token | `write`: needs the `simplify:read` and `simplify:write` scopes |
| Permission | `DocumentEdit` |

## Path Parameters

| Parameter | Type | Required | Description |
|---|---|---|---|
| `documentId` | guid | Yes | The id of the document being acknowledged. Must match `documentId` in the body. |

## Request Body

| Field | Type | Required | Description |
|---|---|---|---|
| `file` | string | Yes | The acknowledgement file, base64 encoded. It must not exceed the maximum upload size and must not be a restricted file type. |
| `documentId` | guid | Yes | The id of the document. Must match the path. |

```json
{
  "file": "SVNBKjAwKi...",
  "documentId": "7d1c5e90-2b3a-4f6d-8a7e-9c0b1d2e3f4a"
}
```

## Response

`204 No Content` when the acknowledgement was processed.

## Errors

| Status | When |
|---|---|
| `400` | The ids in the path and body differ, the file is missing, too large or restricted, or the document failed. |
| `404` | The document does not exist or belongs to another account. |

Authentication and permission errors are listed in the [overview](../overview.md#errors).

## Code Examples

### cURL

```bash
curl -X POST "https://{host}/api/docs/{documentId}/van/ack" \
  -H "Authorization: Bearer {token}" \
  -H "Content-Type: application/json" \
  -d '{"file":"SVNBKjAwKi...","documentId":"7d1c5e90-2b3a-4f6d-8a7e-9c0b1d2e3f4a"}'
```

### C#

```csharp
using var client = new HttpClient { BaseAddress = new Uri("https://{host}") };
client.DefaultRequestHeaders.Authorization = new AuthenticationHeaderValue("Bearer", token);

var response = await client.PostAsJsonAsync($"/api/docs/{documentId}/van/ack", new { file = Convert.ToBase64String(ackBytes), documentId });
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
      "file": "SVNBKjAwKi...",
      "documentId": "7d1c5e90-2b3a-4f6d-8a7e-9c0b1d2e3f4a"
    }
    """;

HttpClient client = HttpClient.newHttpClient();
HttpRequest request = HttpRequest.newBuilder(URI.create("https://{host}/api/docs/{documentId}/van/ack"))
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
const response = await fetch("https://{host}/api/docs/{documentId}/van/ack", {
  method: "POST",
  headers: {
    Authorization: "Bearer {token}",
    "Content-Type": "application/json",
  },
  body: JSON.stringify({
    file: "SVNBKjAwKi...",
    documentId: "7d1c5e90-2b3a-4f6d-8a7e-9c0b1d2e3f4a",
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

response = requests.post(
    "https://{host}/api/docs/{documentId}/van/ack",
    headers={"Authorization": "Bearer {token}"},
    json={
        "file": "SVNBKjAwKi...",
        "documentId": "7d1c5e90-2b3a-4f6d-8a7e-9c0b1d2e3f4a",
    },
)
response.raise_for_status()
print(response.status_code)
```

## See Also

- [Update an Acknowledgement Status](update-ack.md)
- [Generate an EDI Acknowledgement](generate-ack.md)
- [API Overview](../overview.md)
