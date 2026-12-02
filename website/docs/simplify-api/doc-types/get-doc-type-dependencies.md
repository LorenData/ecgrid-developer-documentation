---
title: "Get Document Type Dependencies"
---
{/* AI Attribution — Loren Data AI Use Policy §8.2 | Tool: Claude Code (Anthropic) | 2026-11-20: Add Simplify API reference page - NguyenLeVy13 */}

# Get Document Type Dependencies

Returns what uses a document type owned by the authenticated caller's account: documents, maps, EDI configurations, integration keys, HTML templates and flows. `canDelete` is true only when nothing uses it. Returns 404 if the document type is not owned by the caller's account. Available to hosts and resellers only.

## Endpoint

`GET /api/doc-types/{id}/dependencies`

## Access

| | |
|---|---|
| Account token | Not accepted. Use a browser session or a personal access token. |
| Permission | `DocTypeDelete`, `HostOrResellers` |
| Role | Host or reseller |

## Path Parameters

| Parameter | Type | Required | Description |
|---|---|---|---|
| `id` | guid | Yes | The id of the document type. |

## Response

`200 OK` with the dependencies.

```json
{
  "affectedDocumentCount": 0,
  "maps": [
    { "id": "5c2e7a19-84d3-4b60-9f1a-3d8e0b6c4a72", "name": "Purchase Order CSV → Invoice XML", "count": 1 }
  ],
  "ediConfigs": [],
  "integrationKeyCount": 0,
  "htmlTemplateCount": 0,
  "flowCount": 2,
  "canDelete": false
}
```

| Field | Type | Description |
|---|---|---|
| `affectedDocumentCount` | integer | The number of documents of this type. |
| `maps` | array | The maps that use this document type as source or destination. |
| `maps[].id` | guid | The id of one map in the group. |
| `maps[].name` | string | The source and destination names, such as `Source → Destination`. |
| `maps[].count` | integer | The number of maps with this source and destination. |
| `ediConfigs` | array | The EDI configurations that use this document type. |
| `ediConfigs[].id` | guid | The EDI configuration id. |
| `integrationKeyCount` | integer | The number of integration keys that use it. |
| `htmlTemplateCount` | integer | The number of HTML templates that use it. |
| `flowCount` | integer | The number of flows with a step that uses it. |
| `canDelete` | boolean | `true` when none of the above uses the document type. |

## Errors

| Status | When |
|---|---|
| `404` | The document type does not exist or does not belong to the authenticated caller's account. |

Authentication and permission errors are listed in the [overview](../overview.md#errors).

## Code Examples

### cURL

```bash
curl "https://{host}/api/doc-types/{id}/dependencies" \
  -H "Authorization: Bearer {token}"
```

### C#

```csharp
using var client = new HttpClient { BaseAddress = new Uri("https://{host}") };
client.DefaultRequestHeaders.Authorization = new AuthenticationHeaderValue("Bearer", token);

var dependencies = await client.GetFromJsonAsync<JsonElement>($"/api/doc-types/{docTypeId}/dependencies");
```

### Java

```java
import java.net.URI;
import java.net.http.HttpClient;
import java.net.http.HttpRequest;
import java.net.http.HttpResponse;

HttpClient client = HttpClient.newHttpClient();
HttpRequest request = HttpRequest.newBuilder(URI.create("https://{host}/api/doc-types/{id}/dependencies"))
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
const response = await fetch("https://{host}/api/doc-types/{id}/dependencies", {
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
    "https://{host}/api/doc-types/{id}/dependencies",
    headers={"Authorization": "Bearer {token}"},
)
response.raise_for_status()
print(response.text)
```

## See Also

- [Delete a Document Type](delete-doc-type.md)
- [Get a Document Type](get-doc-type.md)
- [API Overview](../overview.md)
