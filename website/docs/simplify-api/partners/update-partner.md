---
title: "Update a Partner"
---
{/* AI Attribution — Loren Data AI Use Policy §8.2 | Tool: Claude Code (Anthropic) | 2026-11-20: Add Simplify API reference page - NguyenLeVy13 */}

# Update a Partner

Updates the display name of a trading partner. The host can update any partner; other callers can update only partners created by their own organization, and receive 404 for all others, including shared partners.

## Endpoint

`PUT /api/partners/{id}`

## Access

| | |
|---|---|
| Account token | Not accepted. Use a browser session or a personal access token. |
| Role | Host or reseller |

## Path Parameters

| Parameter | Type | Required | Description |
|---|---|---|---|
| `id` | guid | Yes | The id of the partner. Must match `id` in the body. |

## Request Body

| Field | Type | Required | Description |
|---|---|---|---|
| `id` | guid | Yes | The id of the partner. Must match the path. |
| `displayName` | string | Yes | The new display name. |

```json
{
  "id": "5e4d3c2b-1a09-4f8e-b7d6-c5b4a3928170",
  "displayName": "Northwind Traders Inc."
}
```

## Response

`204 No Content` when the partner is updated.

## Errors

| Status | When |
|---|---|
| `400` | The ids in the path and body differ, or `id` or `displayName` is empty. |
| `404` | The partner does not exist or the authenticated caller may not change it. |

Authentication and permission errors are listed in the [overview](../overview.md#errors).

## Code Examples

### cURL

```bash
curl -X PUT "https://{host}/api/partners/{id}" \
  -H "Authorization: Bearer {token}" \
  -H "Content-Type: application/json" \
  -d '{"id":"5e4d3c2b-1a09-4f8e-b7d6-c5b4a3928170","displayName":"Northwind Traders Inc."}'
```

### C#

```csharp
using var client = new HttpClient { BaseAddress = new Uri("https://{host}") };
client.DefaultRequestHeaders.Authorization = new AuthenticationHeaderValue("Bearer", token);

var response = await client.PutAsJsonAsync($"/api/partners/{partnerId}", new { id = partnerId, displayName = "Northwind Traders Inc." });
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
      "id": "5e4d3c2b-1a09-4f8e-b7d6-c5b4a3928170",
      "displayName": "Northwind Traders Inc."
    }
    """;

HttpClient client = HttpClient.newHttpClient();
HttpRequest request = HttpRequest.newBuilder(URI.create("https://{host}/api/partners/{id}"))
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
const response = await fetch("https://{host}/api/partners/{id}", {
  method: "PUT",
  headers: {
    Authorization: "Bearer {token}",
    "Content-Type": "application/json",
  },
  body: JSON.stringify({
    id: "5e4d3c2b-1a09-4f8e-b7d6-c5b4a3928170",
    displayName: "Northwind Traders Inc.",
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
    "https://{host}/api/partners/{id}",
    headers={"Authorization": "Bearer {token}"},
    json={
        "id": "5e4d3c2b-1a09-4f8e-b7d6-c5b4a3928170",
        "displayName": "Northwind Traders Inc.",
    },
)
response.raise_for_status()
print(response.status_code)
```

## See Also

- [List Partners with Details](get-partner-data-grid.md)
- [Create a Partner](create-partner.md)
- [API Overview](../overview.md)
