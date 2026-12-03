---
title: "Get Flow Notification Setting"
---
{/* AI Attribution — Loren Data AI Use Policy §8.2 | Tool: Claude Code (Anthropic) | 2026-11-20: Add Simplify API reference page - NguyenLeVy13 */}

# Get Flow Notification Setting

Returns whether the given flow notification setting is enabled for the authenticated caller. The type is `Rejected` or `FlowNotMatched`; a setting that was never saved reads as disabled.

## Endpoint

`GET /api/users/current/flow-notification-config/{type}`

## Access

| | |
|---|---|
| Account token | `read`: needs the `simplify:read` scope |
| Permission | `UserEdit` |

## Path Parameters

| Parameter | Type | Required | Description |
|---|---|---|---|
| `type` | string | Yes | `Rejected` or `FlowNotMatched`. |

## Response

`200 OK` with the setting.

```json
{
  "isEnable": true
}
```

| Field | Type | Description |
|---|---|---|
| `isEnable` | boolean | Whether the setting is switched on. |

## Errors

| Status | When |
|---|---|
| `400` | `type` is not `Rejected` or `FlowNotMatched`. |

Authentication and permission errors are listed in the [overview](../overview.md#errors).

## Code Examples

### cURL

```bash
curl "https://{host}/api/users/current/flow-notification-config/{type}" \
  -H "Authorization: Bearer {token}"
```

### C#

```csharp
using var client = new HttpClient { BaseAddress = new Uri("https://{host}") };
client.DefaultRequestHeaders.Authorization = new AuthenticationHeaderValue("Bearer", token);

var response = await client.GetAsync($"/api/users/current/flow-notification-config/{type}");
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
HttpRequest request = HttpRequest.newBuilder(URI.create("https://{host}/api/users/current/flow-notification-config/{type}"))
    .header("Authorization", "Bearer {token}")
    .GET()
    .build();

HttpResponse<String> response = client.send(request, HttpResponse.BodyHandlers.ofString());
if (response.statusCode() >= 400) {
    throw new IllegalStateException(response.statusCode() + " " + response.body());
}
System.out.println(response.body());
```

### Node.js

```javascript
const response = await fetch("https://{host}/api/users/current/flow-notification-config/{type}", {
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

response = requests.get(
    "https://{host}/api/users/current/flow-notification-config/{type}",
    headers={"Authorization": "Bearer {token}"},
)
response.raise_for_status()
print(response.text)
```

## See Also

- [Toggle Flow Notification Setting](toggle-flow-notification-config.md)
- [API Overview](../overview.md)
