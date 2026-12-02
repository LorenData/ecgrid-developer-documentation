---
title: "Trigger Pull Acknowledgement"
---
{/* AI Attribution — Loren Data AI Use Policy §8.2 | Tool: Claude Code (Anthropic) | 2026-11-20: Add Simplify API reference page - NguyenLeVy13 */}

# Trigger Pull Acknowledgement

Starts the pull acknowledgement job for an active flow that has a step waiting for acknowledgement, instead of waiting for its schedule. The job runs in the background. Returns 404 if the flow has no such step.

## Endpoint

`POST /api/flows/{id}/trigger-pull-ack`

## Access

| | |
|---|---|
| Account token | `write`: needs the `simplify:read` and `simplify:write` scopes |
| Permission | `FlowEdit` |

## Path Parameters

| Parameter | Type | Required | Description |
|---|---|---|---|
| `id` | guid | Yes | The id of the flow. |

## Request Body

None.

## Response

`204 No Content` when the job is started. The call waits about one second before it starts.

## Errors

| Status | When |
|---|---|
| `400` | The acknowledgement job is already running or is not in a stopped state. Try again later. |
| `404` | The flow does not exist, is not active, belongs to another account, or has no step that waits for an acknowledgement; or the job is not set up. |

Authentication and permission errors are listed in the [overview](../overview.md#errors).

## Code Examples

### cURL

```bash
curl -X POST "https://{host}/api/flows/{id}/trigger-pull-ack" \
  -H "Authorization: Bearer {token}"
```

### C#

```csharp
using var client = new HttpClient { BaseAddress = new Uri("https://{host}") };
client.DefaultRequestHeaders.Authorization = new AuthenticationHeaderValue("Bearer", token);

var response = await client.PostAsync($"/api/flows/{flowId}/trigger-pull-ack", null);
response.EnsureSuccessStatusCode();
```

### Java

```java
import java.net.URI;
import java.net.http.HttpClient;
import java.net.http.HttpRequest;
import java.net.http.HttpResponse;

HttpClient client = HttpClient.newHttpClient();
HttpRequest request = HttpRequest.newBuilder(URI.create("https://{host}/api/flows/{id}/trigger-pull-ack"))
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
const response = await fetch("https://{host}/api/flows/{id}/trigger-pull-ack", {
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
    "https://{host}/api/flows/{id}/trigger-pull-ack",
    headers={"Authorization": "Bearer {token}"},
)
response.raise_for_status()
print(response.status_code)
```

## See Also

- [Trigger a Flow](trigger-flow.md)
- [Get a Flow](get-flow.md)
- [API Overview](../overview.md)
