---
title: "List FTP and SFTP Triggers"
---
{/* AI Attribution — Loren Data AI Use Policy §8.2 | Tool: Claude Code (Anthropic) | 2026-11-20: Add Simplify API reference page - NguyenLeVy13 */}

# List FTP and SFTP Triggers

Returns all FTP and SFTP trigger steps of the enabled flows of the authenticated caller's account in a single response, with their connection and folder. Use it to find flows that read from the same folder.

## Endpoint

`GET /api/flows/transfer-triggers`

## Access

| | |
|---|---|
| Account token | `read`: needs the `simplify:read` scope |
| Permission | `FlowRead` |

## Response

`200 OK` with an array of triggers.

```json
[
  {
    "flowId": "0b6f4a52-3c1e-4d0a-9a51-6a3f2c9d7e10",
    "integrationConnectionId": "6c1d2e8f-5a4b-4c3d-8e9f-0a1b2c3d4e5f",
    "folder": "/inbox"
  }
]
```

| Field | Type | Description |
|---|---|---|
| `[].flowId` | guid | The flow the trigger belongs to. |
| `[].integrationConnectionId` | guid | The FTP or SFTP connection the trigger uses. |
| `[].folder` | string | The folder the trigger reads from. |

## Errors

Authentication and permission errors are listed in the [overview](../overview.md#errors).

## Code Examples

### cURL

```bash
curl "https://{host}/api/flows/transfer-triggers" \
  -H "Authorization: Bearer {token}"
```

### C#

```csharp
using var client = new HttpClient { BaseAddress = new Uri("https://{host}") };
client.DefaultRequestHeaders.Authorization = new AuthenticationHeaderValue("Bearer", token);

var response = await client.GetAsync("/api/flows/transfer-triggers");
response.EnsureSuccessStatusCode();
var triggers = await response.Content.ReadAsStringAsync();
```

### Java

```java
import java.net.URI;
import java.net.http.HttpClient;
import java.net.http.HttpRequest;
import java.net.http.HttpResponse;

HttpClient client = HttpClient.newHttpClient();
HttpRequest request = HttpRequest.newBuilder(URI.create("https://{host}/api/flows/transfer-triggers"))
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
const response = await fetch("https://{host}/api/flows/transfer-triggers", {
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
    "https://{host}/api/flows/transfer-triggers",
    headers={"Authorization": "Bearer {token}"},
)
response.raise_for_status()
print(response.text)
```

## See Also

- [Get Flows with Filtering and Pagination](get-flow-data-grid.md)
- [List Flow Trigger Options](get-flow-trigger-options.md)
- [API Overview](../overview.md)
