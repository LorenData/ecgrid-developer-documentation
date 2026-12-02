---
title: "Create a Partner Link"
---
{/* AI Attribution — Loren Data AI Use Policy §8.2 | Tool: Claude Code (Anthropic) | 2026-11-20: Add Simplify API reference page - NguyenLeVy13 */}

# Create a Partner Link

Creates a link between the authenticated caller's account and a trading partner, so that integration keys can be used to recognize that partner's documents, and returns it. Returns 404 if the partner is not visible to the caller.

## Endpoint

`POST /api/partner-links`

## Access

| | |
|---|---|
| Account token | `write`: needs the `simplify:read` and `simplify:write` scopes |
| Permission | `PartnerLinkEdit` |

## Request Body

| Field | Type | Required | Description |
|---|---|---|---|
| `userId` | guid | Yes | Must not be an empty GUID. |
| `partnerId` | guid | Yes | The id of the trading partner to link. |
| `caseSensitive` | boolean | No | Whether integration keys are matched with exact upper and lower case. Default `false`. |

```json
{
  "userId": "9d8c7b6a-5f4e-4d3c-2b1a-0f9e8d7c6b5a",
  "partnerId": "5e4d3c2b-1a09-4f8e-b7d6-c5b4a3928170",
  "caseSensitive": true
}
```

## Response

`200 OK` with the new link.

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
| `400` | `userId` or `partnerId` is empty. |
| `404` | The partner does not exist or is not available to the authenticated caller's account. |

Authentication and permission errors are listed in the [overview](../overview.md#errors).

## Code Examples

### cURL

```bash
curl -X POST "https://{host}/api/partner-links" \
  -H "Authorization: Bearer {token}" \
  -H "Content-Type: application/json" \
  -d '{"userId":"9d8c7b6a-5f4e-4d3c-2b1a-0f9e8d7c6b5a","partnerId":"5e4d3c2b-1a09-4f8e-b7d6-c5b4a3928170","caseSensitive":true}'
```

### C#

```csharp
using var client = new HttpClient { BaseAddress = new Uri("https://{host}") };
client.DefaultRequestHeaders.Authorization = new AuthenticationHeaderValue("Bearer", token);

var response = await client.PostAsJsonAsync("/api/partner-links", new { userId, partnerId, caseSensitive = true });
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
      "userId": "9d8c7b6a-5f4e-4d3c-2b1a-0f9e8d7c6b5a",
      "partnerId": "5e4d3c2b-1a09-4f8e-b7d6-c5b4a3928170",
      "caseSensitive": true
    }
    """;

HttpClient client = HttpClient.newHttpClient();
HttpRequest request = HttpRequest.newBuilder(URI.create("https://{host}/api/partner-links"))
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
const response = await fetch("https://{host}/api/partner-links", {
  method: "POST",
  headers: {
    Authorization: "Bearer {token}",
    "Content-Type": "application/json",
  },
  body: JSON.stringify({
    userId: "9d8c7b6a-5f4e-4d3c-2b1a-0f9e8d7c6b5a",
    partnerId: "5e4d3c2b-1a09-4f8e-b7d6-c5b4a3928170",
    caseSensitive: true,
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
    "https://{host}/api/partner-links",
    headers={"Authorization": "Bearer {token}"},
    json={
        "userId": "9d8c7b6a-5f4e-4d3c-2b1a-0f9e8d7c6b5a",
        "partnerId": "5e4d3c2b-1a09-4f8e-b7d6-c5b4a3928170",
        "caseSensitive": True,
    },
)
response.raise_for_status()
print(response.text)
```

## See Also

- [Get a Partner Link](get-partner-link.md)
- [Update Integration Keys of a Partner Link](add-integration-key.md)
- [API Overview](../overview.md)
