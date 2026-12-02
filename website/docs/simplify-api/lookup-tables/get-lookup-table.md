---
title: "Get a Lookup Table"
---
{/* AI Attribution — Loren Data AI Use Policy §8.2 | Tool: Claude Code (Anthropic) | 2026-11-20: Add Simplify API reference page - NguyenLeVy13 */}

# Get a Lookup Table

Returns one lookup table visible to the authenticated caller, including global tables and tables shared by the caller's reseller. Returns 404 if the table is not visible to the caller.

## Endpoint

`GET /api/lookup-tables/{id}`

## Access

| | |
|---|---|
| Account token | `read`: needs the `simplify:read` scope |
| Permission | `LookupTableRead` |

## Path Parameters

| Parameter | Type | Required | Description |
|---|---|---|---|
| `id` | guid | Yes | The id of the lookup table. |

## Response

`200 OK` with the lookup table.

```json
{
  "id": "3f1a7c52-8d4e-4b6a-9c10-2e5f7a8b9c01",
  "name": "Warehouse codes",
  "caseSensitive": false,
  "defaultValueId": 12,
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
| `createdBy` | guid | The account that owns the table. Omitted for global tables. |
| `roleId` | guid | The role of the owning account. |
| `creatorName` | string | The display name of the owner. |
| `isOwner` | boolean | Whether the table belongs to the authenticated caller's account. |

## Errors

| Status | When |
|---|---|
| `404` | The table does not exist or is not available to the caller's account. |

Authentication and permission errors are listed in the [overview](../overview.md#errors).

## Code Examples

### cURL

```bash
curl "https://{host}/api/lookup-tables/{id}" \
  -H "Authorization: Bearer {token}"
```

### C#

```csharp
using var client = new HttpClient { BaseAddress = new Uri("https://{host}") };
client.DefaultRequestHeaders.Authorization = new AuthenticationHeaderValue("Bearer", token);

var response = await client.GetAsync($"/api/lookup-tables/{tableId}");
response.EnsureSuccessStatusCode();
var table = await response.Content.ReadAsStringAsync();
```

### Java

```java
import java.net.URI;
import java.net.http.HttpClient;
import java.net.http.HttpRequest;
import java.net.http.HttpResponse;

HttpClient client = HttpClient.newHttpClient();
HttpRequest request = HttpRequest.newBuilder(URI.create("https://{host}/api/lookup-tables/{id}"))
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
const response = await fetch("https://{host}/api/lookup-tables/{id}", {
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
    "https://{host}/api/lookup-tables/{id}",
    headers={"Authorization": "Bearer {token}"},
)
response.raise_for_status()
print(response.text)
```

## See Also

- [List Lookup Tables](get-lookup-table-list.md)
- [Update a Lookup Table](update-lookup-table.md)
- [API Overview](../overview.md)
