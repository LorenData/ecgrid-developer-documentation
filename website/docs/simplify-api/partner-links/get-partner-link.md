---
title: "Get a Partner Link"
---
{/* AI Attribution — Loren Data AI Use Policy §8.2 | Tool: Claude Code (Anthropic) | 2026-11-20: Add Simplify API reference page - NguyenLeVy13 */}

# Get a Partner Link

Returns one partner link owned by the authenticated caller's account, with the partner's name and the link's integration keys.

## Endpoint

`GET /api/partner-links/{id}`

## Access

| | |
|---|---|
| Account token | `read`: needs the `simplify:read` scope |
| Permission | `PartnerLinkRead` |

## Path Parameters

| Parameter | Type | Required | Description |
|---|---|---|---|
| `id` | guid | Yes | The id of the partner link. |

## Response

`200 OK` with the link.

```json
{
  "id": "4a9e1b2c-8d3f-4c60-b7a5-1e2f3a4b5c6d",
  "createdBy": "9d8c7b6a-5f4e-4d3c-2b1a-0f9e8d7c6b5a",
  "partnerId": "5e4d3c2b-1a09-4f8e-b7d6-c5b4a3928170",
  "partnerName": "Northwind Traders",
  "defaultIntegrationKey": "K7hD2mQx",
  "caseSensitive": true,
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
| `404` | The link does not exist or belongs to another account. |

Authentication and permission errors are listed in the [overview](../overview.md#errors).

## Code Examples

### cURL

```bash
curl "https://{host}/api/partner-links/{id}" \
  -H "Authorization: Bearer {token}"
```

### C#

```csharp
using var client = new HttpClient { BaseAddress = new Uri("https://{host}") };
client.DefaultRequestHeaders.Authorization = new AuthenticationHeaderValue("Bearer", token);

var response = await client.GetAsync($"/api/partner-links/{linkId}");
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
HttpRequest request = HttpRequest.newBuilder(URI.create("https://{host}/api/partner-links/{id}"))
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
const response = await fetch("https://{host}/api/partner-links/{id}", {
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
    "https://{host}/api/partner-links/{id}",
    headers={"Authorization": "Bearer {token}"},
)
response.raise_for_status()
print(response.text)
```

## See Also

- [Update a Partner Link](update-partner-link.md)
- [Get Partner Links with Filtering and Pagination](get-partner-link-data-grid.md)
- [API Overview](../overview.md)
