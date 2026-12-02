---
title: "Get Document Details by External ID"
---
{/* AI Attribution — Loren Data AI Use Policy §8.2 | Tool: Claude Code (Anthropic) | 2026-11-20: Add Simplify API reference page - NguyenLeVy13 */}

# Get Document Details by External ID

Returns the documents sent by the authenticated caller's account with the given external ID, with the status, extracted values and error details of each. Documents that belong to a flow run are grouped by run; set `includeSystemSteps` to true to include system steps. Returns 404 if none match.

## Endpoint

`GET /api/docs/details`

## Access

| | |
|---|---|
| Account token | `read`: needs the `simplify:read` scope |
| Permission | `DocumentRead` |

## Query Parameters

| Parameter | Type | Required | Description |
|---|---|---|---|
| `externalId` | string | Yes | The external id of the document. |

## Response

`200 OK` with the details. `flowInstanceDetails` is filled when at least one matching document went through a flow; otherwise `documentDetails` is filled.

```json
{
  "flowInstanceDetails": [
    {
      "flow": "Shopify orders to NetSuite",
      "status": "Completed",
      "isDeleted": false,
      "internalTesting": false,
      "documents": [
        {
          "id": "7d1c5e90-2b3a-4f6d-8a7e-9c0b1d2e3f4a",
          "internalTesting": false,
          "externalId": "PO-10045",
          "status": "Completed",
          "action": "Pull Orders",
          "extractedValues": [],
          "docTypeName": "Purchase Order",
          "createdOn": "2026-10-28T14:05:12Z"
        }
      ],
      "extractedValues": [{ "qualifier": "PO", "value": "PO-10045" }],
      "createdOn": "2026-10-28T14:05:10Z"
    }
  ]
}
```

| Field | Type | Description |
|---|---|---|
| `flowInstanceDetails` | array | The flow runs the documents went through, newest first. |
| `flowInstanceDetails[].flow` | string | The flow name. |
| `flowInstanceDetails[].status` | string | The flow run status: `Pending`, `Failed`, `FailureResolved`, `Completed` or `PartialSuccess`. |
| `flowInstanceDetails[].isDeleted` | boolean | Whether the flow run was deleted. |
| `flowInstanceDetails[].internalTesting` | boolean | Whether the run was an internal test. |
| `flowInstanceDetails[].documents` | array | The documents of the run, oldest first, without internal processing steps. |
| `flowInstanceDetails[].extractedValues` | array | Values extracted from the documents, each with `qualifier` and `value`. |
| `flowInstanceDetails[].createdOn` | date-time | When the run started. |
| `documentDetails` | array | The matching documents, when none of them has a flow run. |
| `documents[].id` | guid | The document id. The same fields are used in `flowInstanceDetails[].documents` and `documentDetails`. |
| `documents[].internalTesting` | boolean | Whether the document is an internal test. |
| `documents[].externalId` | string | The external id. |
| `documents[].status` | string | The document status, such as `Pending`, `Rejected`, `Accepted`, `Completed` or `Failed`. |
| `documents[].integrationStatus` | string | The status reported by the receiving system, if any. |
| `documents[].action` | string | A readable name of the action that produced the document. |
| `documents[].extractedValues` | array | Values extracted from a rejected document, each with `qualifier` and `value`. |
| `documents[].error` | string | The error, when processing failed. |
| `documents[].docTypeName` | string | The document type name. |
| `documents[].createdOn` | date-time | When the document was created. |

## Errors

| Status | When |
|---|---|
| `404` | No document of the caller's account has this external id. |

Authentication and permission errors are listed in the [overview](../overview.md#errors).

## Code Examples

### cURL

```bash
curl "https://{host}/api/docs/details?externalId=PO-10045" \
  -H "Authorization: Bearer {token}"
```

### C#

```csharp
using var client = new HttpClient { BaseAddress = new Uri("https://{host}") };
client.DefaultRequestHeaders.Authorization = new AuthenticationHeaderValue("Bearer", token);

var response = await client.GetAsync("/api/docs/details?externalId=PO-10045");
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
HttpRequest request = HttpRequest.newBuilder(URI.create("https://{host}/api/docs/details?externalId=PO-10045"))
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
const response = await fetch("https://{host}/api/docs/details?externalId=PO-10045", {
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
    "https://{host}/api/docs/details?externalId=PO-10045",
    headers={"Authorization": "Bearer {token}"},
)
response.raise_for_status()
print(response.text)
```

## See Also

- [Upload a Document](upload-document.md)
- [Get a Document's Error](get-document-error.md)
- [API Overview](../overview.md)
