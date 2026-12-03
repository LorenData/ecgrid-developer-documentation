---
title: "Get Entities Related to a Log Entry"
---
{/* AI Attribution — Loren Data AI Use Policy §8.2 | Tool: Claude Code (Anthropic) | 2026-11-20: Add Simplify API reference page - NguyenLeVy13 */}

# Get Entities Related to a Log Entry

Returns the flows, flow steps or maps that a user log entry refers to, with their current names. Returns at most 20 items; `truncated` is true when more were referenced. Returns 404 if the log entry is not visible to the caller.

## Endpoint

`GET /api/user-logs/{id}/related-entities`

## Access

| | |
|---|---|
| Account token | `read`: needs the `simplify:read` scope |
| Permission | `UserLogRead` |

## Path Parameters

| Parameter | Type | Required | Description |
|---|---|---|---|
| `id` | guid | Yes | The id of the log entry. |

## Response

`200 OK` with the related entities.

```json
{
  "items": [
    {
      "type": "Flow",
      "id": "0b6f4a52-3c1e-4d0a-9a51-6a3f2c9d7e10",
      "nameParts": [
        "Shopify orders to NetSuite"
      ],
      "toggleState": {
        "kind": "enabled",
        "enabled": true
      },
      "isDeleted": false,
      "url": "/flows/0b6f4a52-3c1e-4d0a-9a51-6a3f2c9d7e10"
    }
  ],
  "truncated": false
}
```

| Field | Type | Description |
|---|---|---|
| `items` | array | The related entities, at most 20. |
| `items[].type` | string | `Flow`, `Map` or `FlowStep`. |
| `items[].id` | guid | The entity id. |
| `items[].nameParts` | array | The display name. A map is shown as its two document types. |
| `items[].description` | string | A second line of text, such as the flow of a step. |
| `items[].toggleState` | object | The state the entity was switched to, with `kind` and `enabled`. |
| `items[].isDeleted` | boolean | Whether the entity has since been deleted. |
| `items[].url` | string | The app path that opens the entity. Missing for deleted entities. |
| `truncated` | boolean | True when the entry refers to more than 20 entities. |

## Errors

| Status | When |
|---|---|
| `400` | The authenticated caller is banned. |
| `404` | The log entry does not exist. |

Authentication and permission errors are listed in the [overview](../overview.md#errors).

## Code Examples

### cURL

```bash
curl "https://{host}/api/user-logs/{id}/related-entities" \
  -H "Authorization: Bearer {token}"
```

### C#

```csharp
using var client = new HttpClient { BaseAddress = new Uri("https://{host}") };
client.DefaultRequestHeaders.Authorization = new AuthenticationHeaderValue("Bearer", token);

var response = await client.GetAsync($"/api/user-logs/{id}/related-entities");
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
HttpRequest request = HttpRequest.newBuilder(URI.create("https://{host}/api/user-logs/{id}/related-entities"))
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
const response = await fetch("https://{host}/api/user-logs/{id}/related-entities", {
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
    "https://{host}/api/user-logs/{id}/related-entities",
    headers={"Authorization": "Bearer {token}"},
)
response.raise_for_status()
print(response.text)
```

## See Also

- [Get User Log Entries with Filtering and Pagination](get-user-log-data-grid.md)
- [API Overview](../overview.md)
