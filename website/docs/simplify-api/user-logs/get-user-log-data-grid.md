---
title: "Get User Log Entries with Filtering and Pagination"
---
{/* AI Attribution — Loren Data AI Use Policy §8.2 | Tool: Claude Code (Anthropic) | 2026-11-20: Add Simplify API reference page - NguyenLeVy13 */}

# Get User Log Entries with Filtering and Pagination

Returns a paginated list of user activity log entries visible to the authenticated caller. Supports filtering and sorting by the fields of the result.

## Endpoint

`POST /api/user-logs/grid`

## Access

| | |
|---|---|
| Account token | `read`: needs the `simplify:read` scope |
| Permission | `UserLogRead` |

## Request Body

| Field | Type | Required | Description |
|---|---|---|---|
| `page` | integer | No | The 1-based page number. Default `1`. |
| `pageSize` | integer | No | Items per page. Default `10`. |
| `orders` | array | No | Sorting. Only the first entry is used. Each entry has `id` (a field of the response items) and `desc`. |
| `filters` | array | No | Filters. Each entry has `id` (a field of the response items) and `values`. `createdOn` takes two values, the start and the end of a date range in ISO 8601 UTC; either may be left out. Other filters match the listed values exactly. See [Pagination](../overview.md#pagination). |

```json
{
  "page": 1,
  "pageSize": 10,
  "orders": [
    {
      "id": "createdOn",
      "desc": true
    }
  ],
  "filters": [
    {
      "id": "source",
      "values": [
        "PAT"
      ]
    }
  ]
}
```

## Response

`200 OK` with a page of log entries. The entries are in `items`; `meta` describes the page.

```json
{
  "items": [
    {
      "id": "0b6f4a52-3c1e-4d0a-9a51-6a3f2c9d7e10",
      "creator": "Jane Doe",
      "route": "flows",
      "action": "ToggleFlow",
      "createdOn": "2026-10-28T14:05:11Z",
      "hasRelatedEntities": true,
      "enabledAfterToggle": true,
      "toggleStateKind": "enabled",
      "source": "Web",
      "responseStatus": 204
    }
  ],
  "meta": {}
}
```

| Field | Type | Description |
|---|---|---|
| `items[].id` | guid | The log entry id. |
| `items[].creator` | string | The user who performed the action. |
| `items[].impersonator` | string | The user who acted on behalf of the creator, if any. |
| `items[].route` | string | The area of the platform the action belongs to. |
| `items[].action` | string | The name of the action. |
| `items[].createdOn` | date-time | When the action happened. |
| `items[].requestLogInfo` | object | Details of the HTTP request: `clientIp`, `requestMethod`, `requestPath`, `requestScheme`, `requestHost`, `requestBody`, `requestContentType`, `requestQuery`, `responseCode` and `responseBody`. |
| `items[].logInfo` | string | Extra information recorded with the action. |
| `items[].hasRelatedEntities` | boolean | Whether [Get Entities Related to a Log Entry](get-user-log-related-entities.md) can be looked up for this entry. |
| `items[].enabledAfterToggle` | boolean | For toggle actions, whether the item is enabled after the action. |
| `items[].toggleStateKind` | string | What the toggle switched, such as `enabled` or `internalTesting`. |
| `items[].source` | string | How the request was authenticated: `Web`, `PAT`, `Api` or `Idp`. |
| `items[].tokenName` | string | The name of the personal access token. Only for `PAT` entries. |
| `items[].scopeType` | string | `FullAccess` or `Custom`. Only for `PAT` entries. |
| `items[].scopes` | array | The scopes of the token. Empty for full access tokens. |
| `items[].mapId` | guid | The map involved, if any. |
| `items[].responseStatus` | integer | The HTTP status the request returned. |
| `items[].requestDetail` | string | The recorded request inputs, as JSON. |
| `items[].clientId` | string | The app the user approved. Only for `Idp` entries. |
| `items[].actor` | string | The service that called on behalf of the user. Only for `Idp` entries. |
| `meta` | object | Paging information. See [Pagination](../overview.md#pagination). |

## Errors

| Status | When |
|---|---|
| `400` | The authenticated caller is banned. |

Authentication and permission errors are listed in the [overview](../overview.md#errors).

## Code Examples

### cURL

```bash
curl -X POST "https://{host}/api/user-logs/grid" \
  -H "Authorization: Bearer {token}" \
  -H "Content-Type: application/json" \
  -d '{"page": 1, "pageSize": 10, "orders": [{"id": "createdOn", "desc": true}], "filters": [{"id": "source", "values": ["PAT"]}]}'
```

### C#

```csharp
using var client = new HttpClient { BaseAddress = new Uri("https://{host}") };
client.DefaultRequestHeaders.Authorization = new AuthenticationHeaderValue("Bearer", token);

var response = await client.PostAsJsonAsync("/api/user-logs/grid", new { page = 1, pageSize = 10, orders = new[] { new { id = "createdOn", desc = true } }, filters = new[] { new { id = "source", values = new[] { "PAT" } } } });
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
      "pageSize": 10,
      "orders": [
        {
          "id": "createdOn",
          "desc": true
        }
      ],
      "filters": [
        {
          "id": "source",
          "values": [
            "PAT"
          ]
        }
      ]
    }
    """;

HttpClient client = HttpClient.newHttpClient();
HttpRequest request = HttpRequest.newBuilder(URI.create("https://{host}/api/user-logs/grid"))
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
const response = await fetch("https://{host}/api/user-logs/grid", {
  method: "POST",
  headers: {
    Authorization: "Bearer {token}",
    "Content-Type": "application/json",
  },
  body: JSON.stringify({
    page: 1,
    pageSize: 10,
    orders: [{ id: "createdOn", desc: true }],
    filters: [{ id: "source", values: ["PAT"] }],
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
    "https://{host}/api/user-logs/grid",
    headers={"Authorization": "Bearer {token}"},
    json={
        "page": 1,
        "pageSize": 10,
        "orders": [{"id": "createdOn", "desc": True}],
        "filters": [{"id": "source", "values": ["PAT"]}],
    },
)
response.raise_for_status()
print(response.text)
```

## See Also

- [Download User Log as CSV](download-user-log.md)
- [Get User Log Filter Options](get-user-log-filter-options.md)
- [Get Entities Related to a Log Entry](get-user-log-related-entities.md)
- [API Overview](../overview.md)
