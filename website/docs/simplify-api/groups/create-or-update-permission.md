---
title: "Set Group Permissions"
---
{/* AI Attribution — Loren Data AI Use Policy §8.2 | Tool: Claude Code (Anthropic) | 2026-11-20: Add Simplify API reference page - NguyenLeVy13 */}

# Set Group Permissions

Replaces all permissions of a group with the given list of permission names and returns the new list. The group id in the path must match the body, and every name must be a known permission.

## Endpoint

`POST /api/groups/{groupId}/permissions`

## Access

| | |
|---|---|
| Account token | Not accepted. Use a browser session or a personal access token. |
| Permission | `GroupEdit` |

## Path Parameters

| Parameter | Type | Required | Description |
|---|---|---|---|
| `groupId` | guid | Yes | The id of the group. Must equal `groupId` in the body. |

## Request Body

| Field | Type | Required | Description |
|---|---|---|---|
| `groupId` | guid | Yes | The id of the group. |
| `permissionNames` | array | Yes | The permission names the group should have, as strings. At least one, and each must be a known permission. |

```json
{
  "groupId": "2b4d6f80-1a3c-4e5f-9a7b-8c9d0e1f2a3b",
  "permissionNames": [
    "FlowRead",
    "FlowEdit"
  ]
}
```

## Response

`200 OK` with the permissions that were set.

```json
[
  {
    "id": "8e7d6c5b-4a39-4281-9706-5f4e3d2c1b0a",
    "permissionName": "FlowRead",
    "groupId": "2b4d6f80-1a3c-4e5f-9a7b-8c9d0e1f2a3b"
  }
]
```

| Field | Type | Description |
|---|---|---|
| `[].id` | guid | The id of the permission entry. |
| `[].permissionName` | string | The permission name. |
| `[].groupId` | guid | The group id. |

## Errors

| Status | When |
|---|---|
| `400` | The group id in the path and in the body differ, `groupId` is empty, `permissionNames` is empty, or a name is not a known permission. |

Authentication and permission errors are listed in the [overview](../overview.md#errors).

## Code Examples

### cURL

```bash
curl -X POST "https://{host}/api/groups/{groupId}/permissions" \
  -H "Authorization: Bearer {token}" \
  -H "Content-Type: application/json" \
  -d '{
  "groupId": "2b4d6f80-1a3c-4e5f-9a7b-8c9d0e1f2a3b",
  "permissionNames": [
    "FlowRead",
    "FlowEdit"
  ]
}'
```

### C#

```csharp
using var client = new HttpClient { BaseAddress = new Uri("https://{host}") };
client.DefaultRequestHeaders.Authorization = new AuthenticationHeaderValue("Bearer", token);

var response = await client.PostAsJsonAsync($"/api/groups/{groupId}/permissions", new
{
    groupId = "2b4d6f80-1a3c-4e5f-9a7b-8c9d0e1f2a3b",
    permissionNames = new[] { "FlowRead", "FlowEdit" }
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
      "groupId": "2b4d6f80-1a3c-4e5f-9a7b-8c9d0e1f2a3b",
      "permissionNames": [
        "FlowRead",
        "FlowEdit"
      ]
    }
    """;

HttpClient client = HttpClient.newHttpClient();
HttpRequest request = HttpRequest.newBuilder(URI.create("https://{host}/api/groups/{groupId}/permissions"))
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
const response = await fetch("https://{host}/api/groups/{groupId}/permissions", {
  method: "POST",
  headers: {
    Authorization: "Bearer {token}",
    "Content-Type": "application/json",
  },
  body: JSON.stringify({
    groupId: "2b4d6f80-1a3c-4e5f-9a7b-8c9d0e1f2a3b",
    permissionNames: ["FlowRead", "FlowEdit"],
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
    "https://{host}/api/groups/{groupId}/permissions",
    headers={"Authorization": "Bearer {token}"},
    json={
        "groupId": "2b4d6f80-1a3c-4e5f-9a7b-8c9d0e1f2a3b",
        "permissionNames": ["FlowRead", "FlowEdit"],
    },
)
response.raise_for_status()
print(response.text)
```

## See Also

- [List Group Permissions](get-group-permission-list.md)
- [Get a Group](get-group.md)
- [API Overview](../overview.md)
