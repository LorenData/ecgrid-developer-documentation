---
title: "List Map Functions"
---
{/* AI Attribution — Loren Data AI Use Policy §8.2 | Tool: Claude Code (Anthropic) | 2026-11-20: Add Simplify API reference page - NguyenLeVy13 */}

# List Map Functions

Returns all functions that can be used in map code in a single response, with their return type, description and parameters.

## Endpoint

`GET /api/maps/methods`

## Access

| | |
|---|---|
| Account token | `read`: needs the `simplify:read` scope |
| Permission | `MapRead` |

## Response

`200 OK` with an array of functions.

```json
[
  {
    "name": "concat",
    "returnType": "string",
    "description": "Joins two values.",
    "parameters": [
      { "name": "first", "type": "string", "description": "The first value." },
      { "name": "second", "type": "string", "description": "The second value." }
    ]
  }
]
```

| Field | Type | Description |
|---|---|---|
| `[].name` | string | The function name. |
| `[].returnType` | string | The return type, such as `string`, or `List<string>` for lists. |
| `[].description` | string | What the function does. |
| `[].parameters` | array | The function parameters. |
| `[].parameters[].name` | string | The parameter name. |
| `[].parameters[].type` | string | The parameter type. |
| `[].parameters[].description` | string | What the parameter is for. |

Authentication and permission errors are listed in the [overview](../overview.md#errors).

## Errors

Authentication and permission errors are listed in the [overview](../overview.md#errors).

## Code Examples

### cURL

```bash
curl "https://{host}/api/maps/methods" \
  -H "Authorization: Bearer {token}"
```

### C#

```csharp
using var client = new HttpClient { BaseAddress = new Uri("https://{host}") };
client.DefaultRequestHeaders.Authorization = new AuthenticationHeaderValue("Bearer", token);

var response = await client.GetAsync("/api/maps/methods");
response.EnsureSuccessStatusCode();
var methods = await response.Content.ReadAsStringAsync();
```

### Java

```java
import java.net.URI;
import java.net.http.HttpClient;
import java.net.http.HttpRequest;
import java.net.http.HttpResponse;

HttpClient client = HttpClient.newHttpClient();
HttpRequest request = HttpRequest.newBuilder(URI.create("https://{host}/api/maps/methods"))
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
const response = await fetch("https://{host}/api/maps/methods", {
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
    "https://{host}/api/maps/methods",
    headers={"Authorization": "Bearer {token}"},
)
response.raise_for_status()
print(response.text)
```

## See Also

- [Create a Map Link](create-map-link.md)
- [Update a Map Link](update-map-link.md)
- [API Overview](../overview.md)
