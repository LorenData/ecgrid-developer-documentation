---
title: "List HTML Template Methods"
---
{/* AI Attribution — Loren Data AI Use Policy §8.2 | Tool: Claude Code (Anthropic) | 2026-11-20: Add Simplify API reference page - NguyenLeVy13 */}

# List HTML Template Methods

Returns all helper methods that can be used inside an HTML template in a single response, with their parameters and return types.

## Endpoint

`GET /api/html-templates/methods`

## Access

| | |
|---|---|
| Account token | `read`: needs the `simplify:read` scope |
| Permission | `HtmlTemplateRead` |

## Response

`200 OK` with an array of methods.

```json
[
  {
    "name": "format_date",
    "returnType": "string",
    "description": "Formats a date.",
    "parameters": [
      {
        "name": "value",
        "type": "string",
        "description": "The date to format."
      }
    ]
  }
]
```

| Field | Type | Description |
|---|---|---|
| `[].name` | string | The method name, in lower case with underscores. |
| `[].returnType` | string | The type the method returns. |
| `[].description` | string | What the method does. |
| `[].parameters` | array | The method parameters. |
| `[].parameters[].name` | string | Parameter name. |
| `[].parameters[].type` | string | Parameter type. |
| `[].parameters[].description` | string | What the parameter is. |

## Errors

Authentication and permission errors are listed in the [overview](../overview.md#errors).

## Code Examples

### cURL

```bash
curl "https://{host}/api/html-templates/methods" \
  -H "Authorization: Bearer {token}"
```

### C#

```csharp
using var client = new HttpClient { BaseAddress = new Uri("https://{host}") };
client.DefaultRequestHeaders.Authorization = new AuthenticationHeaderValue("Bearer", token);

var response = await client.GetAsync("/api/html-templates/methods");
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
HttpRequest request = HttpRequest.newBuilder(URI.create("https://{host}/api/html-templates/methods"))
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
const response = await fetch("https://{host}/api/html-templates/methods", {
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
    "https://{host}/api/html-templates/methods",
    headers={"Authorization": "Bearer {token}"},
)
response.raise_for_status()
print(response.text)
```

## See Also

- [Create an HTML Template](create-html-template.md)
- [Update an HTML Template](update-html-template.md)
- [API Overview](../overview.md)
