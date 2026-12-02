---
title: "List HTML Templates"
---
{/* AI Attribution — Loren Data AI Use Policy §8.2 | Tool: Claude Code (Anthropic) | 2026-11-20: Add Simplify API reference page - NguyenLeVy13 */}

# List HTML Templates

Returns all HTML templates visible to the authenticated caller in a single response. Pass `docTypeId` to limit the list to one document type.

## Endpoint

`GET /api/html-templates/list`

## Access

| | |
|---|---|
| Account token | `read`: needs the `simplify:read` scope |
| Permission | `HtmlTemplateRead` |

## Query Parameters

| Parameter | Type | Required | Description |
|---|---|---|---|
| `docTypeId` | guid | No | Return only the templates of this document type. |

## Response

`200 OK` with an array of templates.

```json
[
  {
    "id": "5c6d7e8f-9a0b-4c1d-8e2f-3a4b5c6d7e8f",
    "templateName": "Invoice layout",
    "description": "Printable invoice.",
    "docTypeName": "Invoice",
    "docTypeId": "d4e5f6a7-b8c9-4d0e-a1b2-c3d4e5f6a7b8",
    "createdBy": "7a1d2c3e-4b5f-4a69-8c7d-1e2f3a4b5c6d",
    "isOwner": true,
    "level": "Customer"
  }
]
```

| Field | Type | Description |
|---|---|---|
| `[].id` | guid | The id of the template. |
| `[].templateName` | string | The template name. |
| `[].description` | string | The template description. |
| `[].docTypeName` | string | The name of the document type. |
| `[].docTypeId` | guid | The id of the document type. |
| `[].createdBy` | guid | The id of the user who owns the template. Not present for global templates. |
| `[].isOwner` | boolean | Whether the template belongs to the caller's account. |
| `[].level` | string | Who owns the template: `Global`, `Reseller` or `Customer`. |

## Errors

Authentication and permission errors are listed in the [overview](../overview.md#errors).

## Code Examples

### cURL

```bash
curl "https://{host}/api/html-templates/list?docTypeId={docTypeId}" \
  -H "Authorization: Bearer {token}"
```

### C#

```csharp
using var client = new HttpClient { BaseAddress = new Uri("https://{host}") };
client.DefaultRequestHeaders.Authorization = new AuthenticationHeaderValue("Bearer", token);

var response = await client.GetAsync($"/api/html-templates/list?docTypeId={docTypeId}");
response.EnsureSuccessStatusCode();
var templates = await response.Content.ReadAsStringAsync();
```

### Java

```java
import java.net.URI;
import java.net.http.HttpClient;
import java.net.http.HttpRequest;
import java.net.http.HttpResponse;

HttpClient client = HttpClient.newHttpClient();
HttpRequest request = HttpRequest.newBuilder(URI.create("https://{host}/api/html-templates/list?docTypeId={docTypeId}"))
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
const response = await fetch("https://{host}/api/html-templates/list?docTypeId={docTypeId}", {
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
    "https://{host}/api/html-templates/list?docTypeId={docTypeId}",
    headers={"Authorization": "Bearer {token}"},
)
response.raise_for_status()
print(response.text)
```

## See Also

- [Get HTML Templates with Filtering and Pagination](get-html-template-grid.md)
- [Get an HTML Template](get-html-template.md)
- [API Overview](../overview.md)
