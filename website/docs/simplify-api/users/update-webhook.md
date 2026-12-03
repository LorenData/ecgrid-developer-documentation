---
title: "Update Webhook"
---
{/* AI Attribution — Loren Data AI Use Policy §8.2 | Tool: Claude Code (Anthropic) | 2026-11-20: Add Simplify API reference page - NguyenLeVy13 */}

# Update Webhook

Changes the URL or enabled state of a webhook owned by the authenticated caller's account after testing that the URL can be reached. Returns 400 if the test fails.

## Endpoint

`PUT /api/users/{userId}/webhook/{id}`

## Access

| | |
|---|---|
| Account token | Not accepted. Use a browser session or a personal access token. |
| Permission | `UserEdit` |

## Path Parameters

| Parameter | Type | Required | Description |
|---|---|---|---|
| `userId` | guid | Yes | Not used. Pass the id of the authenticated caller. |
| `id` | guid | Yes | The id of the webhook. Must equal `id` in the body. |

## Request Body

| Field | Type | Required | Description |
|---|---|---|---|
| `id` | guid | Yes | The id of the webhook. Must equal the id in the path. |
| `url` | string | Yes | The URL to call. It is tested before it is saved. |
| `enabled` | boolean | No | Whether the webhook is switched on. |

```json
{
  "id": "6c1d2e8f-5a4b-4c3d-8e9f-0a1b2c3d4e5f",
  "url": "https://example.com/hooks/simplify",
  "enabled": true
}
```

## Response

`204 No Content` when the webhook is updated.

## Errors

| Status | When |
|---|---|
| `400` | The ids differ, `url` is empty, or the test call to the URL failed. |
| `404` | The webhook does not exist or belongs to another account. |

Authentication and permission errors are listed in the [overview](../overview.md#errors).

## Code Examples

### cURL

```bash
curl -X PUT "https://{host}/api/users/{userId}/webhook/{id}" \
  -H "Authorization: Bearer {token}" \
  -H "Content-Type: application/json" \
  -d '{"id": "6c1d2e8f-5a4b-4c3d-8e9f-0a1b2c3d4e5f", "url": "https://example.com/hooks/simplify", "enabled": true}'
```

### C#

```csharp
using var client = new HttpClient { BaseAddress = new Uri("https://{host}") };
client.DefaultRequestHeaders.Authorization = new AuthenticationHeaderValue("Bearer", token);

var response = await client.PutAsJsonAsync($"/api/users/{userId}/webhook/{id}", new { id = "6c1d2e8f-5a4b-4c3d-8e9f-0a1b2c3d4e5f", url = "https://example.com/hooks/simplify", enabled = true });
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
      "id": "6c1d2e8f-5a4b-4c3d-8e9f-0a1b2c3d4e5f",
      "url": "https://example.com/hooks/simplify",
      "enabled": true
    }
    """;

HttpClient client = HttpClient.newHttpClient();
HttpRequest request = HttpRequest.newBuilder(URI.create("https://{host}/api/users/{userId}/webhook/{id}"))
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
const response = await fetch("https://{host}/api/users/{userId}/webhook/{id}", {
  method: "PUT",
  headers: {
    Authorization: "Bearer {token}",
    "Content-Type": "application/json",
  },
  body: JSON.stringify({
    id: "6c1d2e8f-5a4b-4c3d-8e9f-0a1b2c3d4e5f",
    url: "https://example.com/hooks/simplify",
    enabled: true,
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
    "https://{host}/api/users/{userId}/webhook/{id}",
    headers={"Authorization": "Bearer {token}"},
    json={
        "id": "6c1d2e8f-5a4b-4c3d-8e9f-0a1b2c3d4e5f",
        "url": "https://example.com/hooks/simplify",
        "enabled": True,
    },
)
response.raise_for_status()
print(response.status_code)
```

## See Also

- [Create Webhook](create-webhook.md)
- [Get Webhooks with Filtering and Pagination](get-webhook-data-grid.md)
- [Delete Webhook](delete-webhook.md)
- [API Overview](../overview.md)
