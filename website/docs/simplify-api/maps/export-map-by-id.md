---
title: "Export a Map"
---
{/* AI Attribution — Loren Data AI Use Policy §8.2 | Tool: Claude Code (Anthropic) | 2026-11-20: Add Simplify API reference page - NguyenLeVy13 */}

# Export a Map

Returns one map visible to the authenticated caller with its links and rules, as JSON by default or as a ZIP of CSV files when the Accept header asks for `application/zip`. Returns 406 for any other Accept value.

## Endpoint

`GET /api/maps/{mapId}/export`

## Access

| | |
|---|---|
| Account token | `read`: needs the `simplify:read` scope |
| Permission | `MapRead` |

## Path Parameters

| Parameter | Type | Required | Description |
|---|---|---|---|
| `mapId` | guid | Yes | The id of the map. |

## Request Headers

| Header | Required | Description |
|---|---|---|
| `Accept` | No | `application/json` (default; `*/*` also gives JSON) or `application/zip`. |

## Response

`200 OK` with the map as JSON, or, for `Accept: application/zip`, a ZIP file (content type `application/zip`) with one CSV file for the map links and one for the rules of each document type.

```json
{
  "mapId": "e1f2a3b4-c5d6-4e7f-8a9b-0c1d2e3f4a5b",
  "mapName": "Shopify Order to X12 850",
  "standalone": false,
  "sourceDocument": { "id": "5b7e1c3a-2f4d-4a68-8c90-1d2e3f4a5b6c", "name": "Shopify Order", "type": "Json" },
  "destinationDocument": { "id": "7c8d9e0f-1a2b-4c3d-8e4f-5a6b7c8d9e0f", "name": "X12 850", "type": "AnsiX12" },
  "mappingLinks": [
    {
      "linkId": 1001,
      "sourceXpath": "/order/number",
      "destinationXpath": "/850/BEG/BEG03",
      "transformationRule": null,
      "clonedLink": false,
      "namespaceValue": null,
      "description": null,
      "linkType": "ElementLink",
      "parentId": null
    }
  ],
  "sourceRules": [],
  "destinationRules": []
}
```

| Field | Type | Description |
|---|---|---|
| `mapId` | guid | The map id. |
| `mapName` | string | A readable name of the map. |
| `standalone` | boolean | Whether the map can be called through the transform API on its own. |
| `sourceDocument` | object | The source document type: `id`, `name` and `type` (the format, such as `Json`, `AnsiX12`, `EdiFact`, `Xml`). |
| `destinationDocument` | object | The destination document type, in the same shape. |
| `mappingLinks` | array | The links of the map. |
| `mappingLinks[].linkId` | integer | The link id. |
| `mappingLinks[].sourceXpath` | string | The source path. |
| `mappingLinks[].destinationXpath` | string | The destination path. |
| `mappingLinks[].transformationRule` | object | The link code as `{ "type": "CSharp", "code": "..." }`, or `null` when there is none. |
| `mappingLinks[].clonedLink` | boolean | Whether the link is a cloned link. |
| `mappingLinks[].namespaceValue` | string | The namespace, when set. |
| `mappingLinks[].description` | string | The description, when set. |
| `mappingLinks[].linkType` | string | `AttributeLink`, `SegmentLink` or `ElementLink`. |
| `mappingLinks[].parentId` | integer | The parent link id, or `null`. |
| `sourceRules`, `destinationRules` | array | The rules of the source and destination document types. |
| `sourceRules[].ruleId` | guid | The rule id. |
| `sourceRules[].xpath` | string | The field path. |
| `sourceRules[].ruleType` | string | The rule type. |
| `sourceRules[].description` | string | The business note. |
| `sourceRules[].ruleValue` | string | The rule value. |
| `sourceRules[].required` | boolean | Whether the rule is required. |
| `sourceRules[].level` | string | The level of the rule owner. |
| `sourceRules[].creator` | string | The rule owner. |
| `sourceRules[].mapLinkId` | integer | The cloned map link the rule belongs to, when set. |

`destinationRules` items have the same fields as `sourceRules`. In this response, empty fields are returned as `null` rather than left out.

## Errors

| Status | When |
|---|---|
| `400` | `mapId` is not a valid guid. |
| `404` | The map cannot be found. |
| `406` | The `Accept` header asks for neither `application/json` nor `application/zip`. |

Authentication and permission errors are listed in the [overview](../overview.md#errors).

## Code Examples

### cURL

```bash
curl "https://{host}/api/maps/{mapId}/export" \
  -H "Authorization: Bearer {token}" \
  -H "Accept: application/json"
```

### C#

```csharp
using var client = new HttpClient { BaseAddress = new Uri("https://{host}") };
client.DefaultRequestHeaders.Authorization = new AuthenticationHeaderValue("Bearer", token);
client.DefaultRequestHeaders.Accept.Add(new MediaTypeWithQualityHeaderValue("application/json"));

var response = await client.GetAsync($"/api/maps/{mapId}/export");
response.EnsureSuccessStatusCode();
var map = await response.Content.ReadAsStringAsync();
```

### Java

```java
import java.net.URI;
import java.net.http.HttpClient;
import java.net.http.HttpRequest;
import java.net.http.HttpResponse;

HttpClient client = HttpClient.newHttpClient();
HttpRequest request = HttpRequest.newBuilder(URI.create("https://{host}/api/maps/{mapId}/export"))
    .header("Authorization", "Bearer {token}")
    .header("Accept", "application/json")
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
const response = await fetch("https://{host}/api/maps/{mapId}/export", {
  headers: {
    Authorization: "Bearer {token}",
    Accept: "application/json",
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
    "https://{host}/api/maps/{mapId}/export",
    headers={"Authorization": "Bearer {token}", "Accept": "application/json"},
)
response.raise_for_status()
print(response.text)
```

## See Also

- [Export Map Links and Rules](export-map-links.md)
- [Get a Map](get-map.md)
- [API Overview](../overview.md)
