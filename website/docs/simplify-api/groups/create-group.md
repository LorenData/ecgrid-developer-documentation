---
title: "Create a Group"
---
{/* AI Attribution — Loren Data AI Use Policy §8.2 | Tool: Claude Code (Anthropic) | 2026-11-20: Add Simplify API reference page - NguyenLeVy13 */}

# Create a Group

Creates a permission group owned by the authenticated caller's account and returns it. The name must be unique among the caller's groups.

## Endpoint

`POST /api/groups`

## Access

| | |
|---|---|
| Account token | Not accepted. Use a browser session or a personal access token. |
| Permission | `GroupEdit` |

## Request Body

| Field | Type | Required | Description |
|---|---|---|---|
| `name` | string | Yes | The group name. At most 100 characters and unique among the authenticated caller's groups. |

```json
{
  "name": "Order clerks"
}
```

## Response

`200 OK` with the created group.

```json
{
  "id": "2b4d6f80-1a3c-4e5f-9a7b-8c9d0e1f2a3b",
  "alias": "order_clerks",
  "name": "Order clerks",
  "assigneeCount": 3
}
```

| Field | Type | Description |
|---|---|---|
| `id` | guid | The group id. |
| `alias` | string | A short name generated from the group name. |
| `name` | string | The group name. |
| `assigneeCount` | integer | The number of users assigned to the group. |

## Errors

| Status | When |
|---|---|
| `400` | `name` is empty, longer than 100 characters, or already used by another of the caller's groups. |

Authentication and permission errors are listed in the [overview](../overview.md#errors).

## Code Examples

### cURL

```bash
curl -X POST "https://{host}/api/groups" \
  -H "Authorization: Bearer {token}" \
  -H "Content-Type: application/json" \
  -d '{
  "name": "Order clerks"
}'
```

### C#

```csharp
using var client = new HttpClient { BaseAddress = new Uri("https://{host}") };
client.DefaultRequestHeaders.Authorization = new AuthenticationHeaderValue("Bearer", token);

var response = await client.PostAsJsonAsync("/api/groups", new
{
    name = "Order clerks"
});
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
      "name": "Order clerks"
    }
    """;

HttpClient client = HttpClient.newHttpClient();
HttpRequest request = HttpRequest.newBuilder(URI.create("https://{host}/api/groups"))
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
const response = await fetch("https://{host}/api/groups", {
  method: "POST",
  headers: {
    Authorization: "Bearer {token}",
    "Content-Type": "application/json",
  },
  body: JSON.stringify({ name: "Order clerks" }),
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
    "https://{host}/api/groups",
    headers={"Authorization": "Bearer {token}"},
    json={"name": "Order clerks"},
)
response.raise_for_status()
print(response.text)
```

## See Also

- [Set Group Permissions](create-or-update-permission.md)
- [Get a Group](get-group.md)
- [Update a Group](update-group.md)
- [API Overview](../overview.md)
