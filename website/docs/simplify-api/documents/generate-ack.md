---
title: "Generate an EDI Acknowledgement"
---
{/* AI Attribution — Loren Data AI Use Policy §8.2 | Tool: Claude Code (Anthropic) | 2026-11-20: Add Simplify API reference page - NguyenLeVy13 */}

# Generate an EDI Acknowledgement

Generates an acknowledgement (997 for X12, or the EDIFACT equivalent) for an EDI file supplied in the request and returns it as a file. Pass `status` and reject reasons to generate a rejection. Nothing is stored. Returns 400 if the file is not EDI.

## Endpoint

`POST /api/docs/generate-ack`

## Access

| | |
|---|---|
| Account token | `write`: needs the `simplify:read` and `simplify:write` scopes |
| Permission | `DocumentEdit` |

## Request Body

Segment error codes: `1` unrecognized segment id, `2` unexpected segment, `3` mandatory segment missing, `4` loop occurs over maximum times, `5` segment exceeds maximum use, `6` segment not in defined transaction set, `7` segment not in proper sequence, `8` segment has data element errors (the default). Element error codes: `1` mandatory data element missing, `2` conditional required data element missing, `3` too many data elements, `4` data element too short, `5` data element too long, `6` invalid character in data element, `7` invalid code value, `8` invalid date, `9` invalid time, `10` exclusion condition violated.

| Field | Type | Required | Description |
|---|---|---|---|
| `file` | string | Yes | The EDI file to acknowledge, base64 encoded. Must be EDI. |
| `status` | string | No | The acknowledgement status: `A` (accepted), `E` (accepted with errors), `R` (rejected), `EX` (expecting acknowledgement), `M`, `W` and `X` (rejected for security or validity reasons) or `P` (partially accepted). Default `A`. Any status other than `A` produces a rejection. |
| `rejectReasons` | array | No | Errors to report. A transaction set is rejected when its control number matches an entry. |
| `rejectReasons[].controlNumber` | string | No | The control number of the transaction set (ST02). |
| `rejectReasons[].segmentErrors` | array | No | Segment errors for that transaction set. |
| `rejectReasons[].segmentErrors[].segment` | string | No | The segment id, such as `N1`. |
| `rejectReasons[].segmentErrors[].segmentPosition` | integer | No | The position of the segment in the transaction set. |
| `rejectReasons[].segmentErrors[].errorCode` | integer | No | The segment error code. Default `8`. |
| `rejectReasons[].segmentErrors[].elementErrors` | array | No | Element errors inside the segment. |
| `rejectReasons[].segmentErrors[].elementErrors[].elementPosition` | integer | No | The position of the element in the segment. |
| `rejectReasons[].segmentErrors[].elementErrors[].componentPosition` | integer | No | The position of the component, for composite elements. |
| `rejectReasons[].segmentErrors[].elementErrors[].errorCode` | integer | No | The element error code. |
| `rejectReasons[].segmentErrors[].elementErrors[].errorValue` | string | No | The value that caused the error. |

```json
{
  "file": "SVNBKjAwKi...",
  "status": "R",
  "rejectReasons": [
    {
      "controlNumber": "0001",
      "segmentErrors": [
        {
          "segment": "N1",
          "segmentPosition": 4,
          "elementErrors": [
            { "elementPosition": 2, "errorCode": 1 }
          ]
        }
      ]
    }
  ]
}
```

## Response

`200 OK` with the acknowledgement as a file (`application/octet-stream`) named `Ack_{yyyyMMddHHmmss}.edi`. The content is encoded with the output encoding set for the authenticated caller's account. Interchanges that contain only a TA1 segment have nothing to acknowledge and are skipped.

## Errors

| Status | When |
|---|---|
| `400` | `file` is empty, or the file is not in EDI format. |

Authentication and permission errors are listed in the [overview](../overview.md#errors).

## Code Examples

### cURL

```bash
curl -X POST "https://{host}/api/docs/generate-ack" \
  -o Ack.edi \
  -H "Authorization: Bearer {token}" \
  -H "Content-Type: application/json" \
  -d '{"file":"SVNBKjAwKi...","status":"A"}'
```

### C#

```csharp
using var client = new HttpClient { BaseAddress = new Uri("https://{host}") };
client.DefaultRequestHeaders.Authorization = new AuthenticationHeaderValue("Bearer", token);

var response = await client.PostAsJsonAsync("/api/docs/generate-ack", new { file = Convert.ToBase64String(ediBytes), status = "A" });
response.EnsureSuccessStatusCode();
await File.WriteAllBytesAsync("Ack.edi", await response.Content.ReadAsByteArrayAsync());
```

### Java

```java
import java.net.URI;
import java.net.http.HttpClient;
import java.net.http.HttpRequest;
import java.net.http.HttpResponse;
import java.nio.file.Path;

String body = """
    {
      "file": "SVNBKjAwKi...",
      "status": "A"
    }
    """;

HttpClient client = HttpClient.newHttpClient();
HttpRequest request = HttpRequest.newBuilder(URI.create("https://{host}/api/docs/generate-ack"))
    .header("Authorization", "Bearer {token}")
    .header("Content-Type", "application/json")
    .POST(HttpRequest.BodyPublishers.ofString(body))
    .build();

HttpResponse<Path> response = client.send(request, HttpResponse.BodyHandlers.ofFile(Path.of("Ack.edi")));
if (response.statusCode() >= 400) {
    throw new IllegalStateException("HTTP " + response.statusCode());
}
```

### Node.js

```javascript
import { writeFile } from "node:fs/promises";

const response = await fetch("https://{host}/api/docs/generate-ack", {
  method: "POST",
  headers: {
    Authorization: "Bearer {token}",
    "Content-Type": "application/json",
  },
  body: JSON.stringify({ file: "SVNBKjAwKi...", status: "A" }),
});
if (!response.ok) {
  throw new Error(`${response.status} ${await response.text()}`);
}
await writeFile("Ack.edi", Buffer.from(await response.arrayBuffer()));
```

### Python

```python
import requests

response = requests.post(
    "https://{host}/api/docs/generate-ack",
    headers={"Authorization": "Bearer {token}"},
    json={"file": "SVNBKjAwKi...", "status": "A"},
)
response.raise_for_status()

with open("Ack.edi", "wb") as f:
    f.write(response.content)
```

## See Also

- [Upload an Acknowledgement for a Document](upload-ack-document.md)
- [Resend an Acknowledgement](resend-ack.md)
- [API Overview](../overview.md)
