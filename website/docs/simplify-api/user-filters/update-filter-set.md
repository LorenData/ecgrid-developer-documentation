---
title: "Save Filter Set"
---
{/* AI Attribution — Loren Data AI Use Policy §8.2 | Tool: Claude Code (Anthropic) | 2026-11-20: Add Simplify API reference page - NguyenLeVy13 */}

# Save Filter Set

Stores the flow instance grid filter set of the authenticated caller, replacing the previously saved one. The value is stored as given.

## Endpoint

`POST /api/user-filters`

## Access

| | |
|---|---|
| Account token | `write`: needs the `simplify:read` and `simplify:write` scopes |
| Permission | `FlowInstanceEdit` |

## Request Body

| Field | Type | Required | Description |
|---|---|---|---|
| `filterSet` | string | Yes | The filter set to store, for example a JSON string. Must not be empty. |

```json
{
  "filterSet": "{\"status\":[\"Rejected\"]}"
}
```

## Response

`204 No Content` when the filter set is saved.

## Errors

| Status | When |
|---|---|
| `400` | `filterSet` is empty. |

Authentication and permission errors are listed in the [overview](../overview.md#errors).

## Code Examples

### cURL

```bash
curl -X POST "https://{host}/api/user-filters" \
  -H "Authorization: Bearer {token}" \
  -H "Content-Type: application/json" \
  -d '{"filterSet": "{\"status\":[\"Rejected\"]}"}'
```

### C#

```csharp
using var client = new HttpClient { BaseAddress = new Uri("https://{host}") };
client.DefaultRequestHeaders.Authorization = new AuthenticationHeaderValue("Bearer", token);

var response = await client.PostAsJsonAsync("/api/user-filters", new { filterSet = "{\"status\":[\"Rejected\"]}" });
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
      "filterSet": "{\\"status\\":[\\"Rejected\\"]}"
    }
    """;

HttpClient client = HttpClient.newHttpClient();
HttpRequest request = HttpRequest.newBuilder(URI.create("https://{host}/api/user-filters"))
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
const response = await fetch("https://{host}/api/user-filters", {
  method: "POST",
  headers: {
    Authorization: "Bearer {token}",
    "Content-Type": "application/json",
  },
  body: JSON.stringify({ filterSet: "{\"status\":[\"Rejected\"]}" }),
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
    "https://{host}/api/user-filters",
    headers={"Authorization": "Bearer {token}"},
    json={"filterSet": "{\"status\":[\"Rejected\"]}"},
)
response.raise_for_status()
print(response.status_code)
```

## See Also

- [Get Saved Filter Set](get-filter-set.md)
- [API Overview](../overview.md)
