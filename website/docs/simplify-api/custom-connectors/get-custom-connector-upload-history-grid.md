---
title: "Get Custom Connector Uploads with Filtering and Pagination"
---
{/* AI Attribution — Loren Data AI Use Policy §8.2 | Tool: Claude Code (Anthropic) | 2026-11-20: Add Simplify API reference page - NguyenLeVy13 */}

# Get Custom Connector Uploads with Filtering and Pagination

Returns a paginated list of custom connector upload attempts made by the authenticated caller's account, with outcome, warnings, errors and uploader. Newest first unless another sort is given. Supports filtering and sorting by the fields of the result.

## Endpoint

`POST /api/custom-connectors/grid`

## Access

| | |
|---|---|
| Account token | `read`: needs the `simplify:read` scope |
| Permission | `CustomConnectorRead` |

## Request Body

| Field | Type | Required | Description |
|---|---|---|---|
| `page` | integer | No | Page number, starting at 1. See [Pagination](../overview.md#pagination). |
| `pageSize` | integer | No | Rows per page. Default 50, maximum 100. |
| `orders[]` | array | No | Sort order. Each entry has `id` (a response field name) and `desc` (`true` for descending). |
| `filters[]` | array | No | Filters. Each entry has `id` (a response field name) and `values[]`. |

```json
{
  "page": 1,
  "pageSize": 50,
  "orders": [
    {
      "id": "CreatedOn",
      "desc": true
    }
  ],
  "filters": []
}
```

## Response

`200 OK` with one page of upload attempts. The `meta` object is described in the [overview](../overview.md#pagination).

```json
{
  "items": [
    {
      "id": "1b2c3d4e-5f60-4a7b-8c9d-0e1f2a3b4c5d",
      "customConnectorId": "4e3d2c1b-0a9f-4e8d-8c7b-6a5f4e3d2c1b",
      "alias": "acme-erp",
      "name": "Acme ERP",
      "description": "Sends orders to Acme ERP.",
      "semVer": "1.0.0",
      "packageFileName": "AcmeErp.zip",
      "outcome": "Succeeded",
      "durationMs": 4200,
      "uploadedOn": "2026-10-20T09:15:00Z",
      "uploadedByName": "Jane Smith",
      "errors": [],
      "warnings": []
    }
  ],
  "meta": {}
}
```

| Field | Type | Description |
|---|---|---|
| `items[].id` | guid | The attempt id. |
| `items[].customConnectorId` | guid | The connector id. Omitted when the connector no longer exists. |
| `items[].alias` | string | The connector alias. |
| `items[].name` | string | The connector name. |
| `items[].description` | string | The connector description. |
| `items[].semVer` | string | The version that was uploaded. |
| `items[].packageFileName` | string | The uploaded file name. |
| `items[].outcome` | string | `Succeeded`, `SucceededWithWarnings` or `Failed`. |
| `items[].durationMs` | integer | How long the build took, in milliseconds. |
| `items[].uploadedOn` | date-time | When the package was uploaded. |
| `items[].uploadedByName` | string | The name of the user who uploaded it. |
| `items[].errors[]` | array | Why the build failed. Each entry has `code`, `affectedComponent` and `message`. |
| `items[].warnings[]` | array | Build warnings, with the same fields as errors. |

## Errors

Authentication and permission errors are listed in the [overview](../overview.md#errors).

## Code Examples

### cURL

```bash
curl -X POST "https://{host}/api/custom-connectors/grid" \
  -H "Authorization: Bearer {token}" \
  -H "Content-Type: application/json" \
  -d '{
    "page": 1,
    "pageSize": 50,
    "orders": [
      {
        "id": "CreatedOn",
        "desc": true
      }
    ],
    "filters": []
  }'
```

### C#

```csharp
using var client = new HttpClient { BaseAddress = new Uri("https://{host}") };
client.DefaultRequestHeaders.Authorization = new AuthenticationHeaderValue("Bearer", token);

var response = await client.PostAsJsonAsync($"/api/custom-connectors/grid", new
{
    page = 1,
    pageSize = 50,
    orders = new[]
    {
        new
        {
            id = "CreatedOn",
            desc = true
        }
    },
    filters = new object[] { }
});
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
          "id": "CreatedOn",
          "desc": true
        }
      ],
      "filters": []
    }
    """;

HttpClient client = HttpClient.newHttpClient();
HttpRequest request = HttpRequest.newBuilder(URI.create("https://{host}/api/custom-connectors/grid"))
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
const response = await fetch("https://{host}/api/custom-connectors/grid", {
  method: "POST",
  headers: {
    Authorization: "Bearer {token}",
    "Content-Type": "application/json",
  },
  body: JSON.stringify({
    page: 1,
    pageSize: 50,
    orders: [{ id: "CreatedOn", desc: true }],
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
    "https://{host}/api/custom-connectors/grid",
    headers={"Authorization": "Bearer {token}"},
    json={
        "page": 1,
        "pageSize": 50,
        "orders": [{"id": "CreatedOn", "desc": True}],
        "filters": [],
    },
)
response.raise_for_status()
print(response.text)
```

## See Also

- [Create a Custom Connector](add-custom-connector.md)
- [List Failed Custom Connector Uploads](get-custom-connector-failed-build-attempts.md)
- [API Overview](../overview.md)
