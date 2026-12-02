---
title: "Create User"
---
{/* AI Attribution — Loren Data AI Use Policy §8.2 | Tool: Claude Code (Anthropic) | 2026-11-20: Add Simplify API reference page - NguyenLeVy13 */}

# Create User

Creates a user in the authenticated caller's account, marks the password as temporary, and emails the login details to the new user. Billing, contact and document counter settings in the request are applied only when the caller is a host.

## Endpoint

`POST /api/users`

## Access

| | |
|---|---|
| Account token | Not accepted. Use a browser session or a personal access token. |
| Permission | `UserEdit` |

## Request Body

| Field | Type | Required | Description |
|---|---|---|---|
| `displayName` | string | Yes | The display name. |
| `email` | string | Yes | A valid email address. It is also the login name. |
| `password` | string | Yes | Between 12 and 64 characters, with at least three of: upper case letter, lower case letter, digit, special character. Must not contain the email or user name. |
| `confirmPassword` | string | Yes | Must equal `password`. |
| `roleId` | guid | Yes | The id of the role. See [List User Roles](get-role-list.md). The Partner role is not allowed. |
| `logo` | string | No | The logo image as a base64 string. |
| `parentId` | guid | No | The id of the parent user, to create a sub-user. Must be a user the authenticated caller can manage. |
| `tenantId` | guid | No | The tenant to create the user in. Non-host accounts can only use their own tenant. |
| `assignedGroupIds` | array | No | The ids of the groups to assign. |
| `integrationPackId` | guid | No | The integration pack to assign. |
| `ecGridApiKey` | string | No | The ECGrid API key. |
| `contractId` | string | No | Billing contract id. Only saved when a host account calls. |
| `mailboxId` | string | No | Billing mailbox id. Only saved for host accounts. |
| `networkId` | string | No | Billing network id. Only saved for host accounts. |
| `catalogId` | string | No | Billing catalog id. Only saved for host accounts. |
| `amountPerAdditionalConnector` | number | No | Price per additional connector. Zero or more. Only saved for host accounts. |
| `amountPerSubAccount` | number | No | Price per sub-account. Zero or more. Only saved for host accounts. |
| `documentCountType` | string | No | `Monthly` (default) or `Yearly`. Only saved for host accounts. |
| `numberOfDocuments` | integer | No | The document allowance. Zero or more. Only saved for host accounts. |
| `overageAmountPerDocument` | number | No | Price per document above the allowance. Zero or more. Only saved for host accounts. |
| `counterDate` | date-time | No | The date the document counter restarts from. Only saved for host accounts. |
| `companyName` | string | No | Contact company name. Only saved for host accounts. |
| `companyAddress` | string | No | Contact company address. Only saved for host accounts. |
| `contactName` | string | No | Contact name. Only saved for host accounts. |
| `contactEmail` | string | No | Contact email. Only saved for host accounts. |
| `ecGridAccessCodeId` | guid | No | The ECGrid access code. Only saved for host accounts. |

```json
{
  "displayName": "Jane Doe",
  "email": "jane@example.com",
  "password": "Str0ng-Passw0rd!",
  "confirmPassword": "Str0ng-Passw0rd!",
  "roleId": "3f2a9c1e-7b4d-4e5f-8a6b-1c2d3e4f5a6b",
  "assignedGroupIds": []
}
```

## Response

`200 OK` with the new user.

```json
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
```

