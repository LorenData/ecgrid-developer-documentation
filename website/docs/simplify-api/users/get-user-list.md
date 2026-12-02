---
title: "List Users"
---
{/* AI Attribution — Loren Data AI Use Policy §8.2 | Tool: Claude Code (Anthropic) | 2026-11-20: Add Simplify API reference page - NguyenLeVy13 */}

# List Users

Returns all users visible to the authenticated caller in a single response, excluding the caller and partner accounts, ordered by display name. Hosts see all users, resellers see their own users and customers, and customers see their sub-users.

## Endpoint

`GET /api/users/list`

## Access

| | |
|---|---|
| Account token | `read`: needs the `simplify:read` scope |
| Permission | None specific to this endpoint. |

## Response

`200 OK` with an array of users.

```json
[
  {
    "id": "9d8c7b6a-5f4e-4d3c-2b1a-0f9e8d7c6b5a",
    "displayName": "Jane Doe",
    "email": "jane@example.com",
    "banned": false,
    "roleId": "3f2a9c1e-7b4d-4e5f-8a6b-1c2d3e4f5a6b",
    "parentId": "0b6f4a52-3c1e-4d0a-9a51-6a3f2c9d7e10",
    "tenantId": "7a1b2c3d-4e5f-4a6b-8c7d-9e0f1a2b3c4d",
    "encodeName": "utf-8",
    "isTrial": false,
    "documentCountType": "Monthly",
    "numberOfDocuments": 1000,
    "overageAmountPerDocument": 0.05,
    "amountPerAdditionalConnector": 0,
    "amountPerSubAccount": 0,
    "assignedGroups": [
      {
        "id": "6c1d2e8f-5a4b-4c3d-8e9f-0a1b2c3d4e5f",
        "alias": "support",
        "name": "Support",
        "assigneeCount": 3
      }
    ],
    "scheduleReports": [],
    "preferredDisplayName": "Jane Doe",
    "permissions": []
  }
]
```

| Field | Type | Description |
|---|---|---|
| `[].id` | guid | The user id. |
| `[].displayName` | string | The display name. |
| `[].email` | string | The email address, which is also the login name. |
| `[].ecGridApiKey` | string | The ECGrid API key. |
| `[].logoPath` | string | The path of the user's logo. |
| `[].banned` | boolean | Whether the user is banned. |
| `[].roleId` | guid | The id of the user's role. See [List User Roles](get-role-list.md). |
| `[].parentId` | guid | The id of the parent user, for a sub-user. |
| `[].tenantId` | guid | The id of the tenant the user belongs to. |
| `[].contractId` | string | Billing contract id. |
| `[].mailboxId` | string | Billing mailbox id. |
| `[].networkId` | string | Billing network id. |
| `[].catalogId` | string | Billing catalog id. |
| `[].encodeName` | string | The text encoding assigned to the user. |
| `[].enableCertificationProgram` | boolean | Whether the certification program is on. |
| `[].isTrial` | boolean | Whether the user is on a trial. |
| `[].documentCountType` | string | How documents are counted: `Monthly` or `Yearly`. |
| `[].numberOfDocuments` | integer | The document allowance. |
| `[].counterDate` | date-time | The date the document counter restarts from. |
| `[].overageAmountPerDocument` | number | The price per document above the allowance. |
| `[].amountPerAdditionalConnector` | number | The price per additional connector. |
| `[].amountPerSubAccount` | number | The price per sub-account. |
| `[].assignedGroups` | array | The groups of the user. Each has `id`, `alias`, `name` and `assigneeCount`. |
| `[].scheduleReports` | array | The scheduled reports of the user. Each has `target` (`EdiMetadata` or `CertificationProgram`), `config`, `enabled`, `period`, `emails` (`name`, `email`) and `timeConfig` (`deliveryHour`, `timeZoneId`). |
| `[].contactInformation` | object | Company and contact details: `ecGridAccessCodeId`, `companyName`, `companyAddress`, `contactName`, `contactEmail`. |
| `[].integrationKey` | string | The integration key of the user. |
| `[].preferredDisplayName` | string | The company name for a top-level reseller, otherwise the display name. |
| `[].permissions` | array | The permissions of the current session. Only filled by [Get the Caller's Profile](get-current.md); empty elsewhere. |
| `[].authSource` | string | How the current request was authenticated: `Normal`, `Pat` or `Idp`. Only filled by [Get the Caller's Profile](get-current.md). |
| `[].authClientId` | string | The app the user approved. Only for `Idp` requests. |
| `[].authActor` | string | The service that called for the user. Only for `Idp` requests. |

## Errors

| Status | When |
|---|---|
| `403` | The authenticated caller's role is not allowed to list users. |

Authentication and permission errors are listed in the [overview](../overview.md#errors).

## Code Examples

### cURL

```bash
curl "https://{host}/api/users/list" \
  -H "Authorization: Bearer {token}"
```

### C#

```csharp
using var client = new HttpClient { BaseAddress = new Uri("https://{host}") };
client.DefaultRequestHeaders.Authorization = new AuthenticationHeaderValue("Bearer", token);

var response = await client.GetAsync("/api/users/list");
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
HttpRequest request = HttpRequest.newBuilder(URI.create("https://{host}/api/users/list"))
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
const response = await fetch("https://{host}/api/users/list", {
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
    "https://{host}/api/users/list",
    headers={"Authorization": "Bearer {token}"},
)
response.raise_for_status()
print(response.text)
```

## See Also

- [Get Users with Filtering and Pagination](get-user-data-grid.md)
- [Get User](get-user.md)
- [API Overview](../overview.md)
