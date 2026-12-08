---
title: StatusList
sidebar_position: 1
---
{/* AI Attribution — Loren Data AI Use Policy §8.2 | Tool: Claude Code (Anthropic) | 2026-12-08: Created SOAP StatusList reference page from v4.1 prod WSDL - Greg Kolinski
    2026-12-08: Convert admonitions to blockquotes per CLAUDE.md "What to Avoid" rule — fixes :::caution rendering as literal text - Greg Kolinski
*/}

import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';

# StatusList

Returns the full list of system status codes defined in the ECGridOS platform — the lookup values that appear in parcel, interchange, and comm status fields across the rest of the API.

> ⚠️ **Established API:** The SOAP API is in maintenance mode. For new integrations use the [REST equivalent](../../rest-api/status-lists/get-status-lists.md).

## Method Signature

```
ArrayOfStatusInfo StatusList(string SessionID)
```

## Parameters

| Parameter | Type | Required | Description |
|---|---|---|---|
| `SessionID` | string | Yes | Active session token from `Login()` — any authenticated user (General or higher) may call this operation |

## Response Object — ArrayOfStatusInfo

Returns an array of `StatusInfo` objects, one per status code the platform exposes.

| Field | Type | Description |
|---|---|---|
| `Code` | short | Numeric status code identifier |
| `Qualifier` | string | Category or scope the code applies to (for example `Parcel`, `Interchange`, `Comm`) |
| `Message` | string | Human-readable description of what the code means |
| `Level` | string | Severity or classification (for example `Info`, `Warning`, `Error`) |

```xml
<!-- Example response XML -->
<StatusListResult>
  <StatusInfo>
    <Code>100</Code>
    <Qualifier>Parcel</Qualifier>
    <Message>InBoxReady — parcel is waiting to be downloaded</Message>
    <Level>Info</Level>
  </StatusInfo>
  <StatusInfo>
    <Code>101</Code>
    <Qualifier>Parcel</Qualifier>
    <Message>InBoxTransferred — parcel has been downloaded</Message>
    <Level>Info</Level>
  </StatusInfo>
  <StatusInfo>
    <Code>503</Code>
    <Qualifier>Comm</Qualifier>
    <Message>AS2 handshake failed</Message>
    <Level>Error</Level>
  </StatusInfo>
</StatusListResult>
```

> 📝 **Cache the Result:** Status codes change rarely. Fetch this list once at application startup and cache the result in memory rather than calling `StatusList` on every request. For a static reference see [Interchange Status Codes](../../appendix/interchange-status-codes.md) and [Parcel Status Codes](../../appendix/parcel-status-codes.md) in the Appendix.

## Code Examples

<Tabs groupId="lang">
<TabItem value="csharp" label="C#">

```csharp
// .NET 10 — dotnet-svcutil generated proxy
// Fetch the full status table once at startup and cache it
StatusInfo[] statuses = await client.StatusListAsync(sessionID);

var byCode = statuses.ToDictionary(s => s.Code);
Console.WriteLine($"Loaded {statuses.Length} status codes.");
Console.WriteLine($"Code 100 → {byCode[100].Message}");
```

</TabItem>
<TabItem value="java" label="Java">

```java
// JAX-WS generated client
// wsimport -s src https://os.ecgrid.io/v4.1/prod/ECGridOS.asmx?WSDL

ECGridOS service = new ECGridOS();
ECGridOSPortType port = service.getECGridOSPort();

var statuses = port.statusList(sessionID);
statuses.getStatusInfo().forEach(s ->
    System.out.println(s.getCode() + " [" + s.getQualifier() + "] " + s.getMessage()));
```

</TabItem>
<TabItem value="nodejs" label="Node.js">

```javascript
// npm install soap
import soap from 'soap';

const WSDL = 'https://os.ecgrid.io/v4.1/prod/ECGridOS.asmx?WSDL';
const client = await soap.createClientAsync(WSDL);

const [result] = await client.StatusListAsync({ SessionID: sessionId });
for (const s of result.StatusListResult.StatusInfo ?? []) {
  console.log(`${s.Code} [${s.Qualifier}] ${s.Message}`);
}
```

</TabItem>
<TabItem value="python" label="Python">

```python
# pip install zeep
from zeep import Client

WSDL = 'https://os.ecgrid.io/v4.1/prod/ECGridOS.asmx?WSDL'
client = Client(WSDL)

statuses = client.service.StatusList(SessionID=session_id)
for s in statuses:
    print(f"{s.Code} [{s.Qualifier}] {s.Message}")
```

</TabItem>
</Tabs>

## REST Equivalent

See [Get Status Lists](../../rest-api/status-lists/get-status-lists.md) — `GET /v2/status-lists` returns the same status table as a JSON array.