| Field | Type | Description |
|---|---|---|
| `id` | guid | The user id. |
| `displayName` | string | The display name. |
| `email` | string | The email address, which is also the login name. |
| `ecGridApiKey` | string | The ECGrid API key. |
| `logoPath` | string | The path of the user's logo. |
| `banned` | boolean | Whether the user is banned. |
| `roleId` | guid | The id of the user's role. See [List User Roles](get-role-list.md). |
| `parentId` | guid | The id of the parent user, for a sub-user. |
| `tenantId` | guid | The id of the tenant the user belongs to. |
| `contractId` | string | Billing contract id. |
| `mailboxId` | string | Billing mailbox id. |
| `networkId` | string | Billing network id. |
| `catalogId` | string | Billing catalog id. |
| `encodeName` | string | The text encoding assigned to the user. |
| `enableCertificationProgram` | boolean | Whether the certification program is on. |
| `isTrial` | boolean | Whether the user is on a trial. |
| `documentCountType` | string | How documents are counted: `Monthly` or `Yearly`. |
| `numberOfDocuments` | integer | The document allowance. |
| `counterDate` | date-time | The date the document counter restarts from. |
| `overageAmountPerDocument` | number | The price per document above the allowance. |
| `amountPerAdditionalConnector` | number | The price per additional connector. |
| `amountPerSubAccount` | number | The price per sub-account. |
| `assignedGroups` | array | The groups of the user. Each has `id`, `alias`, `name` and `assigneeCount`. |
| `scheduleReports` | array | The scheduled reports of the user. Each has `target` (`EdiMetadata` or `CertificationProgram`), `config`, `enabled`, `period`, `emails` (`name`, `email`) and `timeConfig` (`deliveryHour`, `timeZoneId`). |
| `contactInformation` | object | Company and contact details: `ecGridAccessCodeId`, `companyName`, `companyAddress`, `contactName`, `contactEmail`. |
| `integrationKey` | string | The integration key of the user. |
| `preferredDisplayName` | string | The company name for a top-level reseller, otherwise the display name. |
| `permissions` | array | The permissions of the current session. Only filled by [Get the Caller's Profile](get-current.md); empty elsewhere. |
| `authSource` | string | How the current request was authenticated: `Normal`, `Pat` or `Idp`. Only filled by [Get the Caller's Profile](get-current.md). |
| `authClientId` | string | The app the user approved. Only for `Idp` requests. |
| `authActor` | string | The service that called for the user. Only for `Idp` requests. |

## Errors

| Status | When |
|---|---|
| `400` | A required field is missing, the email is invalid or already used, the passwords do not match or break the rules, `roleId` is not valid or is the Partner role, or a billing amount is negative. |
| `403` | `tenantId` is a tenant other than the caller's own and the caller is not a host account. |
| `404` | `parentId` is not a user the caller can manage, or the Developer group required by the reseller's pack does not exist. |

Authentication and permission errors are listed in the [overview](../overview.md#errors).

## Code Examples

### cURL

```bash
curl -X POST "https://{host}/api/users" \
  -H "Authorization: Bearer {token}" \
  -H "Content-Type: application/json" \
  -d '{"displayName": "Jane Doe", "email": "jane@example.com", "password": "Str0ng-Passw0rd!", "confirmPassword": "Str0ng-Passw0rd!", "roleId": "3f2a9c1e-7b4d-4e5f-8a6b-1c2d3e4f5a6b", "assignedGroupIds": []}'
```

### C#

```csharp
using var client = new HttpClient { BaseAddress = new Uri("https://{host}") };
client.DefaultRequestHeaders.Authorization = new AuthenticationHeaderValue("Bearer", token);

var response = await client.PostAsJsonAsync("/api/users", new { displayName = "Jane Doe", email = "jane@example.com", password = "Str0ng-Passw0rd!", confirmPassword = "Str0ng-Passw0rd!", roleId = "3f2a9c1e-7b4d-4e5f-8a6b-1c2d3e4f5a6b", assignedGroupIds = new object[0] });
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
      "displayName": "Jane Doe",
      "email": "jane@example.com",
      "password": "Str0ng-Passw0rd!",
      "confirmPassword": "Str0ng-Passw0rd!",
      "roleId": "3f2a9c1e-7b4d-4e5f-8a6b-1c2d3e4f5a6b",
      "assignedGroupIds": []
    }
    """;

HttpClient client = HttpClient.newHttpClient();
HttpRequest request = HttpRequest.newBuilder(URI.create("https://{host}/api/users"))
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
const response = await fetch("https://{host}/api/users", {
  method: "POST",
  headers: {
    Authorization: "Bearer {token}",
    "Content-Type": "application/json",
  },
  body: JSON.stringify({
    displayName: "Jane Doe",
    email: "jane@example.com",
    password: "Str0ng-Passw0rd!",
    confirmPassword: "Str0ng-Passw0rd!",
    roleId: "3f2a9c1e-7b4d-4e5f-8a6b-1c2d3e4f5a6b",
    assignedGroupIds: [],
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
    "https://{host}/api/users",
    headers={"Authorization": "Bearer {token}"},
    json={
        "displayName": "Jane Doe",
        "email": "jane@example.com",
        "password": "Str0ng-Passw0rd!",
        "confirmPassword": "Str0ng-Passw0rd!",
        "roleId": "3f2a9c1e-7b4d-4e5f-8a6b-1c2d3e4f5a6b",
        "assignedGroupIds": [],
    },
)
response.raise_for_status()
print(response.text)
```

## See Also

- [Get User](get-user.md)
- [Update User](update-user.md)
- [Toggle User Ban](toggle-user.md)
- [Delete User](delete-users.md)
- [API Overview](../overview.md)
