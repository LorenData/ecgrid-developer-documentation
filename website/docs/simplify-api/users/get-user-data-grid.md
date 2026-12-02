---
title: "Get Users with Filtering and Pagination"
---
{/* AI Attribution — Loren Data AI Use Policy §8.2 | Tool: Claude Code (Anthropic) | 2026-11-20: Add Simplify API reference page - NguyenLeVy13 */}

# Get Users with Filtering and Pagination

Returns a paginated list of the users the authenticated caller manages, excluding the caller. Hosts see top-level non-customer accounts, resellers see their own users and customers, and customers see their sub-users. Supports filtering and sorting by the fields of the result.

## Endpoint

`POST /api/users/grid`

## Access

| | |
|---|---|
| Account token | `read`: needs the `simplify:read` scope |
| Permission | `UserRead` |

## Request Body

| Field | Type | Required | Description |
|---|---|---|---|
| `page` | integer | No | The 1-based page number. |
| `pageSize` | integer | No | Items per page. Default 50, maximum 100. |
| `orders` | array | No | Sorting. Each entry has `id` (a field name of the response items) and `desc` (true for descending). See [Pagination](../overview.md#pagination). |
| `filters` | array | No | Filters. Each entry has `id` (a field name of the response items) and `values` (the allowed values). See [Pagination](../overview.md#pagination). |

```json
{
  "page": 1,
  "pageSize": 50,
  "orders": [
    {
      "id": "displayName",
      "desc": false
    }
  ],
  "filters": []
}
```

## Response

`200 OK` with a page of users. The items are in `items`; `meta` describes the page.

```json
{
  "items": [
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
  ],
  "meta": {}
}
```

| Field | Type | Description |
|---|---|---|
| `items[].id` | guid | The user id. |
| `items[].displayName` | string | The display name. |
| `items[].email` | string | The email address, which is also the login name. |
| `items[].ecGridApiKey` | string | The ECGrid API key. |
| `items[].logoPath` | string | The path of the user's logo. |
| `items[].banned` | boolean | Whether the user is banned. |
| `items[].roleId` | guid | The id of the user's role. See [List User Roles](get-role-list.md). |
| `items[].parentId` | guid | The id of the parent user, for a sub-user. |
| `items[].tenantId` | guid | The id of the tenant the user belongs to. |
| `items[].contractId` | string | Billing contract id. |
| `items[].mailboxId` | string | Billing mailbox id. |
| `items[].networkId` | string | Billing network id. |
| `items[].catalogId` | string | Billing catalog id. |
| `items[].encodeName` | string | The text encoding assigned to the user. |
| `items[].enableCertificationProgram` | boolean | Whether the certification program is on. |
| `items[].isTrial` | boolean | Whether the user is on a trial. |
| `items[].documentCountType` | string | How documents are counted: `Monthly` or `Yearly`. |
| `items[].numberOfDocuments` | integer | The document allowance. |
| `items[].counterDate` | date-time | The date the document counter restarts from. |
| `items[].overageAmountPerDocument` | number | The price per document above the allowance. |
| `items[].amountPerAdditionalConnector` | number | The price per additional connector. |
| `items[].amountPerSubAccount` | number | The price per sub-account. |
| `items[].assignedGroups` | array | The groups of the user. Each has `id`, `alias`, `name` and `assigneeCount`. |
| `items[].scheduleReports` | array | The scheduled reports of the user. Each has `target` (`EdiMetadata` or `CertificationProgram`), `config`, `enabled`, `period`, `emails` (`name`, `email`) and `timeConfig` (`deliveryHour`, `timeZoneId`). |
| `items[].contactInformation` | object | Company and contact details: `ecGridAccessCodeId`, `companyName`, `companyAddress`, `contactName`, `contactEmail`. |
| `items[].integrationKey` | string | The integration key of the user. |
| `items[].preferredDisplayName` | string | The company name for a top-level reseller, otherwise the display name. |
| `items[].permissions` | array | The permissions of the current session. Only filled by [Get the Caller's Profile](get-current.md); empty elsewhere. |
| `items[].authSource` | string | How the current request was authenticated: `Normal`, `Pat` or `Idp`. Only filled by [Get the Caller's Profile](get-current.md). |
| `items[].authClientId` | string | The app the user approved. Only for `Idp` requests. |
| `items[].authActor` | string | The service that called for the user. Only for `Idp` requests. |
| `meta` | object | Paging information. See [Pagination](../overview.md#pagination). |

## Errors

| Status | When |
|---|---|
| `403` | The authenticated caller's role is not allowed to list users. |

Authentication and permission errors are listed in the [overview](../overview.md#errors).

## Code Examples

### cURL

```bash
curl -X POST "https://{host}/api/users/grid" \
  -H "Authorization: Bearer {token}" \
  -H "Content-Type: application/json" \
  -d '{"page": 1, "pageSize": 50, "orders": [{"id": "displayName", "desc": false}], "filters": []}'
```

### C#

```csharp
using var client = new HttpClient { BaseAddress = new Uri("https://{host}") };
client.DefaultRequestHeaders.Authorization = new AuthenticationHeaderValue("Bearer", token);

var response = await client.PostAsJsonAsync("/api/users/grid", new { page = 1, pageSize = 50, orders = new[] { new { id = "displayName", desc = false } }, filters = new object[0] });
response.EnsureSuccessStatusCode();
var json = await response.Content.ReadAsStringAsync();
```

### Java

```java
import java.net.URI;
import java.net.http.HttpClient;
import java.net.http.HttpRequest;
import java.net.http.HttpResponse;

String body = """
    {
      "page": 1,
      "pageSize": 50,
      "orders": [
        {
          "id": "displayName",
          "desc": false
        }
      ],
      "filters": []
    }
    """;

HttpClient client = HttpClient.newHttpClient();
HttpRequest request = HttpRequest.newBuilder(URI.create("https://{host}/api/users/grid"))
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
const response = await fetch("https://{host}/api/users/grid", {
  method: "POST",
  headers: {
    Authorization: "Bearer {token}",
    "Content-Type": "application/json",
  },
  body: JSON.stringify({
    page: 1,
    pageSize: 50,
    orders: [{ id: "displayName", desc: false }],
    filters: [],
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
    "https://{host}/api/users/grid",
    headers={"Authorization": "Bearer {token}"},
    json={
        "page": 1,
        "pageSize": 50,
        "orders": [{"id": "displayName", "desc": False}],
        "filters": [],
    },
)
response.raise_for_status()
print(response.text)
```

## See Also

- [List Users](get-user-list.md)
- [Get User](get-user.md)
- [API Overview](../overview.md)
