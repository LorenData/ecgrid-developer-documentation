---
title: InterchangeHeaderInfo
sidebar_position: 5
---
{/* AI Attribution — Loren Data AI Use Policy §8.2 | Tool: Claude Code (Anthropic) | 2026-05-07: Created SOAP InterchangeHeaderInfo method documentation page - Greg Kolinski
    2026-05-07: Add multi-language code tabs (cURL, C#, Java, Node.js, Python) - Greg Kolinski
    2026-12-08: Replace InterchangeDate variant with InterchangeHeaderInfoB (binary header variant); InterchangeDate moved to its own page - Greg Kolinski
    2026-12-08: Convert admonitions to blockquotes per CLAUDE.md "What to Avoid" rule — fixes :::caution rendering as literal text - Greg Kolinski
*/}

import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';

# InterchangeHeaderInfo

Parse a raw ISA header string into a structured `InterchangeIDInfo` object, and optionally extract only the interchange date.

> ⚠️ **Established API:** The SOAP API is in maintenance mode. For new integrations use the [REST equivalent](../../rest-api/interchanges/get-header.md).

## Method Signature

```
InterchangeIDInfo InterchangeHeaderInfo(string SessionID, string InterchangeHeader)
```

## Parameters

| Parameter | Type | Required | Description |
|---|---|---|---|
| `SessionID` | string | Yes | Active session token from `Login()` |
| `InterchangeHeader` | string | Yes | Raw ISA segment string (106 characters for X12) |

## Response Object — InterchangeIDInfo

| Field | Type | Description |
|---|---|---|
| `InterchangeID` | long | Assigned interchange ID (if already tracked by ECGrid; otherwise 0) |
| `ParcelID` | long | Parent parcel ID (if applicable; otherwise 0) |
| `Sender` | string | ISA06 sender qualifier + ID |
| `Receiver` | string | ISA08 receiver qualifier + ID |
| `Standard` | EDIStandard | EDI standard detected from the header |
| `DocumentType` | string | Functional identifier or transaction set type |
| `Status` | string | Status value if interchange is tracked; otherwise empty |
| `Created` | datetime | ISA09/ISA10 interchange date and time parsed to UTC |

```xml
<!-- Example response XML -->
<InterchangeIDInfo>
  <InterchangeID>0</InterchangeID>
  <ParcelID>0</ParcelID>
  <Sender>ZZ SUPPLIERID</Sender>
  <Receiver>ZZ BUYERID  </Receiver>
  <Standard>X12</Standard>
  <DocumentType></DocumentType>
  <Status></Status>
  <Created>2026-05-07T08:00:00Z</Created>
</InterchangeIDInfo>
```

## Variants

### InterchangeHeaderInfoB

Accepts the envelope header as `base64Binary` rather than a string. Use this variant when the source EDI stream may contain non-ASCII or non-UTF-8 bytes (for example EDIFACT with native code pages, or TRADACOMS/VDA with legacy encodings) and conversion to a .NET `string` would corrupt characters. The response schema is identical to `InterchangeHeaderInfo`.

```
InterchangeIDInfo InterchangeHeaderInfoB(string SessionID, base64Binary InterchangeHeader)
```

| Additional Parameter | Type | Description |
|---|---|---|
| `InterchangeHeader` | base64Binary | Raw envelope header bytes (ISA for X12, UNB for EDIFACT), base64-encoded on the wire |

```xml
<!-- Example response XML - same schema as InterchangeHeaderInfo -->
<InterchangeHeaderInfoBResult>
  <InterchangeID>0</InterchangeID>
  <Standard>EDIFACT</Standard>
  <Sender>14 SUPPLIERGLN</Sender>
  <Receiver>14 BUYERGLN</Receiver>
  <Created>2026-12-08T08:00:00Z</Created>
</InterchangeHeaderInfoBResult>
```

See [InterchangeDate](./interchange-date.md) for the lightweight date-only parser that does not require a session.

## Code Examples

<Tabs groupId="lang">
<TabItem value="csharp" label="C#">

```csharp
// .NET 10 — dotnet-svcutil generated proxy

using var client = new ECGridOSPortTypeClient();

// Parse a raw ISA header to extract sender/receiver/date
var rawIsa = "ISA*00*          *00*          *ZZ*SUPPLIERID     *ZZ*BUYERID        *260507*0800*^*00501*000000001*0*P*>";

var info = await client.InterchangeHeaderInfoAsync(sessionID, interchangeHeader: rawIsa);

Console.WriteLine($"Sender:   {info.Sender}");
Console.WriteLine($"Receiver: {info.Receiver}");
Console.WriteLine($"Date:     {info.Created:u}");

// Use InterchangeHeaderInfoB when the header contains non-ASCII bytes
var rawBytes = File.ReadAllBytes("/data/edi/inbound/envelope-head.edi");
var infoB = await client.InterchangeHeaderInfoBAsync(sessionID, interchangeHeader: rawBytes);
Console.WriteLine($"Standard: {infoB.Standard}");
```

</TabItem>
<TabItem value="java" label="Java">

```java
// JAX-WS generated client
// wsimport -s src https://os.ecgrid.io/v4.1/prod/ECGridOS.asmx?WSDL

ECGridOS service = new ECGridOS();
ECGridOSPortType port = service.getECGridOSPort();

var result = port.InterchangeHeaderInfo(sessionID /*, additional params */);
System.out.println(result);
```

</TabItem>
<TabItem value="nodejs" label="Node.js">

```javascript
// npm install soap
import soap from 'soap';

const WSDL = 'https://os.ecgrid.io/v4.1/prod/ECGridOS.asmx?WSDL';
const client = await soap.createClientAsync(WSDL);

const [result] = await client.InterchangeHeaderInfoAsync({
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

result = client.service.InterchangeHeaderInfo(
    SessionID=session_id,
    # additional params
)
print(result)
```

</TabItem>
</Tabs>

## REST Equivalent

See [Get Interchange Header](../../rest-api/interchanges/get-header.md).
