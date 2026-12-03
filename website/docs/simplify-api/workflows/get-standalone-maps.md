---
title: "List Standalone Maps"
---
{/* AI Attribution — Loren Data AI Use Policy §8.2 | Tool: Claude Code (Anthropic) | 2026-11-20: Add Simplify API reference page - NguyenLeVy13 */}

# List Standalone Maps

Returns all compiled standalone maps that can be run through the transform endpoint in a single response, with their source and destination document types and, for partner copies, the partner name.

## Endpoint

`GET /api/workflows/maps`

## Access

| | |
|---|---|
| Account token | `read`: needs the `simplify:read` scope |
| Permission | `WorkflowExecute` |

## Response

`200 OK` with an array of maps, ordered by source document type, then destination document type.

```json
[
  {
    "mapId": "2a3b4c5d-6e7f-4a8b-9c0d-1e2f3a4b5c6d",
    "description": "Orders to 850",
    "sourceDocTypeName": "Order XML",
    "sourceDocTypeAlias": "order-xml",
    "destDocTypeName": "X12 850",
    "destDocTypeAlias": "x12-850",
    "partnerId": "5d4c3b2a-1f0e-4d9c-8b7a-6f5e4d3c2b1a",
    "partnerName": "Contoso",
    "createdOn": "2026-08-01T10:00:00Z",
    "modifiedOn": "2026-09-12T08:30:00Z"
  }
]
```

| Field | Type | Description |
|---|---|---|
| `[].mapId` | guid | The map id. Pass it as `mapId` to [Execute a Standalone Map](execute-workflow.md). |
| `[].description` | string | The map description. |
| `[].sourceDocTypeName` | string | The name of the input document type. |
| `[].sourceDocTypeAlias` | string | The alias of the input document type. |
| `[].destDocTypeName` | string | The name of the output document type. |
| `[].destDocTypeAlias` | string | The alias of the output document type. |
| `[].partnerId` | guid | The partner the map was made for. Omitted for maps that are not partner-specific. |
| `[].partnerName` | string | The partner name. Omitted when there is no partner. |
| `[].createdOn` | date-time | When the map was created. |
| `[].modifiedOn` | date-time | When the map last changed. |

## Errors

Authentication and permission errors are listed in the [overview](../overview.md#errors).

## Code Examples

### cURL

```bash
curl "https://{host}/api/workflows/maps" \
  -H "Authorization: Bearer {token}"
```

### C#

```csharp
using var client = new HttpClient { BaseAddress = new Uri("https://{host}") };
client.DefaultRequestHeaders.Authorization = new AuthenticationHeaderValue("Bearer", token);

var response = await client.GetAsync("/api/workflows/maps");
response.EnsureSuccessStatusCode();
var maps = await response.Content.ReadAsStringAsync();
```

### Java

```java
import java.net.URI;
import java.net.http.HttpClient;
import java.net.http.HttpRequest;
import java.net.http.HttpResponse;

HttpClient client = HttpClient.newHttpClient();
HttpRequest request = HttpRequest.newBuilder(URI.create("https://{host}/api/workflows/maps"))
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
const response = await fetch("https://{host}/api/workflows/maps", {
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
    "https://{host}/api/workflows/maps",
    headers={"Authorization": "Bearer {token}"},
)
response.raise_for_status()
print(response.text)
```

## See Also

- [Execute a Standalone Map](execute-workflow.md)
- [Get a Transformation Result](get-workflow.md)
- [API Overview](../overview.md)
