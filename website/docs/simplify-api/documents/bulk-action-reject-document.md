---
title: "Reprocess Documents in Bulk"
---
{/* AI Attribution — Loren Data AI Use Policy §8.2 | Tool: Claude Code (Anthropic) | 2026-11-20: Add Simplify API reference page - NguyenLeVy13 */}

# Reprocess Documents in Bulk

Sends each listed document through processing again and returns the IDs of the documents that were queued. Documents that cannot be reprocessed, such as pending or accepted ones, are skipped and left out of the response. `actionType` must be `Reprocess` and match the body.

## Endpoint

`POST /api/docs/bulk-action/{actionType}`

## Access

| | |
|---|---|
| Account token | `write`: needs the `simplify:read` and `simplify:write` scopes |
| Permission | `DocumentEdit` |

## Path Parameters

| Parameter | Type | Required | Description |
|---|---|---|---|
| `actionType` | string | Yes | The bulk action. Must be `Reprocess` and must match `bulkActionType` in the body. |

## Request Body

| Field | Type | Required | Description |
|---|---|---|---|
| `bulkActionType` | string | Yes | Must be `Reprocess`. |
| `documentIds` | array | Yes | The ids of the documents to reprocess. Must not be empty. |

```json
{
  "bulkActionType": "Reprocess",
  "documentIds": ["7d1c5e90-2b3a-4f6d-8a7e-9c0b1d2e3f4a", "0b6f4a52-3c1e-4d0a-9a51-6a3f2c9d7e10"]
}
```

## Response

`200 OK` with the ids of the documents that were queued again.

```json
{
  "documentIds": ["7d1c5e90-2b3a-4f6d-8a7e-9c0b1d2e3f4a"]
}
```

| Field | Type | Description |
|---|---|---|
| `documentIds` | array | The ids of the documents that were queued again. Documents that were skipped are not listed. |

## Errors

| Status | When |
|---|---|
| `400` | The `actionType` in the path differs from `bulkActionType` in the body, `bulkActionType` is not `Reprocess`, or `documentIds` is empty. |

Authentication and permission errors are listed in the [overview](../overview.md#errors).

## Code Examples

### cURL

```bash
curl -X POST "https://{host}/api/docs/bulk-action/Reprocess" \
  -H "Authorization: Bearer {token}" \
  -H "Content-Type: application/json" \
  -d '{"bulkActionType":"Reprocess","documentIds":["7d1c5e90-2b3a-4f6d-8a7e-9c0b1d2e3f4a"]}'
```

### C#

```csharp
using var client = new HttpClient { BaseAddress = new Uri("https://{host}") };
client.DefaultRequestHeaders.Authorization = new AuthenticationHeaderValue("Bearer", token);

var response = await client.PostAsJsonAsync("/api/docs/bulk-action/Reprocess", new { bulkActionType = "Reprocess", documentIds = new[] { documentId } });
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
      "bulkActionType": "Reprocess",
      "documentIds": [
        "7d1c5e90-2b3a-4f6d-8a7e-9c0b1d2e3f4a"
      ]
    }
    """;

HttpClient client = HttpClient.newHttpClient();
HttpRequest request = HttpRequest.newBuilder(URI.create("https://{host}/api/docs/bulk-action/Reprocess"))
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
const response = await fetch("https://{host}/api/docs/bulk-action/Reprocess", {
  method: "POST",
  headers: {
    Authorization: "Bearer {token}",
    "Content-Type": "application/json",
  },
  body: JSON.stringify({
    bulkActionType: "Reprocess",
    documentIds: ["7d1c5e90-2b3a-4f6d-8a7e-9c0b1d2e3f4a"],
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
    "https://{host}/api/docs/bulk-action/Reprocess",
    headers={"Authorization": "Bearer {token}"},
    json={
        "bulkActionType": "Reprocess",
        "documentIds": ["7d1c5e90-2b3a-4f6d-8a7e-9c0b1d2e3f4a"],
    },
)
response.raise_for_status()
print(response.text)
```

## See Also

- [Reprocess a Rejected Document](rerun-rejected-document.md)
- [Get Rejected Documents with Filtering and Pagination](get-rejected-document-data-grid.md)
- [API Overview](../overview.md)
