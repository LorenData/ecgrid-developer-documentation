---
title: "List Banner Notifications"
---
{/* AI Attribution — Loren Data AI Use Policy §8.2 | Tool: Claude Code (Anthropic) | 2026-11-20: Add Simplify API reference page - NguyenLeVy13 */}

# List Banner Notifications

Returns all banner notifications that are currently active and apply to the authenticated caller, in a single response. Pass `unreadOnly=true` to return only banners the caller has not viewed. Returns an empty list for host and partner users.

## Endpoint

`GET /api/notifications/banners`

## Access

| | |
|---|---|
| Account token | `read`: needs the `simplify:read` scope |
| Permission | `NotificationRead` |

## Query Parameters

| Parameter | Type | Required | Description |
|---|---|---|---|
| `unreadOnly` | boolean | No | When `true`, only banners the user has not viewed or dismissed are returned. Default `false`. |

## Response

`200 OK` with an array of banners.

```json
[
  {
    "id": "c41d7e90-3a6b-4e2f-9b58-1f0a2d6c8e73",
    "isViewed": false,
    "bannerMessage": "Scheduled maintenance on Saturday 02:00 UTC.",
    "applyCustomers": []
  }
]
```

| Field | Type | Description |
|---|---|---|
| `[].id` | guid | Id of the notification. |
| `[].isViewed` | boolean | Whether the authenticated caller has viewed it. Always `false` when `unreadOnly` is `true`. |
| `[].bannerMessage` | string | Banner text. |
| `[].applyCustomers` | array | Customer ids the banner targets. Empty means all customers. |

## Errors

This endpoint has no endpoint-specific errors. Authentication and permission errors are listed in the [overview](../overview.md#errors).

## Code Examples

### cURL

```bash
curl "https://{host}/api/notifications/banners?unreadOnly=true" \
  -H "Authorization: Bearer {token}"
```

### C#

```csharp
using var client = new HttpClient { BaseAddress = new Uri("https://{host}") };
client.DefaultRequestHeaders.Authorization = new AuthenticationHeaderValue("Bearer", token);

var response = await client.GetAsync("/api/notifications/banners?unreadOnly=true");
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
HttpRequest request = HttpRequest.newBuilder(URI.create("https://{host}/api/notifications/banners?unreadOnly=true"))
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
const response = await fetch("https://{host}/api/notifications/banners?unreadOnly=true", {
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
    "https://{host}/api/notifications/banners?unreadOnly=true",
    headers={"Authorization": "Bearer {token}"},
)
response.raise_for_status()
print(response.text)
```

## See Also

- [Get Notification Detail](get-notification-detail.md)
- [Dismiss a Notification](dismiss-notification.md)
- [API Overview](../overview.md)
