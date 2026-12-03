---
title: "Resend an Acknowledgement"
---
{/* AI Attribution — Loren Data AI Use Policy §8.2 | Tool: Claude Code (Anthropic) | 2026-11-20: Add Simplify API reference page - NguyenLeVy13 */}

# Resend an Acknowledgement

Sends the stored EDI acknowledgement of a received document to its sender again over the flow's connection, and records the new send time. Returns 400 if the document is not an eligible trigger document or acknowledgements are not enabled for it.

## Endpoint

`POST /api/docs/{DocumentId}/resend-ack`

## Access

| | |
|---|---|
| Account token | `write`: needs the `simplify:read` and `simplify:write` scopes |
| Permission | `DocumentEdit` |

## Path Parameters

| Parameter | Type | Required | Description |
|---|---|---|---|
| `DocumentId` | guid | Yes | The id of the received document. |

## Request Body

None.

## Response

`204 No Content` when the acknowledgement was sent.

## Errors

| Status | When |
|---|---|
| `400` | The acknowledgement cannot be resent for this document: it was not received by a trigger step, it is an internal test, its acknowledgement direction is `Receive`, or acknowledgements are not enabled for it. |
| `404` | The document does not exist, it has no stored acknowledgement, or it has no connection. |

Authentication and permission errors are listed in the [overview](../overview.md#errors).

## Code Examples

### cURL

```bash
curl -X POST "https://{host}/api/docs/{documentId}/resend-ack" \
  -H "Authorization: Bearer {token}"
```

### C#

```csharp
using var client = new HttpClient { BaseAddress = new Uri("https://{host}") };
client.DefaultRequestHeaders.Authorization = new AuthenticationHeaderValue("Bearer", token);

var response = await client.PostAsync($"/api/docs/{documentId}/resend-ack", null);
response.EnsureSuccessStatusCode();
```

### Java

```java
import java.net.URI;
import java.net.http.HttpClient;
import java.net.http.HttpRequest;
import java.net.http.HttpResponse;

HttpClient client = HttpClient.newHttpClient();
HttpRequest request = HttpRequest.newBuilder(URI.create("https://{host}/api/docs/{documentId}/resend-ack"))
    .header("Authorization", "Bearer {token}")
    .POST(HttpRequest.BodyPublishers.noBody())
    .build();

HttpResponse<String> response = client.send(request, HttpResponse.BodyHandlers.ofString());
if (response.statusCode() >= 400) {
    throw new IllegalStateException(response.statusCode() + " " + response.body());
}
System.out.println(response.statusCode());
```

### Node.js

```javascript
const response = await fetch("https://{host}/api/docs/{documentId}/resend-ack", {
  method: "POST",
  headers: {
    Authorization: "Bearer {token}",
  },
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
    "https://{host}/api/docs/{documentId}/resend-ack",
    headers={"Authorization": "Bearer {token}"},
)
response.raise_for_status()
print(response.status_code)
```

## See Also

- [Generate an EDI Acknowledgement](generate-ack.md)
- [Upload an Acknowledgement for a Document](upload-ack-document.md)
- [API Overview](../overview.md)
