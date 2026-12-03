---
title: "Update an Acknowledgement Status"
---
{/* AI Attribution — Loren Data AI Use Policy §8.2 | Tool: Claude Code (Anthropic) | 2026-11-20: Add Simplify API reference page - NguyenLeVy13 */}

# Update an Acknowledgement Status

Sets the acknowledgement status of an EDI document sent by the authenticated caller's account, and updates its integration status to match. Returns 404 if the document has no EDI details, and 400 if the document failed.

## Endpoint

`PUT /api/docs/{documentId}/van/ack-status`

## Access

| | |
|---|---|
| Account token | `write`: needs the `simplify:read` and `simplify:write` scopes |
| Permission | `DocumentEdit` |

## Path Parameters

| Parameter | Type | Required | Description |
|---|---|---|---|
| `documentId` | guid | Yes | The id of the document. Must match `documentId` in the body. |

## Request Body

| Field | Type | Required | Description |
|---|---|---|---|
| `documentId` | guid | Yes | The id of the document. Must match the path. |
| `ackStatus` | string | Yes | The new status: `A` (accepted), `E` (accepted with errors), `R` (rejected), `EX` (expecting acknowledgement), `M`, `W` and `X` (rejected for security or validity reasons) or `P` (partially accepted). |

```json
{
  "documentId": "7d1c5e90-2b3a-4f6d-8a7e-9c0b1d2e3f4a",
  "ackStatus": "A"
}
```

## Response

`204 No Content` when the status was updated.

## Errors

| Status | When |
|---|---|
| `400` | The ids in the path and body differ, `ackStatus` is not a valid status, or the document failed. |
| `404` | The document has no EDI details or belongs to another account. |

Authentication and permission errors are listed in the [overview](../overview.md#errors).

## Code Examples

### cURL

```bash
curl -X PUT "https://{host}/api/docs/{documentId}/van/ack-status" \
  -H "Authorization: Bearer {token}" \
  -H "Content-Type: application/json" \
  -d '{"documentId":"7d1c5e90-2b3a-4f6d-8a7e-9c0b1d2e3f4a","ackStatus":"A"}'
```

### C#

```csharp
using var client = new HttpClient { BaseAddress = new Uri("https://{host}") };
client.DefaultRequestHeaders.Authorization = new AuthenticationHeaderValue("Bearer", token);

var response = await client.PutAsJsonAsync($"/api/docs/{documentId}/van/ack-status", new { documentId, ackStatus = "A" });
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
      "documentId": "7d1c5e90-2b3a-4f6d-8a7e-9c0b1d2e3f4a",
      "ackStatus": "A"
    }
    """;

HttpClient client = HttpClient.newHttpClient();
HttpRequest request = HttpRequest.newBuilder(URI.create("https://{host}/api/docs/{documentId}/van/ack-status"))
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
const response = await fetch("https://{host}/api/docs/{documentId}/van/ack-status", {
  method: "PUT",
  headers: {
    Authorization: "Bearer {token}",
    "Content-Type": "application/json",
  },
  body: JSON.stringify({
    documentId: "7d1c5e90-2b3a-4f6d-8a7e-9c0b1d2e3f4a",
    ackStatus: "A",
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
    "https://{host}/api/docs/{documentId}/van/ack-status",
    headers={"Authorization": "Bearer {token}"},
    json={
        "documentId": "7d1c5e90-2b3a-4f6d-8a7e-9c0b1d2e3f4a",
        "ackStatus": "A",
    },
)
response.raise_for_status()
print(response.status_code)
```

## See Also

- [Upload an Acknowledgement for a Document](upload-ack-document.md)
- [Get VAN Acknowledgement Report](get-van-report.md)
- [API Overview](../overview.md)
