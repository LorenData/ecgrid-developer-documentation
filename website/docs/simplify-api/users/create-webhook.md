---
title: "Create Webhook"
---
{/* AI Attribution — Loren Data AI Use Policy §8.2 | Tool: Claude Code (Anthropic) | 2026-11-20: Add Simplify API reference page - NguyenLeVy13 */}

# Create Webhook

Registers a webhook URL for the authenticated caller after testing that the URL can be reached. Returns 400 if the test fails.

## Endpoint

`POST /api/users/{userId}/webhook`

## Access

| | |
|---|---|
| Account token | Not accepted. Use a browser session or a personal access token. |
| Permission | `UserEdit` |

## Path Parameters

| Parameter | Type | Required | Description |
|---|---|---|---|
| `userId` | guid | Yes | Not used. Pass the id of the authenticated caller. |

## Request Body

| Field | Type | Required | Description |
|---|---|---|---|
| `url` | string | Yes | The URL to call. It is tested before it is saved. |
| `enabled` | boolean | No | Whether the webhook is switched on. Default `false`. |

```json
{
  "url": "https://example.com/hooks/simplify",
  "enabled": true
}
```

## Response

`200 OK` with the new webhook.

```json
{
  "id": "6c1d2e8f-5a4b-4c3d-8e9f-0a1b2c3d4e5f",
  "url": "https://example.com/hooks/simplify",
  "enabled": true,
  "createdBy": "9d8c7b6a-5f4e-4d3c-2b1a-0f9e8d7c6b5a"
}
```

| Field | Type | Description |
|---|---|---|
| `id` | guid | The webhook id. |
| `url` | string | The webhook URL. |
| `enabled` | boolean | Whether the webhook is switched on. |
| `createdBy` | guid | The account that owns the webhook. |

## Errors

| Status | When |
|---|---|
| `400` | `url` is empty, or the test call to the URL failed. |

Authentication and permission errors are listed in the [overview](../overview.md#errors).

## Code Examples

### cURL

```bash
curl -X POST "https://{host}/api/users/{userId}/webhook" \
  -H "Authorization: Bearer {token}" \
  -H "Content-Type: application/json" \
  -d '{"url": "https://example.com/hooks/simplify", "enabled": true}'
```

### C#

```csharp
using var client = new HttpClient { BaseAddress = new Uri("https://{host}") };
client.DefaultRequestHeaders.Authorization = new AuthenticationHeaderValue("Bearer", token);

var response = await client.PostAsJsonAsync($"/api/users/{userId}/webhook", new { url = "https://example.com/hooks/simplify", enabled = true });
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
      "url": "https://example.com/hooks/simplify",
      "enabled": true
    }
    """;

HttpClient client = HttpClient.newHttpClient();
HttpRequest request = HttpRequest.newBuilder(URI.create("https://{host}/api/users/{userId}/webhook"))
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
const response = await fetch("https://{host}/api/users/{userId}/webhook", {
  method: "POST",
  headers: {
    Authorization: "Bearer {token}",
    "Content-Type": "application/json",
  },
  body: JSON.stringify({ url: "https://example.com/hooks/simplify", enabled: true }),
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
    "https://{host}/api/users/{userId}/webhook",
    headers={"Authorization": "Bearer {token}"},
    json={"url": "https://example.com/hooks/simplify", "enabled": True},
)
response.raise_for_status()
print(response.text)
```

## See Also

- [Get Webhooks with Filtering and Pagination](get-webhook-data-grid.md)
- [Update Webhook](update-webhook.md)
- [Delete Webhook](delete-webhook.md)
- [API Overview](../overview.md)
