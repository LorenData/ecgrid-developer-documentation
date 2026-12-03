---
title: "Get Certification Program Report"
---
{/* AI Attribution — Loren Data AI Use Policy §8.2 | Tool: Claude Code (Anthropic) | 2026-11-20: Add Simplify API reference page - NguyenLeVy13 */}

# Get Certification Program Report

Returns the number of vendors enrolled, not started, in progress and completed. Pass `certificationProgramId` to report on one program or `userId` for a user the caller manages; otherwise all vendors visible to the authenticated caller are counted.

## Endpoint

`GET /api/certification-programs/report`

## Access

| | |
|---|---|
| Account token | `read`: needs the `simplify:read` scope |
| Permission | `CertificationProgramRead` |

## Query Parameters

| Parameter | Type | Required | Description |
|---|---|---|---|
| `certificationProgramId` | guid | No | Count only the vendors and flows of this program. |
| `userId` | guid | No | Count only the vendors of this user. Not used for the counts when `certificationProgramId` is given. |

## Response

`200 OK` with the counts.

```json
{
  "enrolled": 12,
  "notStarted": 5,
  "inProgress": 4,
  "completed": 3,
  "reachedOut": 0
}
```

| Field | Type | Description |
|---|---|---|
| `enrolled` | integer | Number of vendors counted. |
| `notStarted` | integer | Vendors whose flows have not started. |
| `inProgress` | integer | Vendors with flows in progress. |
| `completed` | integer | Vendors who completed their flows. |
| `reachedOut` | integer | Always `0`; this endpoint does not fill it in. |

## Errors

| Status | When |
|---|---|
| `400` | `certificationProgramId` or `userId` is not a valid GUID. |
| `404` | The program does not exist or is not visible to the authenticated caller, or the `userId` does not match a user visible to the caller. |

Authentication and permission errors are listed in the [overview](../overview.md#errors).

## Code Examples

### cURL

```bash
curl "https://{host}/api/certification-programs/report?certificationProgramId={certificationProgramId}" \
  -H "Authorization: Bearer {token}"
```

### C#

```csharp
using var client = new HttpClient { BaseAddress = new Uri("https://{host}") };
client.DefaultRequestHeaders.Authorization = new AuthenticationHeaderValue("Bearer", token);

var response = await client.GetAsync($"/api/certification-programs/report?certificationProgramId={certificationProgramId}");
response.EnsureSuccessStatusCode();
var report = await response.Content.ReadAsStringAsync();
```

### Java

```java
import java.net.URI;
import java.net.http.HttpClient;
import java.net.http.HttpRequest;
import java.net.http.HttpResponse;

HttpClient client = HttpClient.newHttpClient();
HttpRequest request = HttpRequest.newBuilder(URI.create("https://{host}/api/certification-programs/report?certificationProgramId={certificationProgramId}"))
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
const response = await fetch("https://{host}/api/certification-programs/report?certificationProgramId={certificationProgramId}", {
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
    "https://{host}/api/certification-programs/report?certificationProgramId={certificationProgramId}",
    headers={"Authorization": "Bearer {token}"},
)
response.raise_for_status()
print(response.text)
```

## See Also

- [List Certification Program Vendors](get-certification-program-vendor-list.md)
- [Get a Certification Program](get-certification-program.md)
- [API Overview](../overview.md)
