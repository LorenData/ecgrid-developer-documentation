---
title: "Delete a Lookup Value"
---
{/* AI Attribution — Loren Data AI Use Policy §8.2 | Tool: Claude Code (Anthropic) | 2026-11-20: Add Simplify API reference page - NguyenLeVy13 */}

# Delete a Lookup Value

Deletes a value from a lookup table owned by the authenticated caller's account. If the value was the table's default, the default is cleared.

## Endpoint

`DELETE /api/lookup-tables/{tableId}/values/{id}`

## Access

| | |
|---|---|
| Account token | `write`: needs the `simplify:read` and `simplify:write` scopes |
| Permission | `LookupTableDelete` |

## Path Parameters

| Parameter | Type | Required | Description |
|---|---|---|---|
| `tableId` | guid | Yes | The id of the lookup table. |
| `id` | integer | Yes | The id of the value to delete. |

## Request Body

None.

## Response

`204 No Content` when the value is deleted.

## Errors

| Status | When |
|---|---|
| `404` | The value does not exist in this table, or the table does not belong to the authenticated caller's account. |

Authentication and permission errors are listed in the [overview](../overview.md#errors).

## Code Examples

### cURL

```bash
curl -X DELETE "https://{host}/api/lookup-tables/{tableId}/values/{id}" \
  -H "Authorization: Bearer {token}"
```

### C#

```csharp
using var client = new HttpClient { BaseAddress = new Uri("https://{host}") };
client.DefaultRequestHeaders.Authorization = new AuthenticationHeaderValue("Bearer", token);

var response = await client.DeleteAsync($"/api/lookup-tables/{tableId}/values/{valueId}");
response.EnsureSuccessStatusCode();
```

### Java

```java
import java.net.URI;
import java.net.http.HttpClient;
import java.net.http.HttpRequest;
import java.net.http.HttpResponse;

HttpClient client = HttpClient.newHttpClient();
HttpRequest request = HttpRequest.newBuilder(URI.create("https://{host}/api/lookup-tables/{tableId}/values/{id}"))
    .header("Authorization", "Bearer {token}")
    .DELETE()
    .build();

HttpResponse<String> response = client.send(request, HttpResponse.BodyHandlers.ofString());
if (response.statusCode() >= 400) {
    throw new IllegalStateException(response.statusCode() + " " + response.body());
}
System.out.println(response.statusCode());
```

### Node.js

```javascript
const response = await fetch("https://{host}/api/lookup-tables/{tableId}/values/{id}", {
  method: "DELETE",
  headers: {
    Authorization: "Bearer {token}",
  },
});
if (!response.ok) {
  throw new Error(`${response.status} ${await response.text()}`);
}
console.log(response.status);
```

### Python

```python
import requests

response = requests.delete(
    "https://{host}/api/lookup-tables/{tableId}/values/{id}",
    headers={"Authorization": "Bearer {token}"},
)
response.raise_for_status()
print(response.status_code)
```

## See Also

- [Create a Lookup Value](create-lookup-value.md)
- [Update a Lookup Value](update-lookup-value.md)
- [API Overview](../overview.md)
