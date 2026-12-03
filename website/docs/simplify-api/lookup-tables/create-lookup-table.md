---
title: "Create a Lookup Table"
---
{/* AI Attribution — Loren Data AI Use Policy §8.2 | Tool: Claude Code (Anthropic) | 2026-11-20: Add Simplify API reference page - NguyenLeVy13 */}

# Create a Lookup Table

Creates an empty lookup table owned by the authenticated caller's account and returns it. The name must be unique among the lookup tables visible to the caller.

## Endpoint

`POST /api/lookup-tables`

## Access

| | |
|---|---|
| Account token | `write`: needs the `simplify:read` and `simplify:write` scopes |
| Permission | `LookupTableEdit` |

## Request Body

| Field | Type | Required | Description |
|---|---|---|---|
| `name` | string | Yes | The table name. Must be unique among the lookup tables visible to the authenticated caller. |
| `caseSensitive` | boolean | No | Whether value matching on this table is case sensitive. Defaults to `false`. |

```json
{
  "name": "Warehouse codes",
  "caseSensitive": false
}
```

## Response

`200 OK` with the new lookup table.

```json
{
  "id": "3f1a7c52-8d4e-4b6a-9c10-2e5f7a8b9c01",
  "name": "Warehouse codes",
  "caseSensitive": false,
  "createdBy": "9d8c7b6a-5f4e-4d3c-2b1a-0f9e8d7c6b5a",
  "roleId": "1c2d3e4f-5a6b-4c7d-8e9f-0a1b2c3d4e5f",
  "creatorName": "Example Customer",
  "isOwner": true
}
```

| Field | Type | Description |
|---|---|---|
| `id` | guid | The lookup table id. |
| `name` | string | The table name. |
| `caseSensitive` | boolean | Whether value matching is case sensitive. |
| `defaultValueId` | integer | The id of the default value, when one is set. |
| `createdBy` | guid | The account that owns the table. |
| `roleId` | guid | The role of the owning account. |
| `creatorName` | string | The display name of the owner. |
| `isOwner` | boolean | Whether the table belongs to the caller's account. |

## Errors

| Status | When |
|---|---|
| `400` | `name` is empty, or another lookup table visible to the caller already has this name. |

Authentication and permission errors are listed in the [overview](../overview.md#errors).

## Code Examples

### cURL

```bash
curl -X POST "https://{host}/api/lookup-tables" \
  -H "Authorization: Bearer {token}" \
  -H "Content-Type: application/json" \
  -d '{"name":"Warehouse codes","caseSensitive":false}'
```

### C#

```csharp
using var client = new HttpClient { BaseAddress = new Uri("https://{host}") };
client.DefaultRequestHeaders.Authorization = new AuthenticationHeaderValue("Bearer", token);

var response = await client.PostAsJsonAsync("/api/lookup-tables", new
{
    name = "Warehouse codes",
    caseSensitive = false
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
      "name": "Warehouse codes",
      "caseSensitive": false
    }
    """;

HttpClient client = HttpClient.newHttpClient();
HttpRequest request = HttpRequest.newBuilder(URI.create("https://{host}/api/lookup-tables"))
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
const response = await fetch("https://{host}/api/lookup-tables", {
  method: "POST",
  headers: {
    Authorization: "Bearer {token}",
    "Content-Type": "application/json",
  },
  body: JSON.stringify({ name: "Warehouse codes", caseSensitive: false }),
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
    "https://{host}/api/lookup-tables",
    headers={"Authorization": "Bearer {token}"},
    json={"name": "Warehouse codes", "caseSensitive": False},
)
response.raise_for_status()
print(response.text)
```

## See Also

- [Get a Lookup Table](get-lookup-table.md)
- [Create a Lookup Value](create-lookup-value.md)
- [API Overview](../overview.md)
