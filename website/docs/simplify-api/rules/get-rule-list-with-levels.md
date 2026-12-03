---
title: "List Rules by Level"
---
{/* AI Attribution — Loren Data AI Use Policy §8.2 | Tool: Claude Code (Anthropic) | 2026-11-20: Add Simplify API reference page - NguyenLeVy13 */}

# List Rules by Level

Returns all rules of a document type that apply to the authenticated caller, grouped by field path and then by the level that owns each rule (global, reseller, partner, customer or custom partner), in a single response.

## Endpoint

`GET /api/rules/list-levels`

## Access

| | |
|---|---|
| Account token | `read`: needs the `simplify:read` scope |
| Permission | `RuleRead` |

## Query Parameters

| Parameter | Type | Required | Description |
|---|---|---|---|
| `docTypeId` | guid | Yes | The document type. |

## Response

`200 OK` with an object keyed by field path. Each value is an object keyed by level holding an array of rules. Levels are `Global`, `Reseller`, `Customer`, `Partner` and `CustomPartner`.

```json
{
  "/Order/Header/PONumber": {
    "Global": [
      {
        "id": "a1b2c3d4-e5f6-4a7b-8c9d-0e1f2a3b4c5d",
        "xpath": "/Order/Header/PONumber",
        "ruleType": "Mandatory",
        "required": true,
        "docTypeId": "5b7e1c3a-2f4d-4a68-8c90-1d2e3f4a5b6c",
        "description": "Mandatory",
        "isOwner": false
      }
    ]
  }
}
```

| Field | Type | Description |
|---|---|---|
| `{xpath}.{level}[].id` | guid | The rule id. |
| `{xpath}.{level}[].xpath` | string | The field path. |
| `{xpath}.{level}[].ruleType` | string | The rule type, such as `Mandatory` or `HardCode`. |
| `{xpath}.{level}[].ruleValue` | string | The rule value, when set. |
| `{xpath}.{level}[].required` | boolean | Whether the rule is required. |
| `{xpath}.{level}[].docTypeId` | guid | The document type. |
| `{xpath}.{level}[].partnerId` | guid | The trading partner, when set. |
| `{xpath}.{level}[].businessNote` | string | The note, when set. |
| `{xpath}.{level}[].description` | string | A readable name of the rule type. |
| `{xpath}.{level}[].isOwner` | boolean | Whether the rule belongs to the authenticated caller's account. |
| `{xpath}.{level}[].roleId` | guid | The role of the owning account. |
| `{xpath}.{level}[].createdBy` | guid | The account that owns the rule. |
| `{xpath}.{level}[].mapLinkId` | integer | The cloned map link the rule belongs to, when set. |

## Errors

| Status | When |
|---|---|
| `400` | `docTypeId` is empty, or the level of a rule cannot be determined. |

Authentication and permission errors are listed in the [overview](../overview.md#errors).

## Code Examples

### cURL

```bash
curl "https://{host}/api/rules/list-levels?docTypeId=5b7e1c3a-2f4d-4a68-8c90-1d2e3f4a5b6c" \
  -H "Authorization: Bearer {token}"
```

### C#

```csharp
using var client = new HttpClient { BaseAddress = new Uri("https://{host}") };
client.DefaultRequestHeaders.Authorization = new AuthenticationHeaderValue("Bearer", token);

var response = await client.GetAsync($"/api/rules/list-levels?docTypeId={docTypeId}");
response.EnsureSuccessStatusCode();
var rules = await response.Content.ReadAsStringAsync();
```

### Java

```java
import java.net.URI;
import java.net.http.HttpClient;
import java.net.http.HttpRequest;
import java.net.http.HttpResponse;

HttpClient client = HttpClient.newHttpClient();
HttpRequest request = HttpRequest.newBuilder(URI.create("https://{host}/api/rules/list-levels?docTypeId=5b7e1c3a-2f4d-4a68-8c90-1d2e3f4a5b6c"))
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
const response = await fetch("https://{host}/api/rules/list-levels?docTypeId=5b7e1c3a-2f4d-4a68-8c90-1d2e3f4a5b6c", {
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
    "https://{host}/api/rules/list-levels?docTypeId=5b7e1c3a-2f4d-4a68-8c90-1d2e3f4a5b6c",
    headers={"Authorization": "Bearer {token}"},
)
response.raise_for_status()
print(response.text)
```

## See Also

- [List Rules of a Document Type](get-rule-list.md)
- [Update a Rule](update-rule.md)
- [API Overview](../overview.md)
