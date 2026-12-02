---
title: "Search ECGrid Documents"
---
{/* AI Attribution — Loren Data AI Use Policy §8.2 | Tool: Claude Code (Anthropic) | 2026-11-20: Add Simplify API reference page - NguyenLeVy13 */}

# Search ECGrid Documents

Returns interchanges or parcels from the authenticated caller's ECGrid mailbox for a date range and direction, each linked to the matching Simplify flow instance when one exists. Returns 400 if the caller has no ECGrid API key.

## Endpoint

`GET /api/ecgrid-search/docs`

## Access

| | |
|---|---|
| Account token | `read`: needs the `simplify:read` scope |

## Query Parameters

| Parameter | Type | Required | Description |
|---|---|---|---|
| `networkId` | string | Yes | ECGrid network id to search. |
| `mailboxId` | string | Yes | ECGrid mailbox id to search. |
| `direction` | string | Yes | `Inbound` or `Outbound`. |
| `type` | string | Yes | `Interchange` or `Parcel`. |
| `startDate` | date-time | Yes | Start of the range (only the date part is used). |
| `endDate` | date-time | Yes | End of the range (only the date part is used). |
| `icn` | string | No | Interchange control number to search for (for `Parcel`, the mailbag control id). |

## Response

`200 OK` with the matching documents. Parcel searches return at most 10,000 records.

```json
{
  "isOverTransactionLimit": false,
  "ecGridTransactions": [
    {
      "id": "123456789",
      "processDate": "2026-10-20T14:05:00",
      "from": "Example Network (ZZ:ACMEBUYER)",
      "to": "Example Network (ZZ:ACMESELLER)",
      "status": "Delivered",
      "statusMsg": "Delivered to mailbox",
      "flowInstanceId": "7a3e5c10-2b9d-4f6a-8c41-d0e7a1b25f93",
      "standard": "X12",
      "icn": "000000123",
      "docType": "850"
    }
  ]
}
```

| Field | Type | Description |
|---|---|---|
| `isOverTransactionLimit` | boolean | True when a parcel search matched more than 10,000 records, so the list is cut. |
| `ecGridTransactions` | array | The documents found. |
| `ecGridTransactions[].id` | string | ECGrid interchange or parcel id. |
| `ecGridTransactions[].processDate` | date-time | When ECGrid processed it. |
| `ecGridTransactions[].from` | string | Sender as `network (qualifier:id)`. |
| `ecGridTransactions[].to` | string | Receiver as `network (qualifier:id)`. |
| `ecGridTransactions[].status` | string | ECGrid status code. |
| `ecGridTransactions[].statusMsg` | string | ECGrid status message. |
| `ecGridTransactions[].flowInstanceId` | guid | Matching flow instance in Simplify, when found. |
| `ecGridTransactions[].standard` | string | EDI standard. |
| `ecGridTransactions[].icn` | string | Interchange control number. |
| `ecGridTransactions[].docType` | string | Document type. |

## Errors

| Status | When |
|---|---|
| `400` | The authenticated caller has no ECGrid API key. |

Authentication and permission errors are listed in the [overview](../overview.md#errors).

## Code Examples

### cURL

```bash
curl "https://{host}/api/ecgrid-search/docs?networkId={networkId}&mailboxId={mailboxId}&direction=Inbound&type=Interchange&startDate=2026-10-01&endDate=2026-10-29" \
  -H "Authorization: Bearer {token}"
```

### C#

```csharp
using var client = new HttpClient { BaseAddress = new Uri("https://{host}") };
client.DefaultRequestHeaders.Authorization = new AuthenticationHeaderValue("Bearer", token);

var response = await client.GetAsync(
    $"/api/ecgrid-search/docs?networkId={networkId}&mailboxId={mailboxId}&direction=Inbound&type=Interchange&startDate=2026-10-01&endDate=2026-10-29");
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
HttpRequest request = HttpRequest.newBuilder(URI.create("https://{host}/api/ecgrid-search/docs?networkId={networkId}&mailboxId={mailboxId}&direction=Inbound&type=Interchange&startDate=2026-10-01&endDate=2026-10-29"))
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
const response = await fetch("https://{host}/api/ecgrid-search/docs?networkId={networkId}&mailboxId={mailboxId}&direction=Inbound&type=Interchange&startDate=2026-10-01&endDate=2026-10-29", {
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
    "https://{host}/api/ecgrid-search/docs?networkId={networkId}&mailboxId={mailboxId}&direction=Inbound&type=Interchange&startDate=2026-10-01&endDate=2026-10-29",
    headers={"Authorization": "Bearer {token}"},
)
response.raise_for_status()
print(response.text)
```

## See Also

- [Get ECGrid Account Info](get-ec-grid-user-info.md)
- [API Overview](../overview.md)
