---
title: "List Rules of a Document Type"
---
{/* AI Attribution — Loren Data AI Use Policy §8.2 | Tool: Claude Code (Anthropic) | 2026-11-20: Add Simplify API reference page - NguyenLeVy13 */}

# List Rules of a Document Type

Returns all rules of a document type that apply to the authenticated caller, grouped by field path and then by the role of the rule's owner, in a single response. Pass `xpath` to limit to one field and `partnerId` to include rules specific to that trading partner.

## Endpoint

`GET /api/rules/list`

## Access

| | |
|---|---|
| Account token | `read`: needs the `simplify:read` scope |
| Permission | `RuleRead` |

## Query Parameters

| Parameter | Type | Required | Description |
|---|---|---|---|
| `docTypeId` | guid | Yes | The document type. |
| `xpath` | string | No | Return only the rules of this field path. |
| `partnerId` | guid | No | Also return rules specific to this trading partner. |

## Response

`200 OK` with an object keyed by field path. Each value is an object keyed by role (`Host`, `Reseller`, `Customer` or `Partner`) holding the rule.

```json
{
  "/Order/Header/PONumber": {
    "Host": {
      "id": "a1b2c3d4-e5f6-4a7b-8c9d-0e1f2a3b4c5d",
      "xpath": "/Order/Header/PONumber",
      "ruleType": "Mandatory",
      "required": true,
      "docTypeId": "5b7e1c3a-2f4d-4a68-8c90-1d2e3f4a5b6c",
      "description": "Mandatory",
      "isOwner": false
    }
  }
}
```

| Field | Type | Description |
|---|---|---|
| `{xpath}.{role}.id` | guid | The rule id. |
| `{xpath}.{role}.xpath` | string | The field path. |
| `{xpath}.{role}.ruleType` | string | The rule type, such as `Mandatory` or `HardCode`. |
| `{xpath}.{role}.ruleValue` | string | The rule value, when set. |
| `{xpath}.{role}.required` | boolean | Whether the rule is required. |
| `{xpath}.{role}.docTypeId` | guid | The document type. |
| `{xpath}.{role}.partnerId` | guid | The trading partner, when set. |
| `{xpath}.{role}.businessNote` | string | The note, when set. |
| `{xpath}.{role}.description` | string | A readable name of the rule type. |
| `{xpath}.{role}.isOwner` | boolean | Whether the rule belongs to the authenticated caller's account. |
| `{xpath}.{role}.roleId` | guid | The role of the owning account. |
| `{xpath}.{role}.createdBy` | guid | The account that owns the rule. |
| `{xpath}.{role}.mapLinkId` | integer | The cloned map link the rule belongs to, when set. |

## Errors

| Status | When |
|---|---|
| `400` | `docTypeId` is empty. |

Authentication and permission errors are listed in the [overview](../overview.md#errors).

## Code Examples

### cURL

```bash
curl "https://{host}/api/rules/list?docTypeId=5b7e1c3a-2f4d-4a68-8c90-1d2e3f4a5b6c" \
  -H "Authorization: Bearer {token}"
```

### C#

```csharp
using var client = new HttpClient { BaseAddress = new Uri("https://{host}") };
client.DefaultRequestHeaders.Authorization = new AuthenticationHeaderValue("Bearer", token);

var response = await client.GetAsync($"/api/rules/list?docTypeId={docTypeId}");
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
HttpRequest request = HttpRequest.newBuilder(URI.create("https://{host}/api/rules/list?docTypeId=5b7e1c3a-2f4d-4a68-8c90-1d2e3f4a5b6c"))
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
const response = await fetch("https://{host}/api/rules/list?docTypeId=5b7e1c3a-2f4d-4a68-8c90-1d2e3f4a5b6c", {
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
    "https://{host}/api/rules/list?docTypeId=5b7e1c3a-2f4d-4a68-8c90-1d2e3f4a5b6c",
    headers={"Authorization": "Bearer {token}"},
)
response.raise_for_status()
print(response.text)
```

## See Also

- [List Rules by Level](get-rule-list-with-levels.md)
- [Create a Rule](create-rule.md)
- [API Overview](../overview.md)
