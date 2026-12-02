---
title: "List Flow Trigger Options"
---
{/* AI Attribution — Loren Data AI Use Policy §8.2 | Tool: Claude Code (Anthropic) | 2026-11-20: Add Simplify API reference page - NguyenLeVy13 */}

# List Flow Trigger Options

Returns all trigger actions used by the not-deleted flows of the authenticated caller's account in a single response, each with the document types it is used with.

## Endpoint

`GET /api/flows/trigger-options`

## Access

| | |
|---|---|
| Account token | `read`: needs the `simplify:read` scope |
| Permission | `FlowRead` |

## Response

`200 OK` with an array of trigger options.

```json
[
  {
    "actionId": "4b5c6d7e-8f9a-4b0c-9d1e-2f3a4b5c6d7e",
    "actionAlias": "shopify-receive-order",
    "docTypeIds": ["2a3b4c5d-6e7f-4a8b-9c0d-1e2f3a4b5c6d"]
  }
]
```

| Field | Type | Description |
|---|---|---|
| `[].actionId` | guid | The trigger action. |
| `[].actionAlias` | string | The action's alias. |
| `[].docTypeIds` | array | The document types the trigger is used with in the authenticated caller's flows. |

## Errors

Authentication and permission errors are listed in the [overview](../overview.md#errors).

## Code Examples

### cURL

```bash
curl "https://{host}/api/flows/trigger-options" \
  -H "Authorization: Bearer {token}"
```

### C#

```csharp
using var client = new HttpClient { BaseAddress = new Uri("https://{host}") };
client.DefaultRequestHeaders.Authorization = new AuthenticationHeaderValue("Bearer", token);

var response = await client.GetAsync("/api/flows/trigger-options");
response.EnsureSuccessStatusCode();
var options = await response.Content.ReadAsStringAsync();
```

### Java

```java
import java.net.URI;
import java.net.http.HttpClient;
import java.net.http.HttpRequest;
import java.net.http.HttpResponse;

HttpClient client = HttpClient.newHttpClient();
HttpRequest request = HttpRequest.newBuilder(URI.create("https://{host}/api/flows/trigger-options"))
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
const response = await fetch("https://{host}/api/flows/trigger-options", {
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
    "https://{host}/api/flows/trigger-options",
    headers={"Authorization": "Bearer {token}"},
)
response.raise_for_status()
print(response.text)
```

## See Also

- [Get Flows with Filtering and Pagination](get-flow-data-grid.md)
- [List FTP and SFTP Triggers](get-transfer-trigger-list.md)
- [API Overview](../overview.md)
