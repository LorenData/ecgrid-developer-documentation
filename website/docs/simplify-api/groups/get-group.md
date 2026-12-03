---
title: "Get a Group"
---
{/* AI Attribution — Loren Data AI Use Policy §8.2 | Tool: Claude Code (Anthropic) | 2026-11-20: Add Simplify API reference page - NguyenLeVy13 */}

# Get a Group

Returns a group owned by the authenticated caller's account, including the number of users assigned to it. Returns 404 if the group does not exist or is not owned by the caller's account.

## Endpoint

`GET /api/groups/{id}`

## Access

| | |
|---|---|
| Account token | `read`: needs the `simplify:read` scope |
| Permission | `GroupRead` |

## Path Parameters

| Parameter | Type | Required | Description |
|---|---|---|---|
| `id` | guid | Yes | The id of the group. |

## Response

`200 OK` with the group.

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
| `404` | The group does not exist or belongs to another account. |

Authentication and permission errors are listed in the [overview](../overview.md#errors).

## Code Examples

### cURL

```bash
curl "https://{host}/api/groups/{id}" \
  -H "Authorization: Bearer {token}"
```

### C#

```csharp
using var client = new HttpClient { BaseAddress = new Uri("https://{host}") };
client.DefaultRequestHeaders.Authorization = new AuthenticationHeaderValue("Bearer", token);

var response = await client.GetAsync($"/api/groups/{id}");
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
HttpRequest request = HttpRequest.newBuilder(URI.create("https://{host}/api/groups/{id}"))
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
const response = await fetch("https://{host}/api/groups/{id}", {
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
    "https://{host}/api/groups/{id}",
    headers={"Authorization": "Bearer {token}"},
)
response.raise_for_status()
print(response.text)
```

## See Also

- [Update a Group](update-group.md)
- [Get Groups with Filtering and Pagination](get-group-data-grid.md)
- [List Group Permissions](get-group-permission-list.md)
- [API Overview](../overview.md)
