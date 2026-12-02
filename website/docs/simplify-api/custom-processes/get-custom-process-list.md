---
title: "List Enabled Custom Processes"
---
{/* AI Attribution — Loren Data AI Use Policy §8.2 | Tool: Claude Code (Anthropic) | 2026-11-20: Add Simplify API reference page - NguyenLeVy13 */}

# List Enabled Custom Processes

Returns the id and class name of all enabled custom processes available to the authenticated caller in a single response. Pass `docTypeId` to limit to one document type.

## Endpoint

`GET /api/custom-processes/list`

## Access

| | |
|---|---|
| Account token | `read`: needs the `simplify:read` scope |
| Permission | `CustomProcessRead` |

## Query Parameters

| Parameter | Type | Required | Description |
|---|---|---|---|
| `docTypeId` | guid | No | Return only the processes of this document type. |

## Response

`200 OK` with an array of processes.

```json
[
  {
    "id": "b7e1a9c4-3d52-4f68-8a0b-9c1d2e3f4a5b",
    "className": "AddShipToAddress"
  }
]
```

| Field | Type | Description |
|---|---|---|
| `[].id` | guid | The id of the custom process. |
| `[].className` | string | The class name of the process. |

## Errors

Authentication and permission errors are listed in the [overview](../overview.md#errors).

## Code Examples

### cURL

```bash
curl "https://{host}/api/custom-processes/list?docTypeId={docTypeId}" \
  -H "Authorization: Bearer {token}"
```

### C#

```csharp
using var client = new HttpClient { BaseAddress = new Uri("https://{host}") };
client.DefaultRequestHeaders.Authorization = new AuthenticationHeaderValue("Bearer", token);

var response = await client.GetAsync($"/api/custom-processes/list?docTypeId={docTypeId}");
response.EnsureSuccessStatusCode();
var processes = await response.Content.ReadAsStringAsync();
```

### Java

```java
import java.net.URI;
import java.net.http.HttpClient;
import java.net.http.HttpRequest;
import java.net.http.HttpResponse;

HttpClient client = HttpClient.newHttpClient();
HttpRequest request = HttpRequest.newBuilder(URI.create("https://{host}/api/custom-processes/list?docTypeId={docTypeId}"))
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
const response = await fetch("https://{host}/api/custom-processes/list?docTypeId={docTypeId}", {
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
    "https://{host}/api/custom-processes/list?docTypeId={docTypeId}",
    headers={"Authorization": "Bearer {token}"},
)
response.raise_for_status()
print(response.text)
```

## See Also

- [Get Custom Processes with Filtering and Pagination](get-custom-process-grid.md)
- [Create a Custom Process](create-custom-process.md)
- [API Overview](../overview.md)
