---
title: "Set a Lookup Table Default Value"
---
{/* AI Attribution — Loren Data AI Use Policy §8.2 | Tool: Claude Code (Anthropic) | 2026-11-20: Add Simplify API reference page - NguyenLeVy13 */}

# Set a Lookup Table Default Value

Sets the default value of a lookup table owned by the authenticated caller's account. If the given value is already the default, the default is cleared.

## Endpoint

`PUT /api/lookup-tables/{id}/default`

## Access

| | |
|---|---|
| Account token | `write`: needs the `simplify:read` and `simplify:write` scopes |
| Permission | `LookupTableEdit` |

## Path Parameters

| Parameter | Type | Required | Description |
|---|---|---|---|
| `id` | guid | Yes | The id of the lookup table. |

## Request Body

| Field | Type | Required | Description |
|---|---|---|---|
| `defaultValueId` | integer | Yes | The id of a value in this table. |

```json
{
  "defaultValueId": 12
}
```

## Response

`204 No Content` when the default is set or cleared.

## Errors

| Status | When |
|---|---|
| `400` | `defaultValueId` is not a value of this table. |
| `404` | The table does not exist or does not belong to the authenticated caller's account. |

Authentication and permission errors are listed in the [overview](../overview.md#errors).

## Code Examples

### cURL

```bash
curl -X PUT "https://{host}/api/lookup-tables/{id}/default" \
  -H "Authorization: Bearer {token}" \
  -H "Content-Type: application/json" \
  -d '{"defaultValueId":12}'
```

### C#

```csharp
using var client = new HttpClient { BaseAddress = new Uri("https://{host}") };
client.DefaultRequestHeaders.Authorization = new AuthenticationHeaderValue("Bearer", token);

var response = await client.PutAsJsonAsync($"/api/lookup-tables/{tableId}/default", new
{
    defaultValueId = 12
});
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
      "defaultValueId": 12
    }
    """;

HttpClient client = HttpClient.newHttpClient();
HttpRequest request = HttpRequest.newBuilder(URI.create("https://{host}/api/lookup-tables/{id}/default"))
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
const response = await fetch("https://{host}/api/lookup-tables/{id}/default", {
  method: "PUT",
  headers: {
    Authorization: "Bearer {token}",
    "Content-Type": "application/json",
  },
  body: JSON.stringify({ defaultValueId: 12 }),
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
    "https://{host}/api/lookup-tables/{id}/default",
    headers={"Authorization": "Bearer {token}"},
    json={"defaultValueId": 12},
)
response.raise_for_status()
print(response.status_code)
```

## See Also

- [Get a Lookup Table](get-lookup-table.md)
- [Create a Lookup Value](create-lookup-value.md)
- [API Overview](../overview.md)
