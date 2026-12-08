---
title: CarbonCopyAdd
sidebar_position: 1
---
{/* AI Attribution — Loren Data AI Use Policy §8.2 | Tool: Claude Code (Anthropic) | 2026-05-07: Created SOAP CarbonCopyAdd reference page - Greg Kolinski
    2026-05-07: Add multi-language code tabs (cURL, C#, Java, Node.js, Python) - Greg Kolinski
    2026-12-08: Add CarbonCopyAddEx variant from v4.1 prod WSDL - Greg Kolinski
    2026-12-08: Convert admonitions to blockquotes per CLAUDE.md "What to Avoid" rule — fixes :::caution rendering as literal text - Greg Kolinski
*/}

import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';

# CarbonCopyAdd

Creates a new carbon copy rule that automatically duplicates EDI traffic flowing in the specified direction from one mailbox to another.

> ⚠️ **Established API:** The SOAP API is in maintenance mode. For new integrations use the [REST equivalent](../../rest-api/carbon-copies/create-carbon-copy.md).

## Method Signature

```
int CarbonCopyAdd(string SessionID, int FromMailboxID, int ToMailboxID, Direction Direction)
```

## Parameters

| Parameter | Type | Required | Description |
|---|---|---|---|
| `SessionID` | string | Yes | Active session token from `Login()` |
| `FromMailboxID` | int | Yes | Mailbox whose inbound or outbound traffic will be copied |
| `ToMailboxID` | int | Yes | Mailbox that will receive the duplicate traffic |
| `Direction` | Direction | Yes | Which traffic direction to copy (`InBox`, `OutBox`) |

## Response

Returns an `int` representing the newly created `CarbonCopyID`. Store this value to manage or terminate the rule later.

```xml
<!-- Example response XML -->
<CarbonCopyAddResult>301</CarbonCopyAddResult>
```

## ENUMs

### Direction

| Value | Description |
|---|---|
| `NoDir` | No direction specified (not valid for this call) |
| `OutBox` | Copy outbound traffic from `FromMailboxID` to `ToMailboxID` |
| `InBox` | Copy inbound traffic arriving at `FromMailboxID` to `ToMailboxID` |

See [Appendix — ENUMs](../../appendix/enums.md) for the complete `Direction` enumeration.

## Variants

### CarbonCopyAddEx

Creates a carbon copy rule using ECGrid trading partner IDs (ECGridIDs) rather than mailbox IDs, and lets you narrow the copy to specific GS sender/receiver values or a single transaction set. Use this when you need to duplicate only a slice of traffic — for example, only 850 Purchase Orders from one trading partner to a specific archive ID.

```
int CarbonCopyAddEx(string SessionID, int NetworkID, int MailboxID,
    int ECGridIDFrom, int ECGridIDTo, int ECGridIDCCFrom, int ECGridIDCCTo,
    string GSFrom, string GSTo, string TransactionSet)
```

| Additional Parameter | Type | Description |
|---|---|---|
| `NetworkID` | int | Network that owns the carbon copy billing relationship |
| `MailboxID` | int | Mailbox that owns the carbon copy billing relationship |
| `ECGridIDFrom` | int | Original sender ECGrid ID whose traffic is being copied |
| `ECGridIDTo` | int | Original recipient ECGrid ID whose traffic is being copied |
| `ECGridIDCCFrom` | int | Carbon copy sender ECGrid ID (the "from" ID written into the copy) |
| `ECGridIDCCTo` | int | Carbon copy recipient ECGrid ID (the "to" ID written into the copy) |
| `GSFrom` | string | Optional GS02 sender filter; empty string to match all |
| `GSTo` | string | Optional GS03 receiver filter; empty string to match all |
| `TransactionSet` | string | Optional transaction set code filter (e.g., `850`, `810`); empty string to match all |

```csharp
// Mirror only 850 Purchase Orders from one ECGrid ID pair to an archive pair
int carbonCopyId = await client.CarbonCopyAddExAsync(
    sessionID,
    networkID:      1,
    mailboxID:      100,
    eCGridIDFrom:   500123,
    eCGridIDTo:     500456,
    eCGridIDCCFrom: 500123,
    eCGridIDCCTo:   900001,
    gSFrom:         "",
    gSTo:           "",
    transactionSet: "850");
```

## Code Examples

<Tabs groupId="lang">
<TabItem value="csharp" label="C#">

```csharp
// .NET 10 — dotnet-svcutil generated proxy
// Mirror all inbound parcels from mailbox 100 to mailbox 200 for archival
int carbonCopyId = await client.CarbonCopyAddAsync(
    sessionID,
    fromMailboxID: 100,
    toMailboxID: 200,
    direction: Direction.InBox);

Console.WriteLine($"Carbon copy rule created. CarbonCopyID: {carbonCopyId}");
```

</TabItem>
<TabItem value="java" label="Java">

```java
// JAX-WS generated client
// wsimport -s src https://os.ecgrid.io/v4.1/prod/ECGridOS.asmx?WSDL

ECGridOS service = new ECGridOS();
ECGridOSPortType port = service.getECGridOSPort();

var result = port.CarbonCopyAdd(sessionID /*, additional params */);
System.out.println(result);
```

</TabItem>
<TabItem value="nodejs" label="Node.js">

```javascript
// npm install soap
import soap from 'soap';

const WSDL = 'https://os.ecgrid.io/v4.1/prod/ECGridOS.asmx?WSDL';
const client = await soap.createClientAsync(WSDL);

const [result] = await client.CarbonCopyAddAsync({
  SessionID: sessionId,
  // additional params
});
console.log(result);
```

</TabItem>
<TabItem value="python" label="Python">

```python
# pip install zeep
from zeep import Client

WSDL = 'https://os.ecgrid.io/v4.1/prod/ECGridOS.asmx?WSDL'
client = Client(WSDL)

result = client.service.CarbonCopyAdd(
    SessionID=session_id,
    # additional params
)
print(result)
```

</TabItem>
</Tabs>

## REST Equivalent

See [Create Carbon Copy](../../rest-api/carbon-copies/create-carbon-copy.md) — `POST /v2/carboncopies/create`.
