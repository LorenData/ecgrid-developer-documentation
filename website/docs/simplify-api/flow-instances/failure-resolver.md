---
title: "Mark a Flow Run as Failure Resolved"
---
{/* AI Attribution — Loren Data AI Use Policy §8.2 | Tool: Claude Code (Anthropic) | 2026-11-20: Add Simplify API reference page - NguyenLeVy13 */}

# Mark a Flow Run as Failure Resolved

Sets the status of a flow run owned by the authenticated caller to failure resolved and records the change in the flow run's audit events. Returns 404 if the flow run does not exist or is not owned by the caller.

## Endpoint

`PUT /api/flow-instances/{id}/failure-resolved`

## Access

| | |
|---|---|
| Account token | `write`: needs the `simplify:read` and `simplify:write` scopes |
| Permission | `FlowInstanceEdit` |

## Path Parameters

| Parameter | Type | Required | Description |
|---|---|---|---|
| `id` | guid | Yes | The id of the flow run. |

## Request Body

| Field | Type | Required | Description |
|---|---|---|---|
| `id` | guid | Yes | The id of the flow run, the same value as in the path. |

```json
{
  "id": "8a1b2c3d-4e5f-4a6b-8c7d-9e0f1a2b3c4d"
}
```

## Response

`204 No Content` when the status is changed.

## Errors

| Status | When |
|---|---|
| `400` | `id` is not a valid GUID, or the change cannot be saved. |
| `404` | The flow run does not exist or belongs to another account. |

Authentication and permission errors are listed in the [overview](../overview.md#errors).

## Code Examples

### cURL

```bash
curl -X PUT "https://{host}/api/flow-instances/{id}/failure-resolved" \
  -H "Authorization: Bearer {token}" \
  -H "Content-Type: application/json" \
  -d '{"id":"{id}"}'
```

### C#

```csharp
using var client = new HttpClient { BaseAddress = new Uri("https://{host}") };
client.DefaultRequestHeaders.Authorization = new AuthenticationHeaderValue("Bearer", token);

var response = await client.PutAsJsonAsync($"/api/flow-instances/{id}/failure-resolved", new { id });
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
      "id": "{id}"
    }
    """;

HttpClient client = HttpClient.newHttpClient();
HttpRequest request = HttpRequest.newBuilder(URI.create("https://{host}/api/flow-instances/{id}/failure-resolved"))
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
const response = await fetch("https://{host}/api/flow-instances/{id}/failure-resolved", {
  method: "PUT",
  headers: {
    Authorization: "Bearer {token}",
    "Content-Type": "application/json",
  },
  body: JSON.stringify({ id: "{id}" }),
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
    "https://{host}/api/flow-instances/{id}/failure-resolved",
    headers={"Authorization": "Bearer {token}"},
    json={"id": "{id}"},
)
response.raise_for_status()
print(response.status_code)
```

## See Also

- [Execute Bulk Action on Flow Runs](bulk-action-flow-instance.md)
- [Reprocess a Flow Run Document](rerun-flow-instance.md)
- [API Overview](../overview.md)
