---
title: "Get Server Information"
---
{/* AI Attribution — Loren Data AI Use Policy §8.2 | Tool: Claude Code (Anthropic) | 2026-11-20: Add Simplify API reference page - NguyenLeVy13 */}

# Get Server Information

Returns the name of the server instance that handled the request, its build number and the environment name.

## Endpoint

`GET /api/about`

## Access

| | |
|---|---|
| Account token | Not needed. This endpoint does not require authentication. |

## Response

`200 OK` with the server information.

```json
{
  "name": "web-7c9d5b6f4-x2k8p",
  "buildNumber": "20261028.3",
  "environmentName": "Production"
}
```

| Field | Type | Description |
|---|---|---|
| `name` | string | Name of the server instance that handled the call (`Local` when it is not running in a hosted deployment). |
| `buildNumber` | string | Build number of the running version (`***` when unknown). |
| `environmentName` | string | Name of the environment, for example `Production`. |

## Errors

Authentication and permission errors are listed in the [overview](../overview.md#errors).

## Code Examples

### cURL

```bash
curl "https://{host}/api/about"
```

### C#

```csharp
using var client = new HttpClient { BaseAddress = new Uri("https://{host}") };

var response = await client.GetAsync("/api/about");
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
HttpRequest request = HttpRequest.newBuilder(URI.create("https://{host}/api/about"))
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
const response = await fetch("https://{host}/api/about");
if (!response.ok) {
  throw new Error(`${response.status} ${await response.text()}`);
}
console.log(await response.text());
```

### Python

```python
import requests

response = requests.get("https://{host}/api/about")
response.raise_for_status()
print(response.text)
```

## See Also

- [Get the Change Log](get-change-log.md)
- [API Overview](../overview.md)
