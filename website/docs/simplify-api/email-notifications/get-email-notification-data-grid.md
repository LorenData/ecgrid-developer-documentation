---
title: "Get Email Notifications with Filtering and Pagination"
---
{/* AI Attribution — Loren Data AI Use Policy §8.2 | Tool: Claude Code (Anthropic) | 2026-11-20: Add Simplify API reference page - NguyenLeVy13 */}

# Get Email Notifications with Filtering and Pagination

Returns a paginated list of email notifications owned by the authenticated caller. Supports filtering and sorting by the fields of the result.

## Endpoint

`POST /api/email-notifications/grid`

## Access

| | |
|---|---|
| Account token | `read`: needs the `simplify:read` scope |
| Permission | `UserRead` |

## Request Body

Use the field names of the response items as `id` in `orders` and `filters`.

| Field | Type | Required | Description |
|---|---|---|---|
| `page` | integer | No | Page number, starting at 1. Default 1. |
| `pageSize` | integer | No | Items per page. Default 50, maximum 100. |
| `orders` | array | No | Sort order. Each item has `id` (a field of the returned items) and `desc` (boolean). |
| `filters` | array | No | Filters. Each item has `id` (a field of the returned items) and `values` (array of strings). |

```json
{
  "page": 1,
  "pageSize": 50,
  "orders": [
    {
      "id": "name",
      "desc": false
    }
  ],
  "filters": [
    {
      "id": "type",
      "values": [
        "FlowError"
      ]
    }
  ]
}
```

## Response

`200 OK` with a page of notifications.

```json
{
  "items": [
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
  ],
  "meta": {
    "pageCount": 1,
    "totalItemCount": 1,
    "pageNumber": 1,
    "pageSize": 50,
    "hasPreviousPage": false,
    "hasNextPage": false
  }
}
```

| Field | Type | Description |
|---|---|---|
| `items[].id` | guid | The id of the notification. |
| `items[].type` | string | One of `FlowError`, `ConnectionError`. |
| `items[].name` | string | The notification name. |
| `items[].emailConfig` | object | Who receives the email. |
| `items[].emailConfig.emails` | array | The recipients. |
| `items[].emailConfig.emails[].name` | string | Recipient name. |
| `items[].emailConfig.emails[].email` | string | Recipient email address. |
| `items[].enabled` | boolean | Whether the notification is active. |
| `items[].config` | string | The notification settings as a JSON string. |
| `items[].userId` | guid | The id of the user who owns the notification. |
| `meta` | object | Paging details. See the [Pagination](../overview.md#pagination) section of the overview. |

## Errors

Authentication and permission errors are listed in the [overview](../overview.md#errors).

## Code Examples

### cURL

```bash
curl -X POST "https://{host}/api/email-notifications/grid" \
  -H "Authorization: Bearer {token}" \
  -H "Content-Type: application/json" \
  -d '{"page": 1, "pageSize": 50, "orders": [{"id": "name", "desc": false}], "filters": [{"id": "type", "values": ["FlowError"]}]}'
```

### C#

```csharp
using var client = new HttpClient { BaseAddress = new Uri("https://{host}") };
client.DefaultRequestHeaders.Authorization = new AuthenticationHeaderValue("Bearer", token);

var response = await client.PostAsJsonAsync("/api/email-notifications/grid", new { page = 1, pageSize = 50, orders = new[] { new { id = "name", desc = false } }, filters = new[] { new { id = "type", values = new[] { "FlowError" } } } });
response.EnsureSuccessStatusCode();
var page = await response.Content.ReadAsStringAsync();
```

### Java

```java
import java.net.URI;
import java.net.http.HttpClient;
import java.net.http.HttpRequest;
import java.net.http.HttpResponse;

String body = """
    {
      "page": 1,
      "pageSize": 50,
      "orders": [
        {
          "id": "name",
          "desc": false
        }
      ],
      "filters": [
        {
          "id": "type",
          "values": [
            "FlowError"
          ]
        }
      ]
    }
    """;

HttpClient client = HttpClient.newHttpClient();
HttpRequest request = HttpRequest.newBuilder(URI.create("https://{host}/api/email-notifications/grid"))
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
const response = await fetch("https://{host}/api/email-notifications/grid", {
  method: "POST",
  headers: {
    Authorization: "Bearer {token}",
    "Content-Type": "application/json",
  },
  body: JSON.stringify({
    page: 1,
    pageSize: 50,
    orders: [{ id: "name", desc: false }],
    filters: [{ id: "type", values: ["FlowError"] }],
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
    "https://{host}/api/email-notifications/grid",
    headers={"Authorization": "Bearer {token}"},
    json={
        "page": 1,
        "pageSize": 50,
        "orders": [{"id": "name", "desc": False}],
        "filters": [{"id": "type", "values": ["FlowError"]}],
    },
)
response.raise_for_status()
print(response.text)
```

## See Also

- [Create an Email Notification](create-email-notification.md)
- [Enable or Disable an Email Notification](toggle-email-notification.md)
- [API Overview](../overview.md)
