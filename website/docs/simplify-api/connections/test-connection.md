---
title: "Test a Connection"
---
{/* AI Attribution — Loren Data AI Use Policy §8.2 | Tool: Claude Code (Anthropic) | 2026-11-20: Add Simplify API reference page - NguyenLeVy13 */}

# Test a Connection

Checks that a connection visible to the authenticated caller can still reach its external service. A failed test is returned as a normal response with the reason rather than as an error. Returns 400 for custom connector connections, which cannot be tested.

## Endpoint

`GET /api/connections/{id}/test`

## Access

| | |
|---|---|
| Account token | `read`: needs the `simplify:read` scope |
| Permission | `ConnectionRead` |

## Path Parameters

| Parameter | Type | Required | Description |
|---|---|---|---|
| `id` | guid | Yes | The id of the connection to test. |

## Response

`200 OK` with the test result.

```json
{
  "success": false,
  "errorMessage": "HTTP 401 Unauthorized - invalid credentials"
}
```

| Field | Type | Description |
|---|---|---|
| `success` | boolean | Whether the test passed. |
| `errorMessage` | string | What the service reported, with secrets hidden and cut to 500 characters. Omitted when the test passed. |

## Errors

| Status | When |
|---|---|
| `400` | The connection is a custom connector connection. |
| `404` | The connection does not exist. |

Authentication and permission errors are listed in the [overview](../overview.md#errors).

## Code Examples

### cURL

```bash
curl "https://{host}/api/connections/{id}/test" \
  -H "Authorization: Bearer {token}"
```

### C#

```csharp
using var client = new HttpClient { BaseAddress = new Uri("https://{host}") };
client.DefaultRequestHeaders.Authorization = new AuthenticationHeaderValue("Bearer", token);

var response = await client.GetAsync($"/api/connections/{connectionId}/test");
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
HttpRequest request = HttpRequest.newBuilder(URI.create("https://{host}/api/connections/{id}/test"))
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
const response = await fetch("https://{host}/api/connections/{id}/test", {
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
    "https://{host}/api/connections/{id}/test",
    headers={"Authorization": "Bearer {token}"},
)
response.raise_for_status()
print(response.text)
```

## See Also

- [Update a Connection](update-connection.md)
- [List Connections](get-connection-list.md)
- [API Overview](../overview.md)
