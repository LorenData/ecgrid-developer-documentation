---
title: "List Partners with Details"
---
{/* AI Attribution — Loren Data AI Use Policy §8.2 | Tool: Claude Code (Anthropic) | 2026-11-20: Add Simplify API reference page - NguyenLeVy13 */}

# List Partners with Details

Returns all trading partners visible to the authenticated caller in a single response, sorted by name, with each partner's email, logo, integration key, EDI settings and maps. A host sees every partner; other callers see partners shared across all accounts and partners in their own organization.

## Endpoint

`GET /api/partners/grid`

## Access

| | |
|---|---|
| Account token | `read`: needs the `simplify:read` scope |
| Permission | `PartnerRead` |

## Response

`200 OK` with an array of partners.

```json
[
  {
    "id": "5e4d3c2b-1a09-4f8e-b7d6-c5b4a3928170",
    "displayName": "Northwind Traders",
    "email": "edi@northwind.example.com",
    "integrationKey": "K7hD2mQx",
    "ediConfigs": [
      {
        "id": "2f1e0d9c-8b7a-4695-a483-72615f4e3d2c",
        "segmentTerminator": "~",
        "elementSeparator": "*",
        "componentSeparator": ">",
        "decimalIndicator": ".",
        "releaseCharacter": "?",
        "ediQualifier": "ZZ",
        "ediId": "NORTHWIND",
        "gsId": "NORTHWIND"
      }
    ],
    "maps": [],
    "creatorName": "Acme Reseller",
    "isOwner": true,
    "hasMap": false
  }
]
```

| Field | Type | Description |
|---|---|---|
| `id` | guid | The partner id. |
| `displayName` | string | The partner's display name. |
| `email` | string | The partner's email address. |
| `logoPath` | string | The path of the partner's logo, if any. |
| `integrationKey` | string | The partner's own integration key. |
| `ediConfigs` | array | The partner's EDI settings. |
| `ediConfigs[].id` | guid | The settings id. |
| `ediConfigs[].docTypeId` | guid | The document type the settings apply to. Omitted for the partner's default settings. |
| `ediConfigs[].docTypeName` | string | The document type name. |
| `ediConfigs[].segmentTerminator` | string | The segment terminator. |
| `ediConfigs[].elementSeparator` | string | The element separator. |
| `ediConfigs[].componentSeparator` | string | The component separator. |
| `ediConfigs[].decimalIndicator` | string | The decimal indicator. |
| `ediConfigs[].releaseCharacter` | string | The release character. |
| `ediConfigs[].ediQualifier` | string | The EDI qualifier. |
| `ediConfigs[].ediId` | string | The EDI id. |
| `ediConfigs[].gsId` | string | The GS id. |
| `maps` | array | Maps of the partner. Not filled by this endpoint. |
| `creatorName` | string | The reseller that created the partner, or the host name for global partners. |
| `isOwner` | boolean | Whether the authenticated caller's account created the partner. |
| `hasMap` | boolean | Whether the partner has at least one map. |

## Errors

Authentication and permission errors are listed in the [overview](../overview.md#errors).

## Code Examples

### cURL

```bash
curl "https://{host}/api/partners/grid" \
  -H "Authorization: Bearer {token}"
```

### C#

```csharp
using var client = new HttpClient { BaseAddress = new Uri("https://{host}") };
client.DefaultRequestHeaders.Authorization = new AuthenticationHeaderValue("Bearer", token);

var response = await client.GetAsync("/api/partners/grid");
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
HttpRequest request = HttpRequest.newBuilder(URI.create("https://{host}/api/partners/grid"))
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
const response = await fetch("https://{host}/api/partners/grid", {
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
    "https://{host}/api/partners/grid",
    headers={"Authorization": "Bearer {token}"},
)
response.raise_for_status()
print(response.text)
```

## See Also

- [Create a Partner](create-partner.md)
- [Download Partner Maps](download-partner-maps.md)
- [API Overview](../overview.md)
