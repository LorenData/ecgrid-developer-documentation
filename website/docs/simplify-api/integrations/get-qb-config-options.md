---
title: "List QuickBooks Account Options"
---
{/* AI Attribution — Loren Data AI Use Policy §8.2 | Tool: Claude Code (Anthropic) | 2026-11-20: Add Simplify API reference page - NguyenLeVy13 */}

# List QuickBooks Account Options

Returns the accounts of a QuickBooks connection of the authenticated caller's account, grouped as payment, asset, revenue and expense accounts, for use when configuring a flow.

## Endpoint

`GET /api/integrations/{integrationId}/connections/{connectionId}/config-options`

## Access

| | |
|---|---|
| Account token | `read`: needs the `simplify:read` scope |

## Path Parameters

| Parameter | Type | Required | Description |
|---|---|---|---|
| `integrationId` | string | Yes | The integration id of the connection, such as `quickbooks`. |
| `connectionId` | guid | Yes | The id of a QuickBooks connection of the caller's account. |

## Response

`200 OK` with the account lists.

```json
{
  "paymentAccounts": [
    {
      "id": "35",
      "name": "Checking"
    }
  ],
  "assetAccounts": [
    {
      "id": "81",
      "name": "Inventory Asset"
    }
  ],
  "revenueAccounts": [
    {
      "id": "1",
      "name": "Sales of Product Income"
    }
  ],
  "expenseAccounts": [
    {
      "id": "80",
      "name": "Cost of Goods Sold"
    }
  ]
}
```

| Field | Type | Description |
|---|---|---|
| `paymentAccounts` | array | Accounts of type Bank or Other Current Asset. |
| `assetAccounts` | array | Accounts classified as Asset. |
| `revenueAccounts` | array | Accounts classified as Revenue. |
| `expenseAccounts` | array | Accounts classified as Expense. |
| `*[].id` | string | The account id. |
| `*[].name` | string | The account name. |

## Errors

Authentication and permission errors are listed in the [overview](../overview.md#errors).

## Code Examples

### cURL

```bash
curl "https://{host}/api/integrations/{integrationId}/connections/{connectionId}/config-options" \
  -H "Authorization: Bearer {token}"
```

### C#

```csharp
using var client = new HttpClient { BaseAddress = new Uri("https://{host}") };
client.DefaultRequestHeaders.Authorization = new AuthenticationHeaderValue("Bearer", token);

var response = await client.GetAsync($"/api/integrations/{integrationId}/connections/{connectionId}/config-options");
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
HttpRequest request = HttpRequest.newBuilder(URI.create("https://{host}/api/integrations/{integrationId}/connections/{connectionId}/config-options"))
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
const response = await fetch("https://{host}/api/integrations/{integrationId}/connections/{connectionId}/config-options", {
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
    "https://{host}/api/integrations/{integrationId}/connections/{connectionId}/config-options",
    headers={"Authorization": "Bearer {token}"},
)
response.raise_for_status()
print(response.text)
```

## See Also

- [List Integrations](get-integration-list.md)
- [Get Integration](get-integration.md)
- [API Overview](../overview.md)
