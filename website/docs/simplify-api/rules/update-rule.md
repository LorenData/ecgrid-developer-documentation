---
title: "Update a Rule"
---
{/* AI Attribution — Loren Data AI Use Policy §8.2 | Tool: Claude Code (Anthropic) | 2026-11-20: Add Simplify API reference page - NguyenLeVy13 */}

# Update a Rule

Updates the type, value, required flag and business note of a rule owned by the authenticated caller's account. The id in the path must match the id in the body. Returns 404 if the rule belongs to another account.

## Endpoint

`PUT /api/rules/{id}`

## Access

| | |
|---|---|
| Account token | `write`: needs the `simplify:read` and `simplify:write` scopes |
| Permission | `RuleEdit` |

## Path Parameters

| Parameter | Type | Required | Description |
|---|---|---|---|
| `id` | guid | Yes | The id of the rule. Must match `id` in the body. |

## Request Body

| Field | Type | Required | Description |
|---|---|---|---|
| `id` | guid | Yes | The id of the rule. Must match the path. |
| `ruleType` | string | No | The rule type, such as `Mandatory`, `HardCode` or `LookupTable`. |
| `ruleValue` | string | No | The value the rule type needs. It is checked against the rule type. |
| `required` | boolean | No | Whether the rule is required. |
| `businessNote` | string | No | Free-text note. |
| `xpath` | string | No | Only used to check `ruleValue` for the `DuplicateIdentifier` type. The rule's own path is not changed. |
| `docTypeId` | guid | No | Only used to check `ruleValue` for the `DuplicateIdentifier` type. The rule's own document type is not changed. |

```json
{
  "id": "a1b2c3d4-e5f6-4a7b-8c9d-0e1f2a3b4c5d",
  "ruleType": "HardCode",
  "ruleValue": "ACME",
  "required": true,
  "businessNote": "Always ACME."
}
```

## Response

`204 No Content` when the rule is updated.

## Errors

| Status | When |
|---|---|
| `400` | The `id` in the path and body differ, or `ruleValue` is not in the correct format for the rule type. |
| `404` | The rule does not exist or belongs to another account. |

Authentication and permission errors are listed in the [overview](../overview.md#errors).

## Code Examples

### cURL

```bash
curl -X PUT "https://{host}/api/rules/{id}" \
  -H "Authorization: Bearer {token}" \
  -H "Content-Type: application/json" \
  -d '{"id":"a1b2c3d4-e5f6-4a7b-8c9d-0e1f2a3b4c5d","ruleType":"HardCode","ruleValue":"ACME","required":true}'
```

### C#

```csharp
using var client = new HttpClient { BaseAddress = new Uri("https://{host}") };
client.DefaultRequestHeaders.Authorization = new AuthenticationHeaderValue("Bearer", token);

var response = await client.PutAsJsonAsync($"/api/rules/{ruleId}", new
{
    id = ruleId,
    ruleType = "HardCode",
    ruleValue = "ACME",
    required = true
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
      "id": "a1b2c3d4-e5f6-4a7b-8c9d-0e1f2a3b4c5d",
      "ruleType": "HardCode",
      "ruleValue": "ACME",
      "required": true
    }
    """;

HttpClient client = HttpClient.newHttpClient();
HttpRequest request = HttpRequest.newBuilder(URI.create("https://{host}/api/rules/{id}"))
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
const response = await fetch("https://{host}/api/rules/{id}", {
  method: "PUT",
  headers: {
    Authorization: "Bearer {token}",
    "Content-Type": "application/json",
  },
  body: JSON.stringify({
    id: "a1b2c3d4-e5f6-4a7b-8c9d-0e1f2a3b4c5d",
    ruleType: "HardCode",
    ruleValue: "ACME",
    required: true,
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
    "https://{host}/api/rules/{id}",
    headers={"Authorization": "Bearer {token}"},
    json={
        "id": "a1b2c3d4-e5f6-4a7b-8c9d-0e1f2a3b4c5d",
        "ruleType": "HardCode",
        "ruleValue": "ACME",
        "required": True,
    },
)
response.raise_for_status()
print(response.status_code)
```

## See Also

- [Create a Rule](create-rule.md)
- [Delete a Rule](delete-rule.md)
- [API Overview](../overview.md)
