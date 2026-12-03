---
title: "Import Certification Program Vendors"
---
{/* AI Attribution — Loren Data AI Use Policy §8.2 | Tool: Claude Code (Anthropic) | 2026-11-20: Add Simplify API reference page - NguyenLeVy13 */}

# Import Certification Program Vendors

Creates or updates vendors of the certification program's owner from a CSV file with the columns FirstName, LastName, Email and TaskNames (comma-separated flow names). The whole file is rejected if any line is invalid. Vendors whose flows changed receive a welcome email.

## Endpoint

`POST /api/certification-programs/{certificationProgramId}/vendors/import`

## Access

| | |
|---|---|
| Account token | `write`: needs the `simplify:read` and `simplify:write` scopes |
| Permission | `CertificationProgramEdit` |

## Path Parameters

| Parameter | Type | Required | Description |
|---|---|---|---|
| `certificationProgramId` | guid | Yes | The id of the certification program. |

## Request Body

The CSV needs a header row with the columns `FirstName`, `LastName`, `Email` and `TaskNames`. `TaskNames` is a comma-separated list of names of enabled flows of the program's owner that are linked to a certification program. Every line needs a first name, a last name, a valid email and at least one valid flow, and the same first and last name cannot appear twice.

| Field | Type | Required | Description |
|---|---|---|---|
| `certificationProgramId` | guid | Yes | Must equal the id in the path. |
| `file` | string | Yes | The CSV file, base64 encoded. It must pass the upload checks (size limit and allowed file type). |

```json
{
  "certificationProgramId": "3f6c1b52-8d0e-4a7b-9c11-5a2e7d4f9b10",
  "file": "Rmlyc3ROYW1lLExhc3ROYW1lLEVtYWlsLFRhc2tOYW1lcw=="
}
```

## Response

`200 OK` with an empty body when the import is done.

## Errors

| Status | When |
|---|---|
| `400` | The `certificationProgramId` in the body differs from the path, the file is missing or not accepted, the CSV cannot be read, a line is invalid (the message lists each line), or saving the vendors failed. |
| `404` | The certification program does not exist or is not visible to the authenticated caller. |

Authentication and permission errors are listed in the [overview](../overview.md#errors).

## Code Examples

### cURL

```bash
curl -X POST "https://{host}/api/certification-programs/{certificationProgramId}/vendors/import" \
  -H "Authorization: Bearer {token}" \
  -H "Content-Type: application/json" \
  -d '{"certificationProgramId": "3f6c1b52-8d0e-4a7b-9c11-5a2e7d4f9b10", "file": "Rmlyc3ROYW1lLExhc3ROYW1lLEVtYWlsLFRhc2tOYW1lcw=="}'
```

### C#

```csharp
using var client = new HttpClient { BaseAddress = new Uri("https://{host}") };
client.DefaultRequestHeaders.Authorization = new AuthenticationHeaderValue("Bearer", token);

var response = await client.PostAsJsonAsync($"/api/certification-programs/{certificationProgramId}/vendors/import", new { certificationProgramId = "3f6c1b52-8d0e-4a7b-9c11-5a2e7d4f9b10", file = "Rmlyc3ROYW1lLExhc3ROYW1lLEVtYWlsLFRhc2tOYW1lcw==" });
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
      "certificationProgramId": "3f6c1b52-8d0e-4a7b-9c11-5a2e7d4f9b10",
      "file": "Rmlyc3ROYW1lLExhc3ROYW1lLEVtYWlsLFRhc2tOYW1lcw=="
    }
    """;

HttpClient client = HttpClient.newHttpClient();
HttpRequest request = HttpRequest.newBuilder(URI.create("https://{host}/api/certification-programs/{certificationProgramId}/vendors/import"))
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
const response = await fetch("https://{host}/api/certification-programs/{certificationProgramId}/vendors/import", {
  method: "POST",
  headers: {
    Authorization: "Bearer {token}",
    "Content-Type": "application/json",
  },
  body: JSON.stringify({
    certificationProgramId: "3f6c1b52-8d0e-4a7b-9c11-5a2e7d4f9b10",
    file: "Rmlyc3ROYW1lLExhc3ROYW1lLEVtYWlsLFRhc2tOYW1lcw==",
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
    "https://{host}/api/certification-programs/{certificationProgramId}/vendors/import",
    headers={"Authorization": "Bearer {token}"},
    json={
        "certificationProgramId": "3f6c1b52-8d0e-4a7b-9c11-5a2e7d4f9b10",
        "file": "Rmlyc3ROYW1lLExhc3ROYW1lLEVtYWlsLFRhc2tOYW1lcw==",
    },
)
response.raise_for_status()
print(response.text)
```

## See Also

- [Create a Certification Program Vendor](create-certification-program-vendor.md)
- [List Certification Program Vendors](get-certification-program-vendor-list.md)
- [API Overview](../overview.md)
