---
title: "List Certification Program Vendors"
---
{/* AI Attribution — Loren Data AI Use Policy §8.2 | Tool: Claude Code (Anthropic) | 2026-11-20: Add Simplify API reference page - NguyenLeVy13 */}

# List Certification Program Vendors

Returns all vendors of the program's owner in a single response, each with its flows for this program, vendor keys, computed status and the programs it has completed. Returns 404 if the program is not found.

## Endpoint

`GET /api/certification-programs/{certificationProgramId}/vendors/list`

## Access

| | |
|---|---|
| Account token | `read`: needs the `simplify:read` scope |
| Permission | `CertificationProgramRead` |

## Path Parameters

| Parameter | Type | Required | Description |
|---|---|---|---|
| `certificationProgramId` | guid | Yes | The id of the certification program. |

## Response

`200 OK` with an array of vendors.

```json
[
  {
    "id": "9e8d7c6b-5a49-4382-91a0-b1c2d3e4f5a6",
    "userId": "7a1d2c3e-4b5f-4a69-8c7d-1e2f3a4b5c6d",
    "firstName": "Dana",
    "lastName": "Lee",
    "email": "dana.lee@example.com",
    "status": "NotStarted",
    "certificationProgramId": "3f6c1b52-8d0e-4a7b-9c11-5a2e7d4f9b10",
    "certificationProgramFlows": [
      {
        "id": "e5f6a7b8-c9d0-4e1f-a2b3-c4d5e6f7a8b9",
        "flowId": "c2b8e4a1-6d3f-4e9a-b7c5-0f1a2b3c4d5e",
        "flowName": "Send purchase orders",
        "certificationProgramId": "3f6c1b52-8d0e-4a7b-9c11-5a2e7d4f9b10",
        "status": "NotStarted"
      }
    ],
    "vendorKeys": [
      {
        "id": "b3a1c5d7-2e4f-4a6b-8c9d-0e1f2a3b4c5d",
        "docTypeId": "d4e5f6a7-b8c9-4d0e-a1b2-c3d4e5f6a7b8",
        "xPath": "//Header/SupplierNumber",
        "key": "SUP-1001"
      }
    ],
    "completedPrograms": [
      {
        "id": "3f6c1b52-8d0e-4a7b-9c11-5a2e7d4f9b10",
        "userId": "7a1d2c3e-4b5f-4a69-8c7d-1e2f3a4b5c6d",
        "name": "Supplier onboarding",
        "description": "Steps every new supplier must complete.",
        "certificationProgramFlows": []
      }
    ]
  }
]
```

| Field | Type | Description |
|---|---|---|
| `[].id` | guid | The id of the vendor. |
| `[].userId` | guid | The id of the user who owns the vendor. |
| `[].firstName` | string | First name. |
| `[].lastName` | string | Last name. |
| `[].email` | string | Email address. |
| `[].status` | string | The status computed from the vendor's flows in this program. One of `Enrolled`, `NotStarted`, `InProgress`, `Completed`. |
| `[].certificationProgramId` | guid | The id of the program. |
| `[].certificationProgramFlows` | array | The vendor's flows in this program. |
| `[].certificationProgramFlows[].id` | guid | The id of the link between the vendor and the flow. |
| `[].certificationProgramFlows[].flowId` | guid | The id of the flow. |
| `[].certificationProgramFlows[].flowName` | string | The name of the flow. |
| `[].certificationProgramFlows[].certificationProgramId` | guid | The id of the program. |
| `[].certificationProgramFlows[].status` | string | One of `Enrolled`, `NotStarted`, `InProgress`, `Completed`. |
| `[].vendorKeys` | array | The vendor keys. |
| `[].vendorKeys[].id` | guid | The id of the vendor key. |
| `[].vendorKeys[].docTypeId` | guid | The id of the document type the key applies to. |
| `[].vendorKeys[].xPath` | string | The XPath used to read the key from a document. |
| `[].vendorKeys[].key` | string | The key value that identifies the vendor. |
| `[].completedPrograms` | array | Programs whose flows the vendor has all completed. Each item has the same fields as a program. |

## Errors

| Status | When |
|---|---|
| `404` | The certification program does not exist or is not visible to the authenticated caller. |

Authentication and permission errors are listed in the [overview](../overview.md#errors).

## Code Examples

### cURL

```bash
curl "https://{host}/api/certification-programs/{certificationProgramId}/vendors/list" \
  -H "Authorization: Bearer {token}"
```

### C#

```csharp
using var client = new HttpClient { BaseAddress = new Uri("https://{host}") };
client.DefaultRequestHeaders.Authorization = new AuthenticationHeaderValue("Bearer", token);

var response = await client.GetAsync($"/api/certification-programs/{certificationProgramId}/vendors/list");
response.EnsureSuccessStatusCode();
var vendors = await response.Content.ReadAsStringAsync();
```

### Java

```java
import java.net.URI;
import java.net.http.HttpClient;
import java.net.http.HttpRequest;
import java.net.http.HttpResponse;

HttpClient client = HttpClient.newHttpClient();
HttpRequest request = HttpRequest.newBuilder(URI.create("https://{host}/api/certification-programs/{certificationProgramId}/vendors/list"))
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
const response = await fetch("https://{host}/api/certification-programs/{certificationProgramId}/vendors/list", {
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
    "https://{host}/api/certification-programs/{certificationProgramId}/vendors/list",
    headers={"Authorization": "Bearer {token}"},
)
response.raise_for_status()
print(response.text)
```

## See Also

- [Create a Certification Program Vendor](create-certification-program-vendor.md)
- [Update a Certification Program Vendor](update-certification-program-vendor.md)
- [API Overview](../overview.md)
