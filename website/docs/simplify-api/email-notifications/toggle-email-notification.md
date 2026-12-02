---
title: "Enable or Disable an Email Notification"
---
{/* AI Attribution — Loren Data AI Use Policy §8.2 | Tool: Claude Code (Anthropic) | 2026-11-20: Add Simplify API reference page - NguyenLeVy13 */}

# Enable or Disable an Email Notification

Switches an email notification owned by the authenticated caller between enabled and disabled. Returns 404 if the notification does not exist or is not owned by the caller.

## Endpoint

`PUT /api/email-notifications/{id}/toggle`

## Access

| | |
|---|---|
| Account token | `write`: needs the `simplify:read` and `simplify:write` scopes |
| Permission | `UserEdit` |

## Path Parameters

| Parameter | Type | Required | Description |
|---|---|---|---|
| `id` | guid | Yes | The id of the notification. |

## Request Body

None.

## Response

`204 No Content` when the state is switched.

## Errors

| Status | When |
|---|---|
| `404` | The notification does not exist or does not belong to the caller. |

Authentication and permission errors are listed in the [overview](../overview.md#errors).

## Code Examples

### cURL

```bash
curl -X PUT "https://{host}/api/email-notifications/{id}/toggle" \
  -H "Authorization: Bearer {token}"
```

### C#

```csharp
using var client = new HttpClient { BaseAddress = new Uri("https://{host}") };
client.DefaultRequestHeaders.Authorization = new AuthenticationHeaderValue("Bearer", token);

var response = await client.PutAsync($"/api/email-notifications/{id}/toggle", null);
response.EnsureSuccessStatusCode();
```

### Java

```java
import java.net.URI;
import java.net.http.HttpClient;
import java.net.http.HttpRequest;
import java.net.http.HttpResponse;

HttpClient client = HttpClient.newHttpClient();
HttpRequest request = HttpRequest.newBuilder(URI.create("https://{host}/api/email-notifications/{id}/toggle"))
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
const response = await fetch("https://{host}/api/email-notifications/{id}/toggle", {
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
    "https://{host}/api/email-notifications/{id}/toggle",
    headers={"Authorization": "Bearer {token}"},
)
response.raise_for_status()
print(response.status_code)
```

## See Also

- [Update an Email Notification](update-email-notification.md)
- [Get Email Notifications with Filtering and Pagination](get-email-notification-data-grid.md)
- [API Overview](../overview.md)
