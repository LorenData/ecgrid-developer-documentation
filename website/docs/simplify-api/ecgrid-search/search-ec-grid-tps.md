---
title: "Search ECGrid Trading Partners"
---
{/* AI Attribution — Loren Data AI Use Policy §8.2 | Tool: Claude Code (Anthropic) | 2026-11-20: Add Simplify API reference page - NguyenLeVy13 */}

# Search ECGrid Trading Partners

Returns up to 10 ECGrid trading partners matching the `text` parameter against ISA id or description. Exact ISA id matches come first, then ids that start with the text, then the rest by name. Available to host and reseller accounts only.

## Endpoint

`GET /api/ecgrid-search/tp-search`

## Access

| | |
|---|---|
| Account token | Not accepted. Use a browser session or a personal access token. |
| Role | Host or reseller |

## Query Parameters

| Parameter | Type | Required | Description |
|---|---|---|---|
| `text` | string | Yes | Search text, 2 to 64 characters. `%` characters are ignored. |

## Response

`200 OK` with an array of up to 10 trading partners.

```json
[
  {
    "name": "Acme Buyer Inc.",
    "isaQualifier": "ZZ",
    "isaId": "ACMEBUYER"
  }
]
```

| Field | Type | Description |
|---|---|---|
| `[].name` | string | Trading partner description, or its ISA id when it has none. |
| `[].isaQualifier` | string | ISA qualifier. |
| `[].isaId` | string | ISA id. |

## Errors

| Status | When |
|---|---|
| `400` | `text` is shorter than 2 characters (after removing `%`) or longer than 64. |

Authentication and permission errors are listed in the [overview](../overview.md#errors).

## Code Examples

### cURL

```bash
curl "https://{host}/api/ecgrid-search/tp-search?text=acme" \
  -H "Authorization: Bearer {token}"
```

### C#

```csharp
using var client = new HttpClient { BaseAddress = new Uri("https://{host}") };
client.DefaultRequestHeaders.Authorization = new AuthenticationHeaderValue("Bearer", token);

var response = await client.GetAsync("/api/ecgrid-search/tp-search?text=acme");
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
HttpRequest request = HttpRequest.newBuilder(URI.create("https://{host}/api/ecgrid-search/tp-search?text=acme"))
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
const response = await fetch("https://{host}/api/ecgrid-search/tp-search?text=acme", {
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
    "https://{host}/api/ecgrid-search/tp-search?text=acme",
    headers={"Authorization": "Bearer {token}"},
)
response.raise_for_status()
print(response.text)
```

## See Also

- [Submit ECGrid Support Request](submit-ec-grid-support-request.md)
- [API Overview](../overview.md)
