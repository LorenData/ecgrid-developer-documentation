---
title: "Create a Rule"
---
{/* AI Attribution — Loren Data AI Use Policy §8.2 | Tool: Claude Code (Anthropic) | 2026-11-20: Add Simplify API reference page - NguyenLeVy13 */}

# Create a Rule

Creates a validation or transformation rule for a field of a document type, owned by the authenticated caller's account, and returns it. Pass `partnerId` to scope the rule to one trading partner. The rule value is checked against the rule type.

## Endpoint

`POST /api/rules`

## Access

| | |
|---|---|
| Account token | `write`: needs the `simplify:read` and `simplify:write` scopes |
| Permission | `RuleEdit` |

## Request Body

| Field | Type | Required | Description |
|---|---|---|---|
| `xpath` | string | Yes | The path of the field in the document structure the rule applies to. |
| `ruleType` | string | No | The rule type, such as `Mandatory`, `HardCode`, `DefaultValue` or `LookupTable`. Defaults to the first type, `Optional`. |
| `ruleValue` | string | No | The value the rule type needs, for example the text for `HardCode` or the lookup table id for `LookupTable`. Types without a value need none. |
| `required` | boolean | No | Whether the rule is required. Defaults to `false`. |
| `docTypeId` | guid | Yes | The document type the field belongs to. |
| `partnerId` | guid | No | The trading partner the rule is specific to. |
| `businessNote` | string | No | Free-text note. |
| `mapLinkId` | integer | No | The id of a cloned map link the rule belongs to. Ignored when the link is not a cloned link. |

```json
{
  "xpath": "/Order/Header/PONumber",
  "ruleType": "Mandatory",
  "required": true,
  "docTypeId": "5b7e1c3a-2f4d-4a68-8c90-1d2e3f4a5b6c",
  "businessNote": "Every order needs a PO number."
}
```

## Response

`200 OK` with the new rule.

```json
{
  "id": "a1b2c3d4-e5f6-4a7b-8c9d-0e1f2a3b4c5d",
  "xpath": "/Order/Header/PONumber",
  "ruleType": "Mandatory",
  "required": true,
  "docTypeId": "5b7e1c3a-2f4d-4a68-8c90-1d2e3f4a5b6c",
  "businessNote": "Every order needs a PO number.",
  "description": "Mandatory",
  "isOwner": true,
  "createdBy": "9d8c7b6a-5f4e-4d3c-2b1a-0f9e8d7c6b5a"
}
```

| Field | Type | Description |
|---|---|---|
| `id` | guid | The rule id. |
| `xpath` | string | The field path. |
| `ruleType` | string | The rule type. |
| `ruleValue` | string | The rule value, when set. |
| `required` | boolean | Whether the rule is required. |
| `docTypeId` | guid | The document type. |
| `partnerId` | guid | The trading partner, when set. |
| `businessNote` | string | The note, when set. |
| `description` | string | A readable name of the rule type. |
| `isOwner` | boolean | Whether the rule belongs to the authenticated caller's account. |
| `roleId` | guid | The role of the owning account. |
| `createdBy` | guid | The account that owns the rule. |
| `mapLinkId` | integer | The cloned map link the rule belongs to, when set. |

## Errors

| Status | When |
|---|---|
| `400` | `xpath` or `docTypeId` is empty, or `ruleValue` is not in the correct format for the rule type. |

Authentication and permission errors are listed in the [overview](../overview.md#errors).

## Code Examples

### cURL

```bash
curl -X POST "https://{host}/api/rules" \
  -H "Authorization: Bearer {token}" \
  -H "Content-Type: application/json" \
  -d '{"xpath":"/Order/Header/PONumber","ruleType":"Mandatory","required":true,"docTypeId":"5b7e1c3a-2f4d-4a68-8c90-1d2e3f4a5b6c"}'
```

### C#

```csharp
using var client = new HttpClient { BaseAddress = new Uri("https://{host}") };
client.DefaultRequestHeaders.Authorization = new AuthenticationHeaderValue("Bearer", token);

var response = await client.PostAsJsonAsync("/api/rules", new
{
    xpath = "/Order/Header/PONumber",
    ruleType = "Mandatory",
    required = true,
    docTypeId = docTypeId
});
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
      "xpath": "/Order/Header/PONumber",
      "ruleType": "Mandatory",
      "required": true,
      "docTypeId": "5b7e1c3a-2f4d-4a68-8c90-1d2e3f4a5b6c"
    }
    """;

HttpClient client = HttpClient.newHttpClient();
HttpRequest request = HttpRequest.newBuilder(URI.create("https://{host}/api/rules"))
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
const response = await fetch("https://{host}/api/rules", {
  method: "POST",
  headers: {
    Authorization: "Bearer {token}",
    "Content-Type": "application/json",
  },
  body: JSON.stringify({
    xpath: "/Order/Header/PONumber",
    ruleType: "Mandatory",
    required: true,
    docTypeId: "5b7e1c3a-2f4d-4a68-8c90-1d2e3f4a5b6c",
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
    "https://{host}/api/rules",
    headers={"Authorization": "Bearer {token}"},
    json={
        "xpath": "/Order/Header/PONumber",
        "ruleType": "Mandatory",
        "required": True,
        "docTypeId": "5b7e1c3a-2f4d-4a68-8c90-1d2e3f4a5b6c",
    },
)
response.raise_for_status()
print(response.text)
```

## See Also

- [List Rules of a Document Type](get-rule-list.md)
- [Update a Rule](update-rule.md)
- [Delete a Rule](delete-rule.md)
- [API Overview](../overview.md)
