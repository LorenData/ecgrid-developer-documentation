---
title: "Dismiss a Notification"
---
{/* AI Attribution — Loren Data AI Use Policy §8.2 | Tool: Claude Code (Anthropic) | 2026-11-20: Add Simplify API reference page - NguyenLeVy13 */}

# Dismiss a Notification

Marks a notification as dismissed for the authenticated caller. The notification id in the path must match the id in the body.

## Endpoint

`PUT /api/notifications/{notificationId}/dismiss`

## Access

| | |
|---|---|
| Account token | `write`: needs the `simplify:read` and `simplify:write` scopes |
| Permission | `NotificationRead` |

## Path Parameters

| Parameter | Type | Required | Description |
|---|---|---|---|
| `notificationId` | guid | Yes | The id of the notification. |

## Request Body

| Field | Type | Required | Description |
|---|---|---|---|
| `notificationId` | guid | Yes | The id of the notification. Must be the same as in the path. |

```json
{
  "notificationId": "c41d7e90-3a6b-4e2f-9b58-1f0a2d6c8e73"
}
```

## Response

`204 No Content` when the notification is dismissed.

## Errors

| Status | When |
|---|---|
| `400` | The id in the path and in the body differ. |

Authentication and permission errors are listed in the [overview](../overview.md#errors).

## Code Examples

### cURL

```bash
curl -X PUT "https://{host}/api/notifications/{notificationId}/dismiss" \
  -H "Authorization: Bearer {token}" \
  -H "Content-Type: application/json" \
  -d '{"notificationId": "c41d7e90-3a6b-4e2f-9b58-1f0a2d6c8e73"}'
```

### C#

```csharp
using var client = new HttpClient { BaseAddress = new Uri("https://{host}") };
client.DefaultRequestHeaders.Authorization = new AuthenticationHeaderValue("Bearer", token);

var response = await client.PutAsJsonAsync($"/api/notifications/{notificationId}/dismiss", new
{
    notificationId = "c41d7e90-3a6b-4e2f-9b58-1f0a2d6c8e73",
});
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
      "notificationId": "c41d7e90-3a6b-4e2f-9b58-1f0a2d6c8e73"
    }
    """;

HttpClient client = HttpClient.newHttpClient();
HttpRequest request = HttpRequest.newBuilder(URI.create("https://{host}/api/notifications/{notificationId}/dismiss"))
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
const response = await fetch("https://{host}/api/notifications/{notificationId}/dismiss", {
  method: "PUT",
  headers: {
    Authorization: "Bearer {token}",
    "Content-Type": "application/json",
  },
  body: JSON.stringify({ notificationId: "c41d7e90-3a6b-4e2f-9b58-1f0a2d6c8e73" }),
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
    "https://{host}/api/notifications/{notificationId}/dismiss",
    headers={"Authorization": "Bearer {token}"},
    json={"notificationId": "c41d7e90-3a6b-4e2f-9b58-1f0a2d6c8e73"},
)
response.raise_for_status()
print(response.status_code)
```

## See Also

- [List Banner Notifications](get-banner-notifications.md)
- [Get Notification Detail](get-notification-detail.md)
- [API Overview](../overview.md)
