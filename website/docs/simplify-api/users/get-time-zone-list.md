---
title: "List Time Zones"
---
{/* AI Attribution — Loren Data AI Use Policy §8.2 | Tool: Claude Code (Anthropic) | 2026-11-20: Add Simplify API reference page - NguyenLeVy13 */}

# List Time Zones

Returns all time zones available for scheduling in a single response. Pass `clientTzId` to mark the entry that matches the caller's time zone as the default.

## Endpoint

`GET /api/users/time-zones`

## Access

| | |
|---|---|
| Account token | `read`: needs the `simplify:read` scope |
| Permission | `UserRead` |

## Query Parameters

| Parameter | Type | Required | Description |
|---|---|---|---|
| `clientTzId` | string | Yes | The id of the authenticated caller's time zone, such as `America/Chicago`. |

## Response

`200 OK` with an array of time zones.

```json
[
  {
    "id": "America/Chicago",
    "name": "(UTC-06:00) Central Time (US & Canada)",
    "isDefault": true
  }
]
```

| Field | Type | Description |
|---|---|---|
| `[].id` | string | The time zone id. Use it as `timeZoneId` in [Update User Scheduled Report](update-schedule.md). |
| `[].name` | string | A readable name. |
| `[].isDefault` | boolean | True for the zone that matches `clientTzId`. |

## Errors

| Status | When |
|---|---|
| `400` | `clientTzId` is empty. |

Authentication and permission errors are listed in the [overview](../overview.md#errors).

## Code Examples

### cURL

```bash
curl "https://{host}/api/users/time-zones?clientTzId=America/Chicago" \
  -H "Authorization: Bearer {token}"
```

### C#

```csharp
using var client = new HttpClient { BaseAddress = new Uri("https://{host}") };
client.DefaultRequestHeaders.Authorization = new AuthenticationHeaderValue("Bearer", token);

var response = await client.GetAsync("/api/users/time-zones?clientTzId=America/Chicago");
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
HttpRequest request = HttpRequest.newBuilder(URI.create("https://{host}/api/users/time-zones?clientTzId=America/Chicago"))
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
const response = await fetch("https://{host}/api/users/time-zones?clientTzId=America/Chicago", {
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
    "https://{host}/api/users/time-zones?clientTzId=America/Chicago",
    headers={"Authorization": "Bearer {token}"},
)
response.raise_for_status()
print(response.text)
```

## See Also

- [Update User Scheduled Report](update-schedule.md)
- [API Overview](../overview.md)
