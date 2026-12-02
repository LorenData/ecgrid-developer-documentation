---
title: "Restore a Map from a Backup"
---
{/* AI Attribution — Loren Data AI Use Policy §8.2 | Tool: Claude Code (Anthropic) | 2026-11-20: Add Simplify API reference page - NguyenLeVy13 */}

# Restore a Map from a Backup

Restores a map owned by the authenticated caller from one of its saved snapshots. Set `isRevertMap` to restore the links and `isRevertSourceRule` or `isRevertDestRule` to restore the source or destination rules; only items that still match the current structures are restored. The map must be compiled again afterwards.

## Endpoint

`POST /api/maps/{id}/revert/{backupId}`

## Access

| | |
|---|---|
| Account token | `write`: needs the `simplify:read` and `simplify:write` scopes |
| Permission | `MapEdit` |

## Path Parameters

| Parameter | Type | Required | Description |
|---|---|---|---|
| `id` | guid | Yes | The id of the map. Must match `id` in the body. |
| `backupId` | integer | Yes | The id of the snapshot, from the `backups` of the map. Must match `backupId` in the body. |

## Request Body

| Field | Type | Required | Description |
|---|---|---|---|
| `id` | guid | Yes | The id of the map. Must match the path. |
| `backupId` | integer | Yes | The id of the snapshot. Must match the path. |
| `isRevertMap` | boolean | No | Restore the map links. Defaults to `false`. |
| `isRevertSourceRule` | boolean | No | Restore the rules of the source document type. Defaults to `false`. |
| `isRevertDestRule` | boolean | No | Restore the rules of the destination document type. Defaults to `false`. |

```json
{
  "id": "e1f2a3b4-c5d6-4e7f-8a9b-0c1d2e3f4a5b",
  "backupId": 41,
  "isRevertMap": true,
  "isRevertSourceRule": false,
  "isRevertDestRule": false
}
```

## Response

`200 OK` with the restored map record.

| Field | Type | Description |
|---|---|---|
| `id` | guid | The map id. |
| `description` | string | The description. |
| `mapPack` | string | The map pack name. |
| `sourceDocTypeId` | guid | The source document type. |
| `destDocTypeId` | guid | The destination document type. |
| `needsToCompile` | boolean | `true` after a restore. |
| `isStandalone` | boolean | Whether the map can be called through the transform API on its own. |
| `isRunInParallel` | boolean | Whether the map runs in parallel. |
| `createdBy` | guid | The account that owns the map. |
| `partnerId` | guid | The trading partner the map was made for, when set. |

The record may contain further internal fields, which are not part of the contract.

## Errors

| Status | When |
|---|---|
| `400` | The path and body ids differ, or the restore failed and nothing was changed. |
| `404` | The map does not belong to the authenticated caller's account, or the snapshot does not exist or has no saved content. |

Authentication and permission errors are listed in the [overview](../overview.md#errors).

## Code Examples

### cURL

```bash
curl -X POST "https://{host}/api/maps/{id}/revert/{backupId}" \
  -H "Authorization: Bearer {token}" \
  -H "Content-Type: application/json" \
  -d '{"id":"e1f2a3b4-c5d6-4e7f-8a9b-0c1d2e3f4a5b","backupId":41,"isRevertMap":true}'
```

### C#

```csharp
using var client = new HttpClient { BaseAddress = new Uri("https://{host}") };
client.DefaultRequestHeaders.Authorization = new AuthenticationHeaderValue("Bearer", token);

var response = await client.PostAsJsonAsync($"/api/maps/{mapId}/revert/{backupId}", new
{
    id = mapId,
    backupId = backupId,
    isRevertMap = true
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
      "id": "e1f2a3b4-c5d6-4e7f-8a9b-0c1d2e3f4a5b",
      "backupId": 41,
      "isRevertMap": true
    }
    """;

HttpClient client = HttpClient.newHttpClient();
HttpRequest request = HttpRequest.newBuilder(URI.create("https://{host}/api/maps/{id}/revert/{backupId}"))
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
const response = await fetch("https://{host}/api/maps/{id}/revert/{backupId}", {
  method: "POST",
  headers: {
    Authorization: "Bearer {token}",
    "Content-Type": "application/json",
  },
  body: JSON.stringify({
    id: "e1f2a3b4-c5d6-4e7f-8a9b-0c1d2e3f4a5b",
    backupId: 41,
    isRevertMap: true,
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
    "https://{host}/api/maps/{id}/revert/{backupId}",
    headers={"Authorization": "Bearer {token}"},
    json={
        "id": "e1f2a3b4-c5d6-4e7f-8a9b-0c1d2e3f4a5b",
        "backupId": 41,
        "isRevertMap": True,
    },
)
response.raise_for_status()
print(response.text)
```

## See Also

- [Compile a Map](compile-map.md)
- [Get a Map by Document Types](get-current-map.md)
- [API Overview](../overview.md)
