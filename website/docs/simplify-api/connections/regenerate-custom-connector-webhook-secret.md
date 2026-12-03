---
title: "Regenerate a Custom Connector Webhook Secret"
---
{/* AI Attribution — Loren Data AI Use Policy §8.2 | Tool: Claude Code (Anthropic) | 2026-11-20: Add Simplify API reference page - NguyenLeVy13 */}

# Regenerate a Custom Connector Webhook Secret

Creates a new webhook secret for a custom connector connection owned by the authenticated caller's account and returns the new webhook URLs. The old URLs stop working immediately, so update them in the external service. Returns 400 for other integrations.

## Endpoint

`PUT /api/connections/{id}/regenerate-webhook-secret`

## Access

| | |
|---|---|
| Account token | Not accepted. Use a browser session or a personal access token. |
| Permission | `ConnectionEdit` |

## Path Parameters

| Parameter | Type | Required | Description |
|---|---|---|---|
| `id` | guid | Yes | The id of a custom connector connection of the caller's account. |

## Request Body

None.

## Response

`200 OK` with the new webhook URLs, one per webhook trigger.

```json
[
  {
    "triggerKey": "order-created",
    "url": "https://api.example.com/api/webhooks/custom/acme-erp/6c1d2e8f-5a4b-4c3d-8e9f-0a1b2c3d4e5f/order-created?token={secret}"
  }
]
```

| Field | Type | Description |
|---|---|---|
| `[].triggerKey` | string | The webhook trigger the URL belongs to. |
| `[].url` | string | The URL to enter in the external service. |

## Errors

| Status | When |
|---|---|
| `400` | The connection is not a custom connector connection. |
| `404` | The connection does not exist or belongs to another account. |

Authentication and permission errors are listed in the [overview](../overview.md#errors).

## Code Examples

### cURL

```bash
curl -X PUT "https://{host}/api/connections/{id}/regenerate-webhook-secret" \
  -H "Authorization: Bearer {token}"
```

### C#

```csharp
using var client = new HttpClient { BaseAddress = new Uri("https://{host}") };
client.DefaultRequestHeaders.Authorization = new AuthenticationHeaderValue("Bearer", token);

var response = await client.PutAsync($"/api/connections/{connectionId}/regenerate-webhook-secret", null);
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
HttpRequest request = HttpRequest.newBuilder(URI.create("https://{host}/api/connections/{id}/regenerate-webhook-secret"))
    .header("Authorization", "Bearer {token}")
    .PUT(HttpRequest.BodyPublishers.noBody())
    .build();

HttpResponse<String> response = client.send(request, HttpResponse.BodyHandlers.ofString());
if (response.statusCode() >= 400) {
    throw new IllegalStateException(response.statusCode() + " " + response.body());
}
System.out.println(response.body());
```

### Node.js

```javascript
const response = await fetch("https://{host}/api/connections/{id}/regenerate-webhook-secret", {
  method: "PUT",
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

response = requests.put(
    "https://{host}/api/connections/{id}/regenerate-webhook-secret",
    headers={"Authorization": "Bearer {token}"},
)
response.raise_for_status()
print(response.text)
```

## See Also

- [Get Custom Connector Webhook URLs](get-custom-connector-webhook-urls.md)
- [Update a Connection](update-connection.md)
- [API Overview](../overview.md)
