---
title: "Create a Certification Program Vendor"
---
{/* AI Attribution — Loren Data AI Use Policy §8.2 | Tool: Claude Code (Anthropic) | 2026-11-20: Add Simplify API reference page - NguyenLeVy13 */}

# Create a Certification Program Vendor

Adds a vendor with the selected flows and optional vendor keys to the owner of the certification program, and sends the vendor a welcome email. Returns 400 if a vendor with the same first and last name already exists.

## Endpoint

`POST /api/certification-programs/{certificationProgramId}/vendors`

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

| Field | Type | Required | Description |
|---|---|---|---|
| `certificationProgramId` | guid | Yes | Must equal the id in the path. |
| `firstName` | string | Yes | First name. |
| `lastName` | string | Yes | Last name. |
| `email` | string | Yes | Email address of the vendor. |
| `flows` | array | No | The flows the vendor must complete. Only `flowId` is used. |
| `flows[].flowId` | guid | No | The id of a flow of the program's owner. |
| `vendorKeys` | array | No | Keys used to match documents to this vendor. |
| `vendorKeys[].docTypeId` | guid | No | The id of the document type. Required for each key sent. |
| `vendorKeys[].xPath` | string | No | XPath, at most 500 characters. Required for each key sent. |
| `vendorKeys[].key` | string | No | Key value, at most 200 characters. Required for each key sent. |

```json
{
  "certificationProgramId": "3f6c1b52-8d0e-4a7b-9c11-5a2e7d4f9b10",
  "firstName": "Dana",
  "lastName": "Lee",
  "email": "dana.lee@example.com",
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

`200 OK` with the new vendor.

```json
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
  ]
}
```

| Field | Type | Description |
|---|---|---|
| `id` | guid | The id of the vendor. |
| `userId` | guid | The id of the user who owns the vendor. |
| `firstName` | string | First name. |
| `lastName` | string | Last name. |
| `email` | string | Email address. |
| `status` | string | The status computed from the vendor's flows in this program. One of `Enrolled`, `NotStarted`, `InProgress`, `Completed`. |
| `certificationProgramId` | guid | The id of the program. |
| `certificationProgramFlows` | array | The vendor's flows in this program. |
| `certificationProgramFlows[].id` | guid | The id of the link between the vendor and the flow. |
| `certificationProgramFlows[].flowId` | guid | The id of the flow. |
| `certificationProgramFlows[].flowName` | string | The name of the flow. |
| `certificationProgramFlows[].certificationProgramId` | guid | The id of the program. |
| `certificationProgramFlows[].status` | string | One of `Enrolled`, `NotStarted`, `InProgress`, `Completed`. |
| `vendorKeys` | array | The vendor keys. |
| `vendorKeys[].id` | guid | The id of the vendor key. |
| `vendorKeys[].docTypeId` | guid | The id of the document type the key applies to. |
| `vendorKeys[].xPath` | string | The XPath used to read the key from a document. |
| `vendorKeys[].key` | string | The key value that identifies the vendor. |

## Errors

| Status | When |
|---|---|
| `400` | The `certificationProgramId` in the body differs from the path, a required field is empty, a vendor key is invalid, or a vendor with the same first and last name already exists. |
| `404` | The certification program does not exist or is not visible to the authenticated caller. |

Authentication and permission errors are listed in the [overview](../overview.md#errors).

## Code Examples

### cURL

```bash
curl -X POST "https://{host}/api/certification-programs/{certificationProgramId}/vendors" \
  -H "Authorization: Bearer {token}" \
  -H "Content-Type: application/json" \
  -d '{"certificationProgramId": "3f6c1b52-8d0e-4a7b-9c11-5a2e7d4f9b10", "firstName": "Dana", "lastName": "Lee", "email": "dana.lee@example.com", "flows": [{"flowId": "c2b8e4a1-6d3f-4e9a-b7c5-0f1a2b3c4d5e"}], "vendorKeys": [{"docTypeId": "d4e5f6a7-b8c9-4d0e-a1b2-c3d4e5f6a7b8", "xPath": "//Header/SupplierNumber", "key": "SUP-1001"}]}'
```

### C#

```csharp
using var client = new HttpClient { BaseAddress = new Uri("https://{host}") };
client.DefaultRequestHeaders.Authorization = new AuthenticationHeaderValue("Bearer", token);

var response = await client.PostAsJsonAsync($"/api/certification-programs/{certificationProgramId}/vendors", new { certificationProgramId = "3f6c1b52-8d0e-4a7b-9c11-5a2e7d4f9b10", firstName = "Dana", lastName = "Lee", email = "dana.lee@example.com", flows = new[] { new { flowId = "c2b8e4a1-6d3f-4e9a-b7c5-0f1a2b3c4d5e" } }, vendorKeys = new[] { new { docTypeId = "d4e5f6a7-b8c9-4d0e-a1b2-c3d4e5f6a7b8", xPath = "//Header/SupplierNumber", key = "SUP-1001" } } });
response.EnsureSuccessStatusCode();
var vendor = await response.Content.ReadAsStringAsync();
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
      "firstName": "Dana",
      "lastName": "Lee",
      "email": "dana.lee@example.com",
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
HttpRequest request = HttpRequest.newBuilder(URI.create("https://{host}/api/certification-programs/{certificationProgramId}/vendors"))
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
const response = await fetch("https://{host}/api/certification-programs/{certificationProgramId}/vendors", {
  method: "POST",
  headers: {
    Authorization: "Bearer {token}",
    "Content-Type": "application/json",
  },
  body: JSON.stringify({
    certificationProgramId: "3f6c1b52-8d0e-4a7b-9c11-5a2e7d4f9b10",
    firstName: "Dana",
    lastName: "Lee",
    email: "dana.lee@example.com",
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
console.log(await response.text());
```

### Python

```python
import requests

response = requests.post(
    "https://{host}/api/certification-programs/{certificationProgramId}/vendors",
    headers={"Authorization": "Bearer {token}"},
    json={
        "certificationProgramId": "3f6c1b52-8d0e-4a7b-9c11-5a2e7d4f9b10",
        "firstName": "Dana",
        "lastName": "Lee",
        "email": "dana.lee@example.com",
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
print(response.text)
```

## See Also

- [Import Certification Program Vendors](import-certification-program-vendor.md)
- [Update a Certification Program Vendor](update-certification-program-vendor.md)
- [List Certification Program Vendors](get-certification-program-vendor-list.md)
- [API Overview](../overview.md)
