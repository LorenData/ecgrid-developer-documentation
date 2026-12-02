---
title: "List Connections for Email Notifications"
---
{/* AI Attribution — Loren Data AI Use Policy §8.2 | Tool: Claude Code (Anthropic) | 2026-11-20: Add Simplify API reference page - NguyenLeVy13 */}

# List Connections for Email Notifications

Returns all connections that an email notification of the authenticated caller can watch, in a single response. A reseller gets the connections of all its customers; other callers get their own account's connections.

## Endpoint

`GET /api/email-notifications/connections`

## Access

| | |
|---|---|
| Account token | `read`: needs the `simplify:read` scope |
| Permission | `UserRead` |

## Response

`200 OK` with an array of connections.

```json
[
  {
    "id": "f1e2d3c4-b5a6-4978-8a9b-0c1d2e3f4a5b",
    "name": "Main SFTP",
    "integrationId": "sftp",
    "createdBy": "7a1d2c3e-4b5f-4a69-8c7d-1e2f3a4b5c6d",
    "creator": "Alex Morgan"
  }
]
```

| Field | Type | Description |
|---|---|---|
| `[].id` | guid | The id of the connection. |
| `[].name` | string | The connection name. |
| `[].integrationId` | string | The integration the connection belongs to. |
| `[].createdBy` | guid | The id of the user who created the connection. |
| `[].creator` | string | Display name of that user. |

## Errors

| Status | When |
|---|---|
| `400` | The list cannot be read. |

Authentication and permission errors are listed in the [overview](../overview.md#errors).

## Code Examples

### cURL

```bash
curl "https://{host}/api/email-notifications/connections" \
  -H "Authorization: Bearer {token}"
```

### C#

```csharp
using var client = new HttpClient { BaseAddress = new Uri("https://{host}") };
client.DefaultRequestHeaders.Authorization = new AuthenticationHeaderValue("Bearer", token);

var response = await client.GetAsync("/api/email-notifications/connections");
response.EnsureSuccessStatusCode();
var connections = await response.Content.ReadAsStringAsync();
```

### Java

```java
import java.net.URI;
import java.net.http.HttpClient;
import java.net.http.HttpRequest;
import java.net.http.HttpResponse;

HttpClient client = HttpClient.newHttpClient();
HttpRequest request = HttpRequest.newBuilder(URI.create("https://{host}/api/email-notifications/connections"))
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
const response = await fetch("https://{host}/api/email-notifications/connections", {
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
    "https://{host}/api/email-notifications/connections",
    headers={"Authorization": "Bearer {token}"},
)
response.raise_for_status()
print(response.text)
```

## See Also

- [Create an Email Notification](create-email-notification.md)
- [List Flows for Email Notifications](get-flows.md)
- [API Overview](../overview.md)
