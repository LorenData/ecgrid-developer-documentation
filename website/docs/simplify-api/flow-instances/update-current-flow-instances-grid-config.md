---
title: "Save Flow Run Grid Settings"
---
{/* AI Attribution — Loren Data AI Use Policy §8.2 | Tool: Claude Code (Anthropic) | 2026-11-20: Add Simplify API reference page - NguyenLeVy13 */}

# Save Flow Run Grid Settings

Saves the column and layout settings of the flow runs grid for the authenticated caller, replacing any earlier settings. The settings are stored as the JSON string provided.

## Endpoint

`POST /api/flow-instances/grid-config/current`

## Access

| | |
|---|---|
| Account token | `write`: needs the `simplify:read` and `simplify:write` scopes |
| Permission | `FlowRead` |

## Request Body

| Field | Type | Required | Description |
|---|---|---|---|
| `configJson` | string | Yes | The settings to save, as JSON text. Stored as given. |

```json
{
  "configJson": "{\"columns\":[\"flowName\",\"status\"]}"
}
```

## Response

`204 No Content` when the settings are saved.

## Errors

| Status | When |
|---|---|
| `400` | `configJson` is empty. |

Authentication and permission errors are listed in the [overview](../overview.md#errors).

## Code Examples

### cURL

```bash
curl -X POST "https://{host}/api/flow-instances/grid-config/current" \
  -H "Authorization: Bearer {token}" \
  -H "Content-Type: application/json" \
  -d '{"configJson":"{\"columns\":[\"flowName\",\"status\"]}"}'
```

### C#

```csharp
using var client = new HttpClient { BaseAddress = new Uri("https://{host}") };
client.DefaultRequestHeaders.Authorization = new AuthenticationHeaderValue("Bearer", token);

var response = await client.PostAsJsonAsync("/api/flow-instances/grid-config/current", new
{
    configJson = "{\"columns\":[\"flowName\",\"status\"]}"
});
response.EnsureSuccessStatusCode();
```

### Java

```java
import java.net.URI;
import java.net.http.HttpClient;
import java.net.http.HttpRequest;
import java.net.http.HttpResponse;

String body = """
    {
      "configJson": "{\\"columns\\":[\\"flowName\\",\\"status\\"]}"
    }
    """;

HttpClient client = HttpClient.newHttpClient();
HttpRequest request = HttpRequest.newBuilder(URI.create("https://{host}/api/flow-instances/grid-config/current"))
    .header("Authorization", "Bearer {token}")
    .header("Content-Type", "application/json")
    .POST(HttpRequest.BodyPublishers.ofString(body))
    .build();

HttpResponse<String> response = client.send(request, HttpResponse.BodyHandlers.ofString());
if (response.statusCode() >= 400) {
    throw new IllegalStateException(response.statusCode() + " " + response.body());
}
System.out.println(response.statusCode());
```

### Node.js

```javascript
const response = await fetch("https://{host}/api/flow-instances/grid-config/current", {
  method: "POST",
  headers: {
    Authorization: "Bearer {token}",
    "Content-Type": "application/json",
  },
  body: JSON.stringify({ configJson: "{\"columns\":[\"flowName\",\"status\"]}" }),
});
if (!response.ok) {
  throw new Error(`${response.status} ${await response.text()}`);
}
console.log(response.status);
```

### Python

```python
import requests

response = requests.post(
    "https://{host}/api/flow-instances/grid-config/current",
    headers={"Authorization": "Bearer {token}"},
    json={"configJson": "{\"columns\":[\"flowName\",\"status\"]}"},
)
response.raise_for_status()
print(response.status_code)
```

## See Also

- [Get Flow Run Grid Settings](get-current-flow-instances-grid-config.md)
- [API Overview](../overview.md)
