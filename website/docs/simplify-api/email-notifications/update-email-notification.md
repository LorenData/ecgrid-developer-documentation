---
title: "Update an Email Notification"
---
{/* AI Attribution — Loren Data AI Use Policy §8.2 | Tool: Claude Code (Anthropic) | 2026-11-20: Add Simplify API reference page - NguyenLeVy13 */}

# Update an Email Notification

Replaces the name, type, recipients, enabled state and configuration of an email notification. The name must stay unique among the authenticated caller's notifications of the same type.

## Endpoint

`PUT /api/email-notifications/{id}`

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

| Field | Type | Required | Description |
|---|---|---|---|
| `id` | guid | Yes | Must equal the id in the path. |
| `name` | string | Yes | The notification name. Must be unique among the caller's notifications of the same type. |
| `type` | string | No | One of `FlowError`, `ConnectionError`. Defaults to `FlowError`. |
| `emailConfig` | object | Yes | Who receives the email. |
| `emailConfig.emails` | array | Yes | The recipients. At least one is required. |
| `emailConfig.emails[].name` | string | No | Recipient name. |
| `emailConfig.emails[].email` | string | No | Recipient email address. |
| `enabled` | boolean | No | Whether the notification is active. Default `false`. |
| `config` | string | Yes | The notification settings as a JSON string. For `FlowError` it lists the flows to watch; for `ConnectionError` the integration and its connections. Reseller accounts must also list at least one customer to forward to the reseller or to send to the reseller only. |

```json
{
  "name": "Order flow errors",
  "type": "FlowError",
  "emailConfig": {
    "emails": [
      {
        "name": "Support",
        "email": "support@example.com"
      }
    ]
  },
  "enabled": true,
  "config": "{\"flows\":[\"c2b8e4a1-6d3f-4e9a-b7c5-0f1a2b3c4d5e\"]}",
  "id": "a4c1e7b2-5d36-4f8a-9b0c-1d2e3f4a5b6c"
}
```

## Response

`204 No Content` when the notification is updated.

## Errors

| Status | When |
|---|---|
| `400` | The `id` in the body differs from the path, the name, recipients or config is empty, a reseller config names no customers, or another notification of this type already has this name. |

Authentication and permission errors are listed in the [overview](../overview.md#errors).

## Code Examples

### cURL

```bash
curl -X PUT "https://{host}/api/email-notifications/{id}" \
  -H "Authorization: Bearer {token}" \
  -H "Content-Type: application/json" \
  -d '{"name": "Order flow errors", "type": "FlowError", "emailConfig": {"emails": [{"name": "Support", "email": "support@example.com"}]}, "enabled": true, "config": "{\"flows\":[\"c2b8e4a1-6d3f-4e9a-b7c5-0f1a2b3c4d5e\"]}", "id": "a4c1e7b2-5d36-4f8a-9b0c-1d2e3f4a5b6c"}'
```

### C#

```csharp
using var client = new HttpClient { BaseAddress = new Uri("https://{host}") };
client.DefaultRequestHeaders.Authorization = new AuthenticationHeaderValue("Bearer", token);

var response = await client.PutAsJsonAsync($"/api/email-notifications/{id}", new { name = "Order flow errors", type = "FlowError", emailConfig = new { emails = new[] { new { name = "Support", email = "support@example.com" } } }, enabled = true, config = "{\"flows\":[\"c2b8e4a1-6d3f-4e9a-b7c5-0f1a2b3c4d5e\"]}", id = "a4c1e7b2-5d36-4f8a-9b0c-1d2e3f4a5b6c" });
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
      "name": "Order flow errors",
      "type": "FlowError",
      "emailConfig": {
        "emails": [
          {
            "name": "Support",
            "email": "support@example.com"
          }
        ]
      },
      "enabled": true,
      "config": "{\\"flows\\":[\\"c2b8e4a1-6d3f-4e9a-b7c5-0f1a2b3c4d5e\\"]}",
      "id": "a4c1e7b2-5d36-4f8a-9b0c-1d2e3f4a5b6c"
    }
    """;

HttpClient client = HttpClient.newHttpClient();
HttpRequest request = HttpRequest.newBuilder(URI.create("https://{host}/api/email-notifications/{id}"))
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
const response = await fetch("https://{host}/api/email-notifications/{id}", {
  method: "PUT",
  headers: {
    Authorization: "Bearer {token}",
    "Content-Type": "application/json",
  },
  body: JSON.stringify({
    name: "Order flow errors",
    type: "FlowError",
    emailConfig: { emails: [{ name: "Support", email: "support@example.com" }] },
    enabled: true,
    config: "{\"flows\":[\"c2b8e4a1-6d3f-4e9a-b7c5-0f1a2b3c4d5e\"]}",
    id: "a4c1e7b2-5d36-4f8a-9b0c-1d2e3f4a5b6c",
  }),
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
    "https://{host}/api/email-notifications/{id}",
    headers={"Authorization": "Bearer {token}"},
    json={
        "name": "Order flow errors",
        "type": "FlowError",
        "emailConfig": {
            "emails": [{"name": "Support", "email": "support@example.com"}],
        },
        "enabled": True,
        "config": "{\"flows\":[\"c2b8e4a1-6d3f-4e9a-b7c5-0f1a2b3c4d5e\"]}",
        "id": "a4c1e7b2-5d36-4f8a-9b0c-1d2e3f4a5b6c",
    },
)
response.raise_for_status()
print(response.status_code)
```

## See Also

- [Enable or Disable an Email Notification](toggle-email-notification.md)
- [Delete an Email Notification](delete-email-notification.md)
- [API Overview](../overview.md)
