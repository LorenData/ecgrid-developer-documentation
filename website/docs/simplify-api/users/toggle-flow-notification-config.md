---
title: "Toggle Flow Notification Setting"
---
{/* AI Attribution — Loren Data AI Use Policy §8.2 | Tool: Claude Code (Anthropic) | 2026-11-20: Add Simplify API reference page - NguyenLeVy13 */}

# Toggle Flow Notification Setting

Switches a flow notification setting of the authenticated caller between enabled and disabled. The type is `Rejected` or `FlowNotMatched`.

## Endpoint

`PUT /api/users/current/flow-notification-config/toggle/{type}`

## Access

| | |
|---|---|
| Account token | `write`: needs the `simplify:read` and `simplify:write` scopes |
| Permission | `UserEdit` |

## Path Parameters

| Parameter | Type | Required | Description |
|---|---|---|---|
| `type` | string | Yes | `Rejected` or `FlowNotMatched`. |

## Request Body

None.

## Response

`204 No Content` when the setting is switched.

## Errors

| Status | When |
|---|---|
| `400` | `type` is not `Rejected` or `FlowNotMatched`. |
| `404` | The authenticated caller cannot be found. |

Authentication and permission errors are listed in the [overview](../overview.md#errors).

## Code Examples

### cURL

```bash
curl -X PUT "https://{host}/api/users/current/flow-notification-config/toggle/{type}" \
  -H "Authorization: Bearer {token}"
```

### C#

```csharp
using var client = new HttpClient { BaseAddress = new Uri("https://{host}") };
client.DefaultRequestHeaders.Authorization = new AuthenticationHeaderValue("Bearer", token);

var response = await client.PutAsync($"/api/users/current/flow-notification-config/toggle/{type}", null);
response.EnsureSuccessStatusCode();
```

### Java

```java
import java.net.URI;
import java.net.http.HttpClient;
import java.net.http.HttpRequest;
import java.net.http.HttpResponse;

HttpClient client = HttpClient.newHttpClient();
HttpRequest request = HttpRequest.newBuilder(URI.create("https://{host}/api/users/current/flow-notification-config/toggle/{type}"))
    .header("Authorization", "Bearer {token}")
    .PUT(HttpRequest.BodyPublishers.noBody())
    .build();

HttpResponse<String> response = client.send(request, HttpResponse.BodyHandlers.ofString());
if (response.statusCode() >= 400) {
    throw new IllegalStateException(response.statusCode() + " " + response.body());
}
System.out.println(response.statusCode());
```

### Node.js

```javascript
const response = await fetch("https://{host}/api/users/current/flow-notification-config/toggle/{type}", {
  method: "PUT",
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

response = requests.put(
    "https://{host}/api/users/current/flow-notification-config/toggle/{type}",
    headers={"Authorization": "Bearer {token}"},
)
response.raise_for_status()
print(response.status_code)
```

## See Also

- [Get Flow Notification Setting](get-flow-notification-config.md)
- [API Overview](../overview.md)
