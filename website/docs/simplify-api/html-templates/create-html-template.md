---
title: "Create an HTML Template"
---
{/* AI Attribution — Loren Data AI Use Policy §8.2 | Tool: Claude Code (Anthropic) | 2026-11-20: Add Simplify API reference page - NguyenLeVy13 */}

# Create an HTML Template

Uploads an HTML template for a document type, owned by the authenticated caller. The name must be unique for that document type among the caller's templates, and the content must pass the template checks.

## Endpoint

`POST /api/html-templates`

## Access

| | |
|---|---|
| Account token | `write`: needs the `simplify:read` and `simplify:write` scopes |
| Permission | `HtmlTemplateEdit` |

## Request Body

| Field | Type | Required | Description |
|---|---|---|---|
| `docTypeId` | guid | Yes | The id of the document type the template is for. |
| `templateName` | string | Yes | The template name. |
| `description` | string | No | A description. |
| `templateContent` | string | Yes | The HTML file, base64 encoded. It must pass the upload checks (size limit and file type) and the template checks. |

```json
{
  "docTypeId": "d4e5f6a7-b8c9-4d0e-a1b2-c3d4e5f6a7b8",
  "templateName": "Invoice layout",
  "description": "Printable invoice.",
  "templateContent": "PGh0bWw+PGJvZHk+SGVsbG88L2JvZHk+PC9odG1sPg=="
}
```

## Response

`200 OK` with the new template.

```json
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
```

| Field | Type | Description |
|---|---|---|
| `id` | guid | The id of the template. |
| `templateName` | string | The template name. |
| `description` | string | The template description. |
| `docTypeName` | string | The name of the document type. |
| `docTypeId` | guid | The id of the document type. |
| `createdBy` | guid | The id of the user who owns the template. Not present for global templates. |
| `isOwner` | boolean | Whether the template belongs to the caller's account. |
| `level` | string | Who owns the template: `Global`, `Reseller` or `Customer`. |

## Errors

| Status | When |
|---|---|
| `400` | The document type, name or file is missing, the file is not accepted, the template checks report errors (the message lists them), or the caller already has a template with this name for the document type. |

Authentication and permission errors are listed in the [overview](../overview.md#errors).

## Code Examples

### cURL

```bash
curl -X POST "https://{host}/api/html-templates" \
  -H "Authorization: Bearer {token}" \
  -H "Content-Type: application/json" \
  -d '{"docTypeId": "d4e5f6a7-b8c9-4d0e-a1b2-c3d4e5f6a7b8", "templateName": "Invoice layout", "description": "Printable invoice.", "templateContent": "PGh0bWw+PGJvZHk+SGVsbG88L2JvZHk+PC9odG1sPg=="}'
```

### C#

```csharp
using var client = new HttpClient { BaseAddress = new Uri("https://{host}") };
client.DefaultRequestHeaders.Authorization = new AuthenticationHeaderValue("Bearer", token);

var response = await client.PostAsJsonAsync("/api/html-templates", new { docTypeId = "d4e5f6a7-b8c9-4d0e-a1b2-c3d4e5f6a7b8", templateName = "Invoice layout", description = "Printable invoice.", templateContent = "PGh0bWw+PGJvZHk+SGVsbG88L2JvZHk+PC9odG1sPg==" });
response.EnsureSuccessStatusCode();
var template = await response.Content.ReadAsStringAsync();
```

### Java

```java
import java.net.URI;
import java.net.http.HttpClient;
import java.net.http.HttpRequest;
import java.net.http.HttpResponse;

String body = """
    {
      "docTypeId": "d4e5f6a7-b8c9-4d0e-a1b2-c3d4e5f6a7b8",
      "templateName": "Invoice layout",
      "description": "Printable invoice.",
      "templateContent": "PGh0bWw+PGJvZHk+SGVsbG88L2JvZHk+PC9odG1sPg=="
    }
    """;

HttpClient client = HttpClient.newHttpClient();
HttpRequest request = HttpRequest.newBuilder(URI.create("https://{host}/api/html-templates"))
    .header("Authorization", "Bearer {token}")
    .header("Content-Type", "application/json")
    .POST(HttpRequest.BodyPublishers.ofString(body))
    .build();

HttpResponse<String> response = client.send(request, HttpResponse.BodyHandlers.ofString());
if (response.statusCode() >= 400) {
    throw new IllegalStateException(response.statusCode() + " " + response.body());
}
System.out.println(response.body());
```

### Node.js

```javascript
const response = await fetch("https://{host}/api/html-templates", {
  method: "POST",
  headers: {
    Authorization: "Bearer {token}",
    "Content-Type": "application/json",
  },
  body: JSON.stringify({
    docTypeId: "d4e5f6a7-b8c9-4d0e-a1b2-c3d4e5f6a7b8",
    templateName: "Invoice layout",
    description: "Printable invoice.",
    templateContent: "PGh0bWw+PGJvZHk+SGVsbG88L2JvZHk+PC9odG1sPg==",
  }),
});
if (!response.ok) {
  throw new Error(`${response.status} ${await response.text()}`);
}
console.log(await response.text());
```

### Python

```python
import requests

response = requests.post(
    "https://{host}/api/html-templates",
    headers={"Authorization": "Bearer {token}"},
    json={
        "docTypeId": "d4e5f6a7-b8c9-4d0e-a1b2-c3d4e5f6a7b8",
        "templateName": "Invoice layout",
        "description": "Printable invoice.",
        "templateContent": "PGh0bWw+PGJvZHk+SGVsbG88L2JvZHk+PC9odG1sPg==",
    },
)
response.raise_for_status()
print(response.text)
```

## See Also

- [Update an HTML Template](update-html-template.md)
- [List HTML Template Methods](get-generate-template-methods.md)
- [Get HTML Templates with Filtering and Pagination](get-html-template-grid.md)
- [API Overview](../overview.md)
