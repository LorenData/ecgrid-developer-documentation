---
title: "Update User"
---
{/* AI Attribution — Loren Data AI Use Policy §8.2 | Tool: Claude Code (Anthropic) | 2026-11-20: Add Simplify API reference page - NguyenLeVy13 */}

# Update User

Updates the profile, email and groups of a user the authenticated caller manages. Billing and contact details are replaced only when the caller is a host. A request without `logo` removes the current logo, and `assignedGroupIds` replaces all groups. Returns 403 when disabling two-factor authentication that policy requires.

## Endpoint

`PUT /api/users/{id}`

## Access

| | |
|---|---|
| Account token | Not accepted. Use a browser session or a personal access token. |
| Permission | `UserEdit` |

## Path Parameters

| Parameter | Type | Required | Description |
|---|---|---|---|
| `id` | guid | Yes | The id of the user. Must equal `id` in the body. |

## Request Body

| Field | Type | Required | Description |
|---|---|---|---|
| `id` | guid | Yes | The id of the user. Must equal the id in the path. |
| `displayName` | string | Yes | The display name. |
| `email` | string | No | The new email address. It also becomes the login name. |
| `logo` | string | No | The logo image as a base64 string. If omitted, the existing logo is removed. |
| `description` | string | No | A description of the user. |
| `twoFactorEnabled` | boolean | Yes | Send `true`. |
| `ecGridApiKey` | string | No | The ECGrid API key. |
| `assignedGroupIds` | array | No | The ids of the groups to assign. Replaces the current groups. |
| `contractId` | string | No | Billing contract id. Only saved for host accounts. |
| `mailboxId` | string | No | Billing mailbox id. Only saved for host accounts. |
| `networkId` | string | No | Billing network id. Only saved for host accounts. |
| `catalogId` | string | No | Billing catalog id. Only saved for host accounts. |
| `amountPerAdditionalConnector` | number | No | Zero or more. Only saved for host accounts. |
| `amountPerSubAccount` | number | No | Zero or more. Only saved for host accounts. |
| `documentCountType` | string | No | `Monthly` (default) or `Yearly`. Only saved for host accounts. |
| `numberOfDocuments` | integer | No | Zero or more. Only saved for host accounts. |
| `overageAmountPerDocument` | number | No | Zero or more. Only saved for host accounts. |
| `counterDate` | date-time | No | Only saved for host accounts. |
| `companyName` | string | No | Contact company name. Only saved for host accounts. |
| `companyAddress` | string | No | Only saved for host accounts. |
| `contactName` | string | No | Only saved for host accounts. |
| `contactEmail` | string | No | Only saved for host accounts. |
| `ecGridAccessCodeId` | guid | No | Only saved for host accounts. |

```json
{
  "id": "9d8c7b6a-5f4e-4d3c-2b1a-0f9e8d7c6b5a",
  "displayName": "Jane Doe",
  "email": "jane@example.com",
  "twoFactorEnabled": true,
  "assignedGroupIds": []
}
```

## Response

`204 No Content` when the user is updated.

## Errors

| Status | When |
|---|---|
| `400` | The id in the path and body differ, `displayName` is empty, a billing amount is negative, or the email is not accepted. |
| `403` | The user is not one the authenticated caller may manage. |
| `404` | The user does not exist. |

Authentication and permission errors are listed in the [overview](../overview.md#errors).

## Code Examples

### cURL

```bash
curl -X PUT "https://{host}/api/users/{id}" \
  -H "Authorization: Bearer {token}" \
  -H "Content-Type: application/json" \
  -d '{"id": "9d8c7b6a-5f4e-4d3c-2b1a-0f9e8d7c6b5a", "displayName": "Jane Doe", "email": "jane@example.com", "twoFactorEnabled": true, "assignedGroupIds": []}'
```

### C#

```csharp
using var client = new HttpClient { BaseAddress = new Uri("https://{host}") };
client.DefaultRequestHeaders.Authorization = new AuthenticationHeaderValue("Bearer", token);

var response = await client.PutAsJsonAsync($"/api/users/{id}", new { id = "9d8c7b6a-5f4e-4d3c-2b1a-0f9e8d7c6b5a", displayName = "Jane Doe", email = "jane@example.com", twoFactorEnabled = true, assignedGroupIds = new object[0] });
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
      "id": "9d8c7b6a-5f4e-4d3c-2b1a-0f9e8d7c6b5a",
      "displayName": "Jane Doe",
      "email": "jane@example.com",
      "twoFactorEnabled": true,
      "assignedGroupIds": []
    }
    """;

HttpClient client = HttpClient.newHttpClient();
HttpRequest request = HttpRequest.newBuilder(URI.create("https://{host}/api/users/{id}"))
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
const response = await fetch("https://{host}/api/users/{id}", {
  method: "PUT",
  headers: {
    Authorization: "Bearer {token}",
    "Content-Type": "application/json",
  },
  body: JSON.stringify({
    id: "9d8c7b6a-5f4e-4d3c-2b1a-0f9e8d7c6b5a",
    displayName: "Jane Doe",
    email: "jane@example.com",
    twoFactorEnabled: true,
    assignedGroupIds: [],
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
    "https://{host}/api/users/{id}",
    headers={"Authorization": "Bearer {token}"},
    json={
        "id": "9d8c7b6a-5f4e-4d3c-2b1a-0f9e8d7c6b5a",
        "displayName": "Jane Doe",
        "email": "jane@example.com",
        "twoFactorEnabled": True,
        "assignedGroupIds": [],
    },
)
response.raise_for_status()
print(response.status_code)
```

## See Also

- [Get User](get-user.md)
- [Create User](create-user.md)
- [Set User Password](update-password.md)
- [API Overview](../overview.md)
