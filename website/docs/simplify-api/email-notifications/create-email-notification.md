---
title: "Create an Email Notification"
---
{/* AI Attribution — Loren Data AI Use Policy §8.2 | Tool: Claude Code (Anthropic) | 2026-11-20: Add Simplify API reference page - NguyenLeVy13 */}

# Create an Email Notification

Creates an email notification owned by the authenticated caller and returns it. The notification is for flow errors or connection errors and sends to the listed email addresses. The name must be unique among the caller's notifications of the same type.

## Endpoint

`POST /api/email-notifications`

## Access

| | |
|---|---|
| Account token | `write`: needs the `simplify:read` and `simplify:write` scopes |
| Permission | `UserEdit` |

## Request Body

| Field | Type | Required | Description |
|---|---|---|---|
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
  "config": "{\"flows\":[\"c2b8e4a1-6d3f-4e9a-b7c5-0f1a2b3c4d5e\"]}"
}
```

## Response

`200 OK` with the new notification.

```json
{
  "id": "a4c1e7b2-5d36-4f8a-9b0c-1d2e3f4a5b6c",
  "type": "FlowError",
  "name": "Order flow errors",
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
  "userId": "7a1d2c3e-4b5f-4a69-8c7d-1e2f3a4b5c6d"
}
```

| Field | Type | Description |
|---|---|---|
| `id` | guid | The id of the notification. |
| `type` | string | One of `FlowError`, `ConnectionError`. |
| `name` | string | The notification name. |
| `emailConfig` | object | Who receives the email. |
| `emailConfig.emails` | array | The recipients. |
| `emailConfig.emails[].name` | string | Recipient name. |
| `emailConfig.emails[].email` | string | Recipient email address. |
| `enabled` | boolean | Whether the notification is active. |
| `config` | string | The notification settings as a JSON string. |
| `userId` | guid | The id of the user who owns the notification. |

## Errors

| Status | When |
|---|---|
| `400` | The name, recipients or config is empty, a reseller config names no customers, or the caller already has a notification of this type with the same name. |

Authentication and permission errors are listed in the [overview](../overview.md#errors).

## Code Examples

### cURL

```bash
curl -X POST "https://{host}/api/email-notifications" \
  -H "Authorization: Bearer {token}" \
  -H "Content-Type: application/json" \
  -d '{"name": "Order flow errors", "type": "FlowError", "emailConfig": {"emails": [{"name": "Support", "email": "support@example.com"}]}, "enabled": true, "config": "{\"flows\":[\"c2b8e4a1-6d3f-4e9a-b7c5-0f1a2b3c4d5e\"]}"}'
```

### C#

```csharp
using var client = new HttpClient { BaseAddress = new Uri("https://{host}") };
client.DefaultRequestHeaders.Authorization = new AuthenticationHeaderValue("Bearer", token);

var response = await client.PostAsJsonAsync("/api/email-notifications", new { name = "Order flow errors", type = "FlowError", emailConfig = new { emails = new[] { new { name = "Support", email = "support@example.com" } } }, enabled = true, config = "{\"flows\":[\"c2b8e4a1-6d3f-4e9a-b7c5-0f1a2b3c4d5e\"]}" });
response.EnsureSuccessStatusCode();
var notification = await response.Content.ReadAsStringAsync();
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
      "config": "{\\"flows\\":[\\"c2b8e4a1-6d3f-4e9a-b7c5-0f1a2b3c4d5e\\"]}"
    }
    """;

HttpClient client = HttpClient.newHttpClient();
HttpRequest request = HttpRequest.newBuilder(URI.create("https://{host}/api/email-notifications"))
    .header("Authorization", "Bearer {token}")
    .header("Content-Type", "application/json")
    .POST(HttpRequest.BodyPublishers.ofString(body))
    .build();

HttpResponse<String> response = client.send(request, HttpResponse.BodyHandlers.ofString());
if (response.statusCode() >= 400) {
    throw new IllegalStateException(response.statusCode() + " " + response.body());
}
System.out.println(response.body());
```

### Node.js

```javascript
const response = await fetch("https://{host}/api/email-notifications", {
  method: "POST",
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
  }),
});
if (!response.ok) {
  throw new Error(`${response.status} ${await response.text()}`);
}
console.log(await response.text());
```

### Python

```python
import requests

response = requests.post(
    "https://{host}/api/email-notifications",
    headers={"Authorization": "Bearer {token}"},
    json={
        "name": "Order flow errors",
        "type": "FlowError",
        "emailConfig": {
            "emails": [{"name": "Support", "email": "support@example.com"}],
        },
        "enabled": True,
        "config": "{\"flows\":[\"c2b8e4a1-6d3f-4e9a-b7c5-0f1a2b3c4d5e\"]}",
    },
)
response.raise_for_status()
print(response.text)
```

## See Also

- [Update an Email Notification](update-email-notification.md)
- [List Flows for Email Notifications](get-flows.md)
- [List Connections for Email Notifications](get-connections.md)
- [Get Email Notifications with Filtering and Pagination](get-email-notification-data-grid.md)
- [API Overview](../overview.md)
