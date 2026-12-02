---
title: "Get Notification Detail"
---
{/* AI Attribution — Loren Data AI Use Policy §8.2 | Tool: Claude Code (Anthropic) | 2026-11-20: Add Simplify API reference page - NguyenLeVy13 */}

# Get Notification Detail

Returns the banner message and full body of a notification, and marks it as viewed by the authenticated caller. Returns 404 if the notification does not exist or has no detail content.

## Endpoint

`GET /api/notifications/{id}/detail`

## Access

| | |
|---|---|
| Account token | `write`: needs the `simplify:read` and `simplify:write` scopes |
| Permission | `NotificationRead` |

## Path Parameters

| Parameter | Type | Required | Description |
|---|---|---|---|
| `id` | guid | Yes | The id of the notification. |

## Response

`200 OK` with the notification.

```json
{
  "id": "c41d7e90-3a6b-4e2f-9b58-1f0a2d6c8e73",
  "bannerMessage": "Scheduled maintenance on Saturday 02:00 UTC.",
  "notificationBody": "PGgxPk1haW50ZW5hbmNlPC9oMT4="
}
```

| Field | Type | Description |
|---|---|---|
| `id` | guid | Id of the notification. |
| `bannerMessage` | string | Banner text. |
| `notificationBody` | string | The full notification content, base64 encoded (HTML). |

## Errors

| Status | When |
|---|---|
| `404` | The notification does not exist or has no detail content. |

Authentication and permission errors are listed in the [overview](../overview.md#errors).

## Code Examples

### cURL

```bash
curl "https://{host}/api/notifications/{id}/detail" \
  -H "Authorization: Bearer {token}"
```

### C#

```csharp
using var client = new HttpClient { BaseAddress = new Uri("https://{host}") };
client.DefaultRequestHeaders.Authorization = new AuthenticationHeaderValue("Bearer", token);

var response = await client.GetAsync($"/api/notifications/{id}/detail");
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
HttpRequest request = HttpRequest.newBuilder(URI.create("https://{host}/api/notifications/{id}/detail"))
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
const response = await fetch("https://{host}/api/notifications/{id}/detail", {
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
    "https://{host}/api/notifications/{id}/detail",
    headers={"Authorization": "Bearer {token}"},
)
response.raise_for_status()
print(response.text)
```

## See Also

- [List Banner Notifications](get-banner-notifications.md)
- [Dismiss a Notification](dismiss-notification.md)
- [API Overview](../overview.md)
