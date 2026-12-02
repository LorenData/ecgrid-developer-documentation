---
title: "Update a Document's Integration Status"
---
{/* AI Attribution — Loren Data AI Use Policy §8.2 | Tool: Claude Code (Anthropic) | 2026-11-20: Add Simplify API reference page - NguyenLeVy13 */}

# Update a Document's Integration Status

Reports whether the receiving system accepted or failed a document sent by the authenticated caller's account. Only completed, non-EDI documents produced by an action step can be updated; `failureReason` is required when the status is `Failed`. Returns the resulting status and whether a notification was triggered.

## Endpoint

`PUT /api/docs/{documentId}/integration-status`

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
| `integrationStatus` | string | Yes | `Accepted` or `Failed`. Not case-sensitive. |
| `failureReason` | string | No | Why the delivery failed. Required when `integrationStatus` is `Failed`; ignored otherwise. |

```json
{
  "documentId": "7d1c5e90-2b3a-4f6d-8a7e-9c0b1d2e3f4a",
  "integrationStatus": "Failed",
  "failureReason": "Order rejected by the warehouse system."
}
```

## Response

`200 OK` with the updated status.

```json
{
  "documentId": "7d1c5e90-2b3a-4f6d-8a7e-9c0b1d2e3f4a",
  "integrationStatus": "Failed",
  "failureReason": "Order rejected by the warehouse system.",
  "updatedOn": "2026-10-29T09:12:44Z",
  "notificationTriggered": true
}
```

| Field | Type | Description |
|---|---|---|
| `documentId` | guid | The document id. |
| `integrationStatus` | string | The stored integration status. |
| `failureReason` | string | The failure reason. Omitted unless the status is `Failed`. |
| `updatedOn` | date-time | When the document was last modified. |
| `notificationTriggered` | boolean | Whether this update triggered a notification. |

## Errors

| Status | When |
|---|---|
| `400` | The ids in the path and body differ, `integrationStatus` is not `Accepted` or `Failed`, a failure reason is missing for `Failed`, the document was not produced by an action step, is not completed, or is an EDI document. |
| `404` | The document does not exist or belongs to another account. |

Authentication and permission errors are listed in the [overview](../overview.md#errors).

## Code Examples

### cURL

```bash
curl -X PUT "https://{host}/api/docs/{documentId}/integration-status" \
  -H "Authorization: Bearer {token}" \
  -H "Content-Type: application/json" \
  -d '{"documentId":"7d1c5e90-2b3a-4f6d-8a7e-9c0b1d2e3f4a","integrationStatus":"Failed","failureReason":"Order rejected by the warehouse system."}'
```

### C#

```csharp
using var client = new HttpClient { BaseAddress = new Uri("https://{host}") };
client.DefaultRequestHeaders.Authorization = new AuthenticationHeaderValue("Bearer", token);

var response = await client.PutAsJsonAsync($"/api/docs/{documentId}/integration-status", new { documentId, integrationStatus = "Failed", failureReason = "Order rejected by the warehouse system." });
response.EnsureSuccessStatusCode();
var json = await response.Content.ReadAsStringAsync();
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
      "integrationStatus": "Failed",
      "failureReason": "Order rejected by the warehouse system."
    }
    """;

HttpClient client = HttpClient.newHttpClient();
HttpRequest request = HttpRequest.newBuilder(URI.create("https://{host}/api/docs/{documentId}/integration-status"))
    .header("Authorization", "Bearer {token}")
    .header("Content-Type", "application/json")
    .PUT(HttpRequest.BodyPublishers.ofString(body))
    .build();

HttpResponse<String> response = client.send(request, HttpResponse.BodyHandlers.ofString());
if (response.statusCode() >= 400) {
    throw new IllegalStateException(response.statusCode() + " " + response.body());
}
System.out.println(response.body());
```

### Node.js

```javascript
const response = await fetch("https://{host}/api/docs/{documentId}/integration-status", {
  method: "PUT",
  headers: {
    Authorization: "Bearer {token}",
    "Content-Type": "application/json",
  },
  body: JSON.stringify({
    documentId: "7d1c5e90-2b3a-4f6d-8a7e-9c0b1d2e3f4a",
    integrationStatus: "Failed",
    failureReason: "Order rejected by the warehouse system.",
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

response = requests.put(
    "https://{host}/api/docs/{documentId}/integration-status",
    headers={"Authorization": "Bearer {token}"},
    json={
        "documentId": "7d1c5e90-2b3a-4f6d-8a7e-9c0b1d2e3f4a",
        "integrationStatus": "Failed",
        "failureReason": "Order rejected by the warehouse system.",
    },
)
response.raise_for_status()
print(response.text)
```

## See Also

- [List Documents Waiting for Download](get-simplify-api-documents.md)
- [Download Document Content as Base64](download-byte-content.md)
- [API Overview](../overview.md)
