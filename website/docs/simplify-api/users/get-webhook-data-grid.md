---
title: "Get Webhooks with Filtering and Pagination"
---
{/* AI Attribution — Loren Data AI Use Policy §8.2 | Tool: Claude Code (Anthropic) | 2026-11-20: Add Simplify API reference page - NguyenLeVy13 */}

# Get Webhooks with Filtering and Pagination

Returns a paginated list of the webhooks registered for the authenticated caller's account. Supports filtering and sorting by the fields of the result.

## Endpoint

`POST /api/users/{userId}/webhook/grid`

## Access

| | |
|---|---|
| Account token | `read`: needs the `simplify:read` scope |
| Permission | `UserRead` |

## Path Parameters

| Parameter | Type | Required | Description |
|---|---|---|---|
| `userId` | guid | Yes | Not used. Pass the id of the authenticated caller. |

## Request Body

| Field | Type | Required | Description |
|---|---|---|---|
| `page` | integer | No | The 1-based page number. |
| `pageSize` | integer | No | Items per page. Default 50, maximum 100. |
| `orders` | array | No | Sorting. Each entry has `id` (a field name of the response items) and `desc` (true for descending). See [Pagination](../overview.md#pagination). |
| `filters` | array | No | Filters. Each entry has `id` (a field name of the response items) and `values` (the allowed values). See [Pagination](../overview.md#pagination). |

```json
{
  "page": 1,
  "pageSize": 50,
  "orders": [
    {
      "id": "url",
      "desc": false
    }
  ],
  "filters": []
}
```

## Response

`200 OK` with a page of webhooks. The items are in `items`; `meta` describes the page.

```json
{
  "items": [
    {
      "id": "6c1d2e8f-5a4b-4c3d-8e9f-0a1b2c3d4e5f",
      "url": "https://example.com/hooks/simplify",
      "enabled": true,
      "createdBy": "9d8c7b6a-5f4e-4d3c-2b1a-0f9e8d7c6b5a"
    }
  ],
  "meta": {}
}
```

| Field | Type | Description |
|---|---|---|
| `items[].id` | guid | The webhook id. |
| `items[].url` | string | The webhook URL. |
| `items[].enabled` | boolean | Whether the webhook is switched on. |
| `items[].createdBy` | guid | The account that owns the webhook. |
| `meta` | object | Paging information. See [Pagination](../overview.md#pagination). |

## Errors

Authentication and permission errors are listed in the [overview](../overview.md#errors).

## Code Examples

### cURL

```bash
curl -X POST "https://{host}/api/users/{userId}/webhook/grid" \
  -H "Authorization: Bearer {token}" \
  -H "Content-Type: application/json" \
  -d '{"page": 1, "pageSize": 50, "orders": [{"id": "url", "desc": false}], "filters": []}'
```

### C#

```csharp
using var client = new HttpClient { BaseAddress = new Uri("https://{host}") };
client.DefaultRequestHeaders.Authorization = new AuthenticationHeaderValue("Bearer", token);

var response = await client.PostAsJsonAsync($"/api/users/{userId}/webhook/grid", new { page = 1, pageSize = 50, orders = new[] { new { id = "url", desc = false } }, filters = new object[0] });
response.EnsureSuccessStatusCode();
var json = await response.Content.ReadAsStringAsync();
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
          "id": "url",
          "desc": false
        }
      ],
      "filters": []
    }
    """;

HttpClient client = HttpClient.newHttpClient();
HttpRequest request = HttpRequest.newBuilder(URI.create("https://{host}/api/users/{userId}/webhook/grid"))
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
const response = await fetch("https://{host}/api/users/{userId}/webhook/grid", {
  method: "POST",
  headers: {
    Authorization: "Bearer {token}",
    "Content-Type": "application/json",
  },
  body: JSON.stringify({
    page: 1,
    pageSize: 50,
    orders: [{ id: "url", desc: false }],
    filters: [],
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
    "https://{host}/api/users/{userId}/webhook/grid",
    headers={"Authorization": "Bearer {token}"},
    json={
        "page": 1,
        "pageSize": 50,
        "orders": [{"id": "url", "desc": False}],
        "filters": [],
    },
)
response.raise_for_status()
print(response.text)
```

## See Also

- [Create Webhook](create-webhook.md)
- [Update Webhook](update-webhook.md)
- [Delete Webhook](delete-webhook.md)
- [API Overview](../overview.md)
