---
title: "List Flows for Email Notifications"
---
{/* AI Attribution — Loren Data AI Use Policy §8.2 | Tool: Claude Code (Anthropic) | 2026-11-20: Add Simplify API reference page - NguyenLeVy13 */}

# List Flows for Email Notifications

Returns all flows, excluding deleted ones, that an email notification of the authenticated caller can watch, in a single response. A reseller gets the flows of all its customers; other callers get their own account's flows.

## Endpoint

`GET /api/email-notifications/flows`

## Access

| | |
|---|---|
| Account token | `read`: needs the `simplify:read` scope |
| Permission | `UserRead` |

## Response

`200 OK` with an array of flows.

```json
[
  {
    "id": "c2b8e4a1-6d3f-4e9a-b7c5-0f1a2b3c4d5e",
    "name": "Send purchase orders",
    "createdBy": "7a1d2c3e-4b5f-4a69-8c7d-1e2f3a4b5c6d",
    "creator": "Alex Morgan"
  }
]
```

| Field | Type | Description |
|---|---|---|
| `[].id` | guid | The id of the flow. |
| `[].name` | string | The flow name. |
| `[].createdBy` | guid | The id of the user who created the flow. |
| `[].creator` | string | Display name of that user. |

## Errors

| Status | When |
|---|---|
| `400` | The list cannot be read. |

Authentication and permission errors are listed in the [overview](../overview.md#errors).

## Code Examples

### cURL

```bash
curl "https://{host}/api/email-notifications/flows" \
  -H "Authorization: Bearer {token}"
```

### C#

```csharp
using var client = new HttpClient { BaseAddress = new Uri("https://{host}") };
client.DefaultRequestHeaders.Authorization = new AuthenticationHeaderValue("Bearer", token);

var response = await client.GetAsync("/api/email-notifications/flows");
response.EnsureSuccessStatusCode();
var flows = await response.Content.ReadAsStringAsync();
```

### Java

```java
import java.net.URI;
import java.net.http.HttpClient;
import java.net.http.HttpRequest;
import java.net.http.HttpResponse;

HttpClient client = HttpClient.newHttpClient();
HttpRequest request = HttpRequest.newBuilder(URI.create("https://{host}/api/email-notifications/flows"))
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
const response = await fetch("https://{host}/api/email-notifications/flows", {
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
    "https://{host}/api/email-notifications/flows",
    headers={"Authorization": "Bearer {token}"},
)
response.raise_for_status()
print(response.text)
```

## See Also

- [Create an Email Notification](create-email-notification.md)
- [List Connections for Email Notifications](get-connections.md)
- [API Overview](../overview.md)
