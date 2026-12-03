---
title: "Get a Map Rule Resolution Report"
---
{/* AI Attribution — Loren Data AI Use Policy §8.2 | Tool: Claude Code (Anthropic) | 2026-11-20: Add Simplify API reference page - NguyenLeVy13 */}

# Get a Map Rule Resolution Report

Reports which rules apply when a map runs through the transform API and where each rule comes from, with warnings and blockers. Pass `assumePartnerId` on a global map to report for the copy a partner would get. Available to the Host and to system partners for their own copy or the global map they are about to clone; others get 403.

## Endpoint

`GET /api/maps/{id}/rule-resolution`

## Access

| | |
|---|---|
| Account token | `read`: needs the `simplify:read` scope |
| Permission | `MapRead` |

## Path Parameters

| Parameter | Type | Required | Description |
|---|---|---|---|
| `id` | guid | Yes | The id of the map. |

## Query Parameters

| Parameter | Type | Required | Description |
|---|---|---|---|
| `assumePartnerId` | guid | No | A trading partner to preview the report for. Used when the map is global. |
| `intent` | string | No | The action being checked: `Report` (default), `Clone` or `Standalone`. It decides whether the transform API limits block the action or only warn. |

## Response

`200 OK` with the report.

```json
{
  "mapId": "e1f2a3b4-c5d6-4e7f-8a9b-0c1d2e3f4a5b",
  "mapDescription": "Shopify order to X12 850",
  "sourceDocTypeId": "5b7e1c3a-2f4d-4a68-8c90-1d2e3f4a5b6c",
  "sourceDocTypeName": "Shopify Order",
  "destDocTypeId": "7c8d9e0f-1a2b-4c3d-8e4f-5a6b7c8d9e0f",
  "destDocTypeName": "X12 850",
  "mapLevel": "Global",
  "isSimulated": false,
  "tierMode": "GlobalOnly",
  "rules": [],
  "partnerDependentCode": [],
  "issues": [],
  "dependsOnPartnerRules": false,
  "hasBlockers": false,
  "transformApiLimitsEnforced": true,
  "suggestedRemediation": "NoActionNeeded",
  "generatedOn": "2026-10-29T08:15:00+00:00",
  "unsupportedFunctionCode": []
}
```

| Field | Type | Description |
|---|---|---|
| `mapId` | guid | The map. |
| `mapDescription` | string | The map description. |
| `sourceDocTypeId`, `sourceDocTypeName` | guid, string | The source document type. |
| `destDocTypeId`, `destDocTypeName` | guid, string | The destination document type. |
| `mapLevel` | string | `Global`, `Reseller`, `Customer`, `Partner` or `CustomPartner`. |
| `ownerName` | string | The display name of the map owner. |
| `isSimulated` | boolean | `true` when the report is for a copy that does not exist yet. |
| `partnerId`, `partnerName` | guid, string | The partner the report is for, when any. |
| `tierMode` | string | `GlobalOnly` (only global rules run) or `PartnerOverride` (the owner's rules are layered over the global ones). |
| `rules` | array | The rules that run. Each has `ruleId`, `docTypeId`, `target` (`Source` or `Destination`), `xpath`, `ruleType`, `ruleValue`, `required`, `level`, `origin` (`Global`, `ClonedWithMap`, `PartnerDocTypeRule` or `ResellerDocTypeRule`), `relation` (`Global`, `IdenticalToGlobal`, `OverridesGlobal` or `PartnerOnly`), `reliance` (`None`, `LookupTableNotGlobal` or `UnsupportedInApi`), `canBeGlobal`, `globalCounterpartId`, `mapLinkId` and `linkDestinationXPath`. |
| `partnerDependentCode` | array | Map links whose code reads the trading partner, each with `mapLinkId`, `destinationXPath` and `functions`. |
| `issues` | array | Findings. Each has `severity` (`Info`, `Warning` or `Blocker`), `kind`, `subject`, `ruleType`, `target`, `functions`, `count` and `canBeGlobal`. |
| `dependsOnPartnerRules` | boolean | Whether the result depends on rules owned by a partner. |
| `hasBlockers` | boolean | Whether any finding blocks the action. |
| `transformApiLimitsEnforced` | boolean | Whether the transform API limits refuse the action, rather than only warn. |
| `suggestedRemediation` | string | `NoActionNeeded`, `MakeRulesGlobal` or `AdjustClonedMap`. |
| `generatedOn` | date-time | When the report was produced. |
| `unsupportedFunctionCode` | array | Map links whose code uses functions the transform API does not support, in the same shape as `partnerDependentCode`. |

## Errors

| Status | When |
|---|---|
| `403` | The authenticated caller's account is not the host or a system partner, or a partner may not see this map. |
| `404` | The map does not exist. |

Authentication and permission errors are listed in the [overview](../overview.md#errors).

## Code Examples

### cURL

```bash
curl "https://{host}/api/maps/{id}/rule-resolution?intent=Report" \
  -H "Authorization: Bearer {token}"
```

### C#

```csharp
using var client = new HttpClient { BaseAddress = new Uri("https://{host}") };
client.DefaultRequestHeaders.Authorization = new AuthenticationHeaderValue("Bearer", token);

var response = await client.GetAsync($"/api/maps/{mapId}/rule-resolution?intent=Report");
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
HttpRequest request = HttpRequest.newBuilder(URI.create("https://{host}/api/maps/{id}/rule-resolution?intent=Report"))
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
const response = await fetch("https://{host}/api/maps/{id}/rule-resolution?intent=Report", {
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
    "https://{host}/api/maps/{id}/rule-resolution?intent=Report",
    headers={"Authorization": "Bearer {token}"},
)
response.raise_for_status()
print(response.text)
```

## See Also

- [Update Map Standalone Setting](update-map-standalone.md)
- [Clone a Map](clone-map.md)
- [API Overview](../overview.md)
