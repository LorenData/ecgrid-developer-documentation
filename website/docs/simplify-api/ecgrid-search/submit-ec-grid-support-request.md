---
title: "Submit ECGrid Support Request"
---
{/* AI Attribution — Loren Data AI Use Policy §8.2 | Tool: Claude Code (Anthropic) | 2026-11-20: Add Simplify API reference page - NguyenLeVy13 */}

# Submit ECGrid Support Request

Emails a request to add or fix a trading partner on the network, sent on behalf of the authenticated caller. Available to host and reseller accounts only.

## Endpoint

`POST /api/ecgrid-search/support-request`

## Access

| | |
|---|---|
| Account token | Not accepted. Use a browser session or a personal access token. |
| Role | Host or reseller |

## Request Body

| Field | Type | Required | Description |
|---|---|---|---|
| `partnerName` | string | Yes | Trading partner name, at most 256 characters. Cannot be blank. |
| `isaQualifier` | string | No | ISA qualifier, at most 256 characters. |
| `isaId` | string | No | ISA id, at most 256 characters. |
| `vanOrNetwork` | string | No | VAN or network the partner is on, at most 256 characters. |
| `additionalNotes` | string | No | Free text, at most 4000 characters. |

```json
{
  "partnerName": "Acme Buyer Inc.",
  "isaQualifier": "ZZ",
  "isaId": "ACMEBUYER",
  "vanOrNetwork": "Example Network",
  "additionalNotes": "Please enable 850 and 810 for this partner."
}
```

## Response

`204 No Content` when the request is sent.

## Errors

| Status | When |
|---|---|
| `400` | `partnerName` is blank or a field is longer than its limit. |
| `404` | The authenticated caller cannot be found. |

Authentication and permission errors are listed in the [overview](../overview.md#errors).

## Code Examples

### cURL

```bash
curl -X POST "https://{host}/api/ecgrid-search/support-request" \
  -H "Authorization: Bearer {token}" \
  -H "Content-Type: application/json" \
  -d '{"partnerName": "Acme Buyer Inc.", "isaQualifier": "ZZ", "isaId": "ACMEBUYER", "vanOrNetwork": "Example Network", "additionalNotes": "Please enable 850 and 810 for this partner."}'
```

### C#

```csharp
using var client = new HttpClient { BaseAddress = new Uri("https://{host}") };
client.DefaultRequestHeaders.Authorization = new AuthenticationHeaderValue("Bearer", token);

var response = await client.PostAsJsonAsync("/api/ecgrid-search/support-request", new
{
    partnerName = "Acme Buyer Inc.",
    isaQualifier = "ZZ",
    isaId = "ACMEBUYER",
    vanOrNetwork = "Example Network",
    additionalNotes = "Please enable 850 and 810 for this partner.",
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
      "partnerName": "Acme Buyer Inc.",
      "isaQualifier": "ZZ",
      "isaId": "ACMEBUYER",
      "vanOrNetwork": "Example Network",
      "additionalNotes": "Please enable 850 and 810 for this partner."
    }
    """;

HttpClient client = HttpClient.newHttpClient();
HttpRequest request = HttpRequest.newBuilder(URI.create("https://{host}/api/ecgrid-search/support-request"))
    .header("Authorization", "Bearer {token}")
    .header("Content-Type", "application/json")
    .POST(HttpRequest.BodyPublishers.ofString(body))
    .build();

HttpResponse<String> response = client.send(request, HttpResponse.BodyHandlers.ofString());
if (response.statusCode() >= 400) {
    throw new IllegalStateException(response.statusCode() + " " + response.body());
}
System.out.println(response.statusCode());
```

### Node.js

```javascript
const response = await fetch("https://{host}/api/ecgrid-search/support-request", {
  method: "POST",
  headers: {
    Authorization: "Bearer {token}",
    "Content-Type": "application/json",
  },
  body: JSON.stringify({
    partnerName: "Acme Buyer Inc.",
    isaQualifier: "ZZ",
    isaId: "ACMEBUYER",
    vanOrNetwork: "Example Network",
    additionalNotes: "Please enable 850 and 810 for this partner.",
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

response = requests.post(
    "https://{host}/api/ecgrid-search/support-request",
    headers={"Authorization": "Bearer {token}"},
    json={
        "partnerName": "Acme Buyer Inc.",
        "isaQualifier": "ZZ",
        "isaId": "ACMEBUYER",
        "vanOrNetwork": "Example Network",
        "additionalNotes": "Please enable 850 and 810 for this partner.",
    },
)
response.raise_for_status()
print(response.status_code)
```

## See Also

- [Search ECGrid Trading Partners](search-ec-grid-tps.md)
- [API Overview](../overview.md)
