---
title: "Get the Change Log"
---
{/* AI Attribution — Loren Data AI Use Policy §8.2 | Tool: Claude Code (Anthropic) | 2026-11-20: Add Simplify API reference page - NguyenLeVy13 */}

# Get the Change Log

Returns the product change log as an HTML string, or an empty string when it is not available.

## Endpoint

`GET /api/about/change-log`

## Access

| | |
|---|---|
| Account token | Not needed. This endpoint does not require authentication. |

## Response

`200 OK` with the change log as a string of HTML. The body is empty when the change log cannot be loaded.

## Errors

Authentication and permission errors are listed in the [overview](../overview.md#errors).

## Code Examples

### cURL

```bash
curl "https://{host}/api/about/change-log"
```

### C#

```csharp
using var client = new HttpClient { BaseAddress = new Uri("https://{host}") };

var response = await client.GetAsync("/api/about/change-log");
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
HttpRequest request = HttpRequest.newBuilder(URI.create("https://{host}/api/about/change-log"))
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
const response = await fetch("https://{host}/api/about/change-log");
if (!response.ok) {
  throw new Error(`${response.status} ${await response.text()}`);
}
console.log(await response.text());
```

### Python

```python
import requests

response = requests.get("https://{host}/api/about/change-log")
response.raise_for_status()
print(response.text)
```

## See Also

- [Get Server Information](get-server-info.md)
- [API Overview](../overview.md)
