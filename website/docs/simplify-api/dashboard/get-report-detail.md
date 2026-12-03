---
title: "List Dashboard Report Documents"
---
{/* AI Attribution — Loren Data AI Use Policy §8.2 | Tool: Claude Code (Anthropic) | 2026-11-20: Add Simplify API reference page - NguyenLeVy13 */}

# List Dashboard Report Documents

Returns all documents behind a dashboard report visible to the authenticated caller, in a single response, for the `reportType` and period given. Each item shows its flow, partner, integration and status. Returns 400 for an unsupported report type.

## Endpoint

`GET /api/dashboard/reports/detail`

## Access

| | |
|---|---|
| Account token | `read`: needs the `simplify:read` scope |

## Query Parameters

| Parameter | Type | Required | Description |
|---|---|---|---|
| `userId` | guid | No | Run the report for another user instead of the authenticated caller. Only allowed if the caller may act on that user's behalf. |
| `partnerId` | guid | No | Only include documents of this trading partner. |
| `period` | string | No | The reporting period: `OneDay` (last 24 hours), `ThreeDays`, `OneWeek`, `CurrentMonth`, `PreviousMonth` or `DateRange`. When omitted, the report covers today. |
| `reportType` | string | Yes | Which documents to include: `UnAcknowledged`, `Pending`, `InboundFailed`, `OutboundFailed`, `Completed`, `HasPartner`, `HasIntegration`, `TotalKCs` or `NoTransformationKCs`. Any other value is rejected with `400`. |
| `date` | string | No | A single day, such as `2026-10-29`. When set, only documents of that day are included and the period is not used. |
| `integrationId` | string | No | Only include documents that went through this integration, such as `shopify`. Empty or `all` means no filter. |
| `from` | string | No | First day of the range when `period` is `DateRange`, such as `2026-10-01`. Required in that case. |
| `to` | string | No | Last day of the range, included, when `period` is `DateRange`. When omitted, the range ends now. |

## Response

`200 OK` with an array of documents.

```json
[
  {
    "flowInstanceId": "3f2b8c1e-7a4d-4e5b-9c10-2d6e8f0a1b34",
    "docTypeName": "Purchase Order",
    "sender": "Acme Retail",
    "partner": "Northwind Traders",
    "flowName": "Shopify orders to NetSuite",
    "integration": "shopify",
    "createdOn": "2026-10-28T14:05:12Z",
    "flowInstanceStatus": "Completed",
    "identifiers": [
      { "id": 1201, "qualifier": "PO", "value": "PO-10045", "docTypeId": "a1b2c3d4-0000-4000-8000-1234567890ab" }
    ],
    "fileSize": 2048
  }
]
```

| Field | Type | Description |
|---|---|---|
| `flowInstanceId` | guid | The flow run the document belongs to. |
| `docTypeName` | string | The document type name. |
| `sender` | string | The display name of the account that sent the document. |
| `partner` | string | The trading partner, if any. |
| `flowName` | string | The name of the flow. |
| `integration` | string | The integration of the flow step, such as `shopify`. |
| `integrationStatus` | string | The EDI acknowledgement status code, such as `A`, `R` or `EX` (expecting acknowledgement). Empty for non-EDI documents. |
| `createdOn` | date-time | When the document was created. |
| `flowInstanceStatus` | string | The status of the flow run: `Pending`, `Failed`, `FailureResolved`, `Completed` or `PartialSuccess`. |
| `identifiers` | array | Values extracted from the document, such as an order number. |
| `identifiers[].id` | integer | The id of the extracted value. |
| `identifiers[].qualifier` | string | The kind of value, such as `PO`. |
| `identifiers[].value` | string | The extracted value. |
| `identifiers[].docTypeId` | guid | The document type the value belongs to. |
| `fileSize` | integer | The size of the document content. |

## Errors

| Status | When |
|---|---|
| `400` | The report type is not supported. Use one of the values listed for `reportType`. |
| `403` | A `userId` is given and that user does not exist or the caller may not act on that user's behalf. |

Authentication and permission errors are listed in the [overview](../overview.md#errors).

## Code Examples

### cURL

```bash
curl "https://{host}/api/dashboard/reports/detail?reportType=Completed&period=OneWeek" \
  -H "Authorization: Bearer {token}"
```

### C#

```csharp
using var client = new HttpClient { BaseAddress = new Uri("https://{host}") };
client.DefaultRequestHeaders.Authorization = new AuthenticationHeaderValue("Bearer", token);

var response = await client.GetAsync("/api/dashboard/reports/detail?reportType=Completed&period=OneWeek");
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
HttpRequest request = HttpRequest.newBuilder(URI.create("https://{host}/api/dashboard/reports/detail?reportType=Completed&period=OneWeek"))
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
const response = await fetch("https://{host}/api/dashboard/reports/detail?reportType=Completed&period=OneWeek", {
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
    "https://{host}/api/dashboard/reports/detail?reportType=Completed&period=OneWeek",
    headers={"Authorization": "Bearer {token}"},
)
response.raise_for_status()
print(response.text)
```

## See Also

- [Get a Report's Documents with Filtering and Pagination](get-report-grid.md)
- [Download Dashboard Report Documents](download-report.md)
- [API Overview](../overview.md)
