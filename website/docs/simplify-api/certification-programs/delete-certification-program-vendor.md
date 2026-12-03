---
title: "Delete a Certification Program Vendor"
---
{/* AI Attribution — Loren Data AI Use Policy §8.2 | Tool: Claude Code (Anthropic) | 2026-11-20: Add Simplify API reference page - NguyenLeVy13 */}

# Delete a Certification Program Vendor

Deletes a vendor of the certification program's owner, together with the vendor's documents. Returns 404 if the program or vendor is not found.

## Endpoint

`DELETE /api/certification-programs/{certificationProgramId}/vendors/{id}`

## Access

| | |
|---|---|
| Account token | `write`: needs the `simplify:read` and `simplify:write` scopes |
| Permission | `CertificationProgramDelete` |

## Path Parameters

| Parameter | Type | Required | Description |
|---|---|---|---|
| `certificationProgramId` | guid | Yes | The id of the certification program. |
| `id` | guid | Yes | The id of the vendor. |

## Request Body

None.

## Response

`204 No Content` when the vendor is deleted.

## Errors

| Status | When |
|---|---|
| `400` | `certificationProgramId` or `id` is not a valid GUID. |
| `404` | The program or the vendor does not exist or is not visible to the authenticated caller. |

Authentication and permission errors are listed in the [overview](../overview.md#errors).

## Code Examples

### cURL

```bash
curl -X DELETE "https://{host}/api/certification-programs/{certificationProgramId}/vendors/{id}" \
  -H "Authorization: Bearer {token}"
```

### C#

```csharp
using var client = new HttpClient { BaseAddress = new Uri("https://{host}") };
client.DefaultRequestHeaders.Authorization = new AuthenticationHeaderValue("Bearer", token);

var response = await client.DeleteAsync($"/api/certification-programs/{certificationProgramId}/vendors/{id}");
response.EnsureSuccessStatusCode();
```

### Java

```java
import java.net.URI;
import java.net.http.HttpClient;
import java.net.http.HttpRequest;
import java.net.http.HttpResponse;

HttpClient client = HttpClient.newHttpClient();
HttpRequest request = HttpRequest.newBuilder(URI.create("https://{host}/api/certification-programs/{certificationProgramId}/vendors/{id}"))
    .header("Authorization", "Bearer {token}")
    .DELETE()
    .build();

HttpResponse<String> response = client.send(request, HttpResponse.BodyHandlers.ofString());
if (response.statusCode() >= 400) {
    throw new IllegalStateException(response.statusCode() + " " + response.body());
}
System.out.println(response.statusCode());
```

### Node.js

```javascript
const response = await fetch("https://{host}/api/certification-programs/{certificationProgramId}/vendors/{id}", {
  method: "DELETE",
  headers: {
    Authorization: "Bearer {token}",
  },
});
if (!response.ok) {
  throw new Error(`${response.status} ${await response.text()}`);
}
console.log(response.status);
```

### Python

```python
import requests

response = requests.delete(
    "https://{host}/api/certification-programs/{certificationProgramId}/vendors/{id}",
    headers={"Authorization": "Bearer {token}"},
)
response.raise_for_status()
print(response.status_code)
```

## See Also

- [List Certification Program Vendors](get-certification-program-vendor-list.md)
- [Create a Certification Program Vendor](create-certification-program-vendor.md)
- [API Overview](../overview.md)
