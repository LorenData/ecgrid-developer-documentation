---
title: "List Partner Names"
---
{/* AI Attribution — Loren Data AI Use Policy §8.2 | Tool: Claude Code (Anthropic) | 2026-11-20: Add Simplify API reference page - NguyenLeVy13 */}

# List Partner Names

Returns the id and name of every trading partner available to the authenticated caller in a single response: partners shared across all accounts and partners in the caller's organization. Pass `connectedOnly` to keep only partners linked to the caller's customers, or `docTypeId` to keep only partners that have integration keys for that document type.

## Endpoint

`GET /api/users/partners`

## Access

| | |
|---|---|
| Account token | `read`: needs the `simplify:read` scope |
| Permission | None specific to this endpoint. |

## Query Parameters

| Parameter | Type | Required | Description |
|---|---|---|---|
| `connectedOnly` | boolean | No | When true, only partners connected to the authenticated caller's customers are returned. |
| `docTypeId` | guid | No | When set, only partners that have keys for this document type are returned. |

## Response

`200 OK` with an array of partners.

```json
[
  {
    "id": "9d8c7b6a-5f4e-4d3c-2b1a-0f9e8d7c6b5a",
    "displayName": "Acme Retail"
  }
]
```

| Field | Type | Description |
|---|---|---|
| `[].id` | guid | The partner id. |
| `[].displayName` | string | The partner name. |

## Errors

Authentication and permission errors are listed in the [overview](../overview.md#errors).

## Code Examples

### cURL

```bash
curl "https://{host}/api/users/partners?connectedOnly=true" \
  -H "Authorization: Bearer {token}"
```

### C#

```csharp
using var client = new HttpClient { BaseAddress = new Uri("https://{host}") };
client.DefaultRequestHeaders.Authorization = new AuthenticationHeaderValue("Bearer", token);

var response = await client.GetAsync("/api/users/partners?connectedOnly=true");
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
HttpRequest request = HttpRequest.newBuilder(URI.create("https://{host}/api/users/partners?connectedOnly=true"))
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
const response = await fetch("https://{host}/api/users/partners?connectedOnly=true", {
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
    "https://{host}/api/users/partners?connectedOnly=true",
    headers={"Authorization": "Bearer {token}"},
)
response.raise_for_status()
print(response.text)
```

## See Also

- [List Users](get-user-list.md)
- [API Overview](../overview.md)
