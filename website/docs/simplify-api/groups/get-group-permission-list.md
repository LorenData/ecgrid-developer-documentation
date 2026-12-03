---
title: "List Group Permissions"
---
{/* AI Attribution — Loren Data AI Use Policy §8.2 | Tool: Claude Code (Anthropic) | 2026-11-20: Add Simplify API reference page - NguyenLeVy13 */}

# List Group Permissions

Returns all permission names assigned to a group owned by the authenticated caller's account, in a single response. The list is empty if the group does not exist or is not owned by the caller's account.

## Endpoint

`GET /api/groups/{groupId}/permissions/list`

## Access

| | |
|---|---|
| Account token | `read`: needs the `simplify:read` scope |

## Path Parameters

| Parameter | Type | Required | Description |
|---|---|---|---|
| `groupId` | guid | Yes | The id of the group. |

## Response

`200 OK` with an array of permissions.

```json
[
  {
    "groupId": "2b4d6f80-1a3c-4e5f-9a7b-8c9d0e1f2a3b",
    "permissionName": "FlowRead"
  }
]
```

| Field | Type | Description |
|---|---|---|
| `[].groupId` | guid | The group id. |
| `[].permissionName` | string | The permission name. |

## Errors

Authentication and permission errors are listed in the [overview](../overview.md#errors).

## Code Examples

### cURL

```bash
curl "https://{host}/api/groups/{groupId}/permissions/list" \
  -H "Authorization: Bearer {token}"
```

### C#

```csharp
using var client = new HttpClient { BaseAddress = new Uri("https://{host}") };
client.DefaultRequestHeaders.Authorization = new AuthenticationHeaderValue("Bearer", token);

var response = await client.GetAsync($"/api/groups/{groupId}/permissions/list");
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
HttpRequest request = HttpRequest.newBuilder(URI.create("https://{host}/api/groups/{groupId}/permissions/list"))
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
const response = await fetch("https://{host}/api/groups/{groupId}/permissions/list", {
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
    "https://{host}/api/groups/{groupId}/permissions/list",
    headers={"Authorization": "Bearer {token}"},
)
response.raise_for_status()
print(response.text)
```

## See Also

- [Set Group Permissions](create-or-update-permission.md)
- [Get a Group](get-group.md)
- [API Overview](../overview.md)
