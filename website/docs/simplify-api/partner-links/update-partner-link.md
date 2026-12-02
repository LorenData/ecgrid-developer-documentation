---
title: "Update a Partner Link"
---
{/* AI Attribution — Loren Data AI Use Policy §8.2 | Tool: Claude Code (Anthropic) | 2026-11-20: Add Simplify API reference page - NguyenLeVy13 */}

# Update a Partner Link

Updates whether integration keys of a partner link owned by the authenticated caller's account are matched with exact upper and lower case, and returns the link.

## Endpoint

`PUT /api/partner-links/{id}`

## Access

| | |
|---|---|
| Account token | `write`: needs the `simplify:read` and `simplify:write` scopes |
| Permission | `PartnerLinkEdit` |

## Path Parameters

| Parameter | Type | Required | Description |
|---|---|---|---|
| `id` | guid | Yes | The id of the partner link. |

## Request Body

| Field | Type | Required | Description |
|---|---|---|---|
| `caseSensitive` | boolean | No | Whether integration keys are matched with exact upper and lower case. When omitted, it is set to `false`. |

```json
{
  "caseSensitive": false
}
```

## Response

`200 OK` with the updated link.

```json
{
  "id": "4a9e1b2c-8d3f-4c60-b7a5-1e2f3a4b5c6d",
  "createdBy": "9d8c7b6a-5f4e-4d3c-2b1a-0f9e8d7c6b5a",
  "partnerId": "5e4d3c2b-1a09-4f8e-b7d6-c5b4a3928170",
  "partnerName": "Northwind Traders",
  "defaultIntegrationKey": "K7hD2mQx",
  "caseSensitive": false,
  "keys": ["NWT-001", "NWT-002"]
}
```

| Field | Type | Description |
|---|---|---|
| `id` | guid | The link id. |
| `createdBy` | guid | The account that owns the link. |
| `partnerId` | guid | The trading partner. |
| `partnerName` | string | The trading partner's display name. |
| `defaultIntegrationKey` | string | The partner's own integration key, if it has one. |
| `caseSensitive` | boolean | Whether integration keys are matched with exact upper and lower case. |
| `keys` | array | The integration keys of this link, across all document types, without duplicates. |

## Errors

| Status | When |
|---|---|
| `400` | `id` in the path is empty or not a valid guid. |
| `404` | The link does not exist or belongs to another account. |

Authentication and permission errors are listed in the [overview](../overview.md#errors).

## Code Examples

### cURL

```bash
curl -X PUT "https://{host}/api/partner-links/{id}" \
  -H "Authorization: Bearer {token}" \
  -H "Content-Type: application/json" \
  -d '{"caseSensitive":false}'
```

### C#

```csharp
using var client = new HttpClient { BaseAddress = new Uri("https://{host}") };
client.DefaultRequestHeaders.Authorization = new AuthenticationHeaderValue("Bearer", token);

var response = await client.PutAsJsonAsync($"/api/partner-links/{linkId}", new { caseSensitive = false });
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
      "caseSensitive": false
    }
    """;

HttpClient client = HttpClient.newHttpClient();
HttpRequest request = HttpRequest.newBuilder(URI.create("https://{host}/api/partner-links/{id}"))
    .header("Authorization", "Bearer {token}")
    .header("Content-Type", "application/json")
    .PUT(HttpRequest.BodyPublishers.ofString(body))
    .build();

HttpResponse<String> response = client.send(request, HttpResponse.BodyHandlers.ofString());
if (response.statusCode() >= 400) {
    throw new IllegalStateException(response.statusCode() + " " + response.body());
}
System.out.println(response.body());
```

### Node.js

```javascript
const response = await fetch("https://{host}/api/partner-links/{id}", {
  method: "PUT",
  headers: {
    Authorization: "Bearer {token}",
    "Content-Type": "application/json",
  },
  body: JSON.stringify({ caseSensitive: false }),
});
if (!response.ok) {
  throw new Error(`${response.status} ${await response.text()}`);
}
console.log(await response.text());
```

### Python

```python
import requests

response = requests.put(
    "https://{host}/api/partner-links/{id}",
    headers={"Authorization": "Bearer {token}"},
    json={"caseSensitive": False},
)
response.raise_for_status()
print(response.text)
```

## See Also

- [Get a Partner Link](get-partner-link.md)
- [Delete a Partner Link](delete-partner-link.md)
- [API Overview](../overview.md)
