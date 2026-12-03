---
title: "Update a Certification Program Vendor"
---
{/* AI Attribution — Loren Data AI Use Policy §8.2 | Tool: Claude Code (Anthropic) | 2026-11-20: Add Simplify API reference page - NguyenLeVy13 */}

# Update a Certification Program Vendor

Updates a vendor's name, email, flows and vendor keys. Setting `status` to NotStarted or Completed applies it to the vendor's flows in this program. A welcome email is sent when the flows changed.

## Endpoint

`PUT /api/certification-programs/{certificationProgramId}/vendors/{id}`

## Access

| | |
|---|---|
| Account token | `write`: needs the `simplify:read` and `simplify:write` scopes |
| Permission | `CertificationProgramEdit` |

## Path Parameters

| Parameter | Type | Required | Description |
|---|---|---|---|
| `certificationProgramId` | guid | Yes | The id of the certification program. |
| `id` | guid | Yes | The id of the vendor. |

## Request Body

Send the `flows` list: it replaces the vendor's flows in this program.

| Field | Type | Required | Description |
|---|---|---|---|
| `id` | guid | Yes | Must equal the vendor id in the path. |
| `certificationProgramId` | guid | Yes | Must equal the program id in the path. |
| `firstName` | string | Yes | First name. |
| `lastName` | string | Yes | Last name. |
| `email` | string | Yes | Email address of the vendor. |
| `flows` | array | No | The flows the vendor must complete. Only `flowId` is used. |
| `flows[].flowId` | guid | No | The id of a flow of the program's owner. |
| `vendorKeys` | array | No | Keys used to match documents to this vendor. |
| `vendorKeys[].docTypeId` | guid | No | The id of the document type. Required for each key sent. |
| `vendorKeys[].xPath` | string | No | XPath, at most 500 characters. Required for each key sent. |
| `vendorKeys[].key` | string | No | Key value, at most 200 characters. Required for each key sent. |
| `status` | string | No | Only `NotStarted` and `Completed` have an effect. Other values are ignored. |

```json
{
  "id": "9e8d7c6b-5a49-4382-91a0-b1c2d3e4f5a6",
  "certificationProgramId": "3f6c1b52-8d0e-4a7b-9c11-5a2e7d4f9b10",
  "firstName": "Dana",
  "lastName": "Lee",
  "email": "dana.lee@example.com",
  "status": "Completed",
  "flows": [
    {
      "flowId": "c2b8e4a1-6d3f-4e9a-b7c5-0f1a2b3c4d5e"
    }
  ],
  "vendorKeys": [
    {
      "docTypeId": "d4e5f6a7-b8c9-4d0e-a1b2-c3d4e5f6a7b8",
      "xPath": "//Header/SupplierNumber",
      "key": "SUP-1001"
    }
  ]
}
```

## Response

`204 No Content` when the vendor is updated.

## Errors

| Status | When |
|---|---|
| `400` | An id in the body differs from the path, a required field is empty or a vendor key is invalid. |
| `404` | The program or the vendor does not exist or is not visible to the authenticated caller. |

