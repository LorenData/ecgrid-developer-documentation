---
title: "Update an HTML Template"
---
{/* AI Attribution — Loren Data AI Use Policy §8.2 | Tool: Claude Code (Anthropic) | 2026-11-20: Add Simplify API reference page - NguyenLeVy13 */}

# Update an HTML Template

Changes the name and description of an HTML template owned by the authenticated caller. Include template content to also replace the file, which must pass the template checks.

## Endpoint

`PUT /api/html-templates/{id}`

## Access

| | |
|---|---|
| Account token | `write`: needs the `simplify:read` and `simplify:write` scopes |
| Permission | `HtmlTemplateEdit` |

## Path Parameters

| Parameter | Type | Required | Description |
|---|---|---|---|
| `id` | guid | Yes | The id of the template. |

## Request Body

| Field | Type | Required | Description |
|---|---|---|---|
| `id` | guid | Yes | Must equal the id in the path. |
| `docTypeId` | guid | Yes | The id of the document type the template belongs to. |
| `templateName` | string | Yes | The template name. |
| `description` | string | No | A description. |
| `templateContent` | string | No | A new HTML file, base64 encoded. It must pass the upload checks (size limit and file type) and the template checks. Leave out to keep the current file. |

```json
{
  "id": "5c6d7e8f-9a0b-4c1d-8e2f-3a4b5c6d7e8f",
  "docTypeId": "d4e5f6a7-b8c9-4d0e-a1b2-c3d4e5f6a7b8",
  "templateName": "Invoice layout",
  "description": "Printable invoice.",
  "templateContent": "PGh0bWw+PGJvZHk+SGVsbG88L2JvZHk+PC9odG1sPg=="
}
```

## Response

`204 No Content` when the template is updated.

## Errors

| Status | When |
|---|---|
| `400` | The `id` in the body differs from the path, the name is empty, the file is not accepted, or the template checks report errors. |
| `404` | The template does not exist for this document type or does not belong to the caller's account. |

Authentication and permission errors are listed in the [overview](../overview.md#errors).

## Code Examples

### cURL

```bash
curl -X PUT "https://{host}/api/html-templates/{id}" \
  -H "Authorization: Bearer {token}" \
  -H "Content-Type: application/json" \
  -d '{"id": "5c6d7e8f-9a0b-4c1d-8e2f-3a4b5c6d7e8f", "docTypeId": "d4e5f6a7-b8c9-4d0e-a1b2-c3d4e5f6a7b8", "templateName": "Invoice layout", "description": "Printable invoice.", "templateContent": "PGh0bWw+PGJvZHk+SGVsbG88L2JvZHk+PC9odG1sPg=="}'
```

### C#

```csharp
using var client = new HttpClient { BaseAddress = new Uri("https://{host}") };
client.DefaultRequestHeaders.Authorization = new AuthenticationHeaderValue("Bearer", token);

var response = await client.PutAsJsonAsync($"/api/html-templates/{id}", new { id = "5c6d7e8f-9a0b-4c1d-8e2f-3a4b5c6d7e8f", docTypeId = "d4e5f6a7-b8c9-4d0e-a1b2-c3d4e5f6a7b8", templateName = "Invoice layout", description = "Printable invoice.", templateContent = "PGh0bWw+PGJvZHk+SGVsbG88L2JvZHk+PC9odG1sPg==" });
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
      "id": "5c6d7e8f-9a0b-4c1d-8e2f-3a4b5c6d7e8f",
      "docTypeId": "d4e5f6a7-b8c9-4d0e-a1b2-c3d4e5f6a7b8",
      "templateName": "Invoice layout",
      "description": "Printable invoice.",
      "templateContent": "PGh0bWw+PGJvZHk+SGVsbG88L2JvZHk+PC9odG1sPg=="
    }
    """;

HttpClient client = HttpClient.newHttpClient();
HttpRequest request = HttpRequest.newBuilder(URI.create("https://{host}/api/html-templates/{id}"))
    .header("Authorization", "Bearer {token}")
    .header("Content-Type", "application/json")
    .PUT(HttpRequest.BodyPublishers.ofString(body))
    .build();

HttpResponse<String> response = client.send(request, HttpResponse.BodyHandlers.ofString());
if (response.statusCode() >= 400) {
    throw new IllegalStateException(response.statusCode() + " " + response.body());
}
System.out.println(response.statusCode());
```

### Node.js

```javascript
const response = await fetch("https://{host}/api/html-templates/{id}", {
  method: "PUT",
  headers: {
    Authorization: "Bearer {token}",
    "Content-Type": "application/json",
  },
  body: JSON.stringify({
    id: "5c6d7e8f-9a0b-4c1d-8e2f-3a4b5c6d7e8f",
    docTypeId: "d4e5f6a7-b8c9-4d0e-a1b2-c3d4e5f6a7b8",
    templateName: "Invoice layout",
    description: "Printable invoice.",
    templateContent: "PGh0bWw+PGJvZHk+SGVsbG88L2JvZHk+PC9odG1sPg==",
  }),
});
if (!response.ok) {
  throw new Error(`${response.status} ${await response.text()}`);
}
console.log(response.status);
```

### Python

```python
import requests

response = requests.put(
    "https://{host}/api/html-templates/{id}",
    headers={"Authorization": "Bearer {token}"},
    json={
        "id": "5c6d7e8f-9a0b-4c1d-8e2f-3a4b5c6d7e8f",
        "docTypeId": "d4e5f6a7-b8c9-4d0e-a1b2-c3d4e5f6a7b8",
        "templateName": "Invoice layout",
        "description": "Printable invoice.",
        "templateContent": "PGh0bWw+PGJvZHk+SGVsbG88L2JvZHk+PC9odG1sPg==",
    },
)
response.raise_for_status()
print(response.status_code)
```

## See Also

- [Get an HTML Template](get-html-template.md)
- [Download an HTML Template](download-html-template.md)
- [API Overview](../overview.md)