Authentication and permission errors are listed in the [overview](../overview.md#errors).

## Code Examples

### cURL

```bash
curl -X PUT "https://{host}/api/certification-programs/{certificationProgramId}/vendors/{id}" \
  -H "Authorization: Bearer {token}" \
  -H "Content-Type: application/json" \
  -d '{"id": "9e8d7c6b-5a49-4382-91a0-b1c2d3e4f5a6", "certificationProgramId": "3f6c1b52-8d0e-4a7b-9c11-5a2e7d4f9b10", "firstName": "Dana", "lastName": "Lee", "email": "dana.lee@example.com", "status": "Completed", "flows": [{"flowId": "c2b8e4a1-6d3f-4e9a-b7c5-0f1a2b3c4d5e"}], "vendorKeys": [{"docTypeId": "d4e5f6a7-b8c9-4d0e-a1b2-c3d4e5f6a7b8", "xPath": "//Header/SupplierNumber", "key": "SUP-1001"}]}'
```

### C#

```csharp
using var client = new HttpClient { BaseAddress = new Uri("https://{host}") };
client.DefaultRequestHeaders.Authorization = new AuthenticationHeaderValue("Bearer", token);

var response = await client.PutAsJsonAsync($"/api/certification-programs/{certificationProgramId}/vendors/{id}", new { id = "9e8d7c6b-5a49-4382-91a0-b1c2d3e4f5a6", certificationProgramId = "3f6c1b52-8d0e-4a7b-9c11-5a2e7d4f9b10", firstName = "Dana", lastName = "Lee", email = "dana.lee@example.com", status = "Completed", flows = new[] { new { flowId = "c2b8e4a1-6d3f-4e9a-b7c5-0f1a2b3c4d5e" } }, vendorKeys = new[] { new { docTypeId = "d4e5f6a7-b8c9-4d0e-a1b2-c3d4e5f6a7b8", xPath = "//Header/SupplierNumber", key = "SUP-1001" } } });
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
      "id": "9e8d7c6b-5a49-4382-91a0-b1c2d3e4f5a6",
      "certificationProgramId": "3f6c1b52-8d0e-4a7b-9c11-5a2e7d4f9b10",
      "firstName": "Dana",
      "lastName": "Lee",
      "email": "dana.lee@example.com",
      "status": "Completed",
      "flows": [
        {
          "flowId": "c2b8e4a1-6d3f-4e9a-b7c5-0f1a2b3c4d5e"
        }
      ],
      "vendorKeys": [
        {
          "docTypeId": "d4e5f6a7-b8c9-4d0e-a1b2-c3d4e5f6a7b8",
          "xPath": "//Header/SupplierNumber",
          "key": "SUP-1001"
        }
      ]
    }
    """;

HttpClient client = HttpClient.newHttpClient();
HttpRequest request = HttpRequest.newBuilder(URI.create("https://{host}/api/certification-programs/{certificationProgramId}/vendors/{id}"))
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
const response = await fetch("https://{host}/api/certification-programs/{certificationProgramId}/vendors/{id}", {
  method: "PUT",
  headers: {
    Authorization: "Bearer {token}",
    "Content-Type": "application/json",
  },
  body: JSON.stringify({
    id: "9e8d7c6b-5a49-4382-91a0-b1c2d3e4f5a6",
    certificationProgramId: "3f6c1b52-8d0e-4a7b-9c11-5a2e7d4f9b10",
    firstName: "Dana",
    lastName: "Lee",
    email: "dana.lee@example.com",
    status: "Completed",
    flows: [{ flowId: "c2b8e4a1-6d3f-4e9a-b7c5-0f1a2b3c4d5e" }],
    vendorKeys: [
      {
        docTypeId: "d4e5f6a7-b8c9-4d0e-a1b2-c3d4e5f6a7b8",
        xPath: "//Header/SupplierNumber",
        key: "SUP-1001",
      },
    ],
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
    "https://{host}/api/certification-programs/{certificationProgramId}/vendors/{id}",
    headers={"Authorization": "Bearer {token}"},
    json={
        "id": "9e8d7c6b-5a49-4382-91a0-b1c2d3e4f5a6",
        "certificationProgramId": "3f6c1b52-8d0e-4a7b-9c11-5a2e7d4f9b10",
        "firstName": "Dana",
        "lastName": "Lee",
        "email": "dana.lee@example.com",
        "status": "Completed",
        "flows": [{"flowId": "c2b8e4a1-6d3f-4e9a-b7c5-0f1a2b3c4d5e"}],
        "vendorKeys": [
            {
                "docTypeId": "d4e5f6a7-b8c9-4d0e-a1b2-c3d4e5f6a7b8",
                "xPath": "//Header/SupplierNumber",
                "key": "SUP-1001",
            },
        ],
    },
)
response.raise_for_status()
print(response.status_code)
```

## See Also

- [Create a Certification Program Vendor](create-certification-program-vendor.md)
- [List Certification Program Vendors](get-certification-program-vendor-list.md)
- [API Overview](../overview.md)
