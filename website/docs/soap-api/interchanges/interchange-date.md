---
title: InterchangeDate
sidebar_position: 10
---
{/* AI Attribution — Loren Data AI Use Policy §8.2 | Tool: Claude Code (Anthropic) | 2026-12-08: Created SOAP InterchangeDate reference page from v4.1 prod WSDL - Greg Kolinski
    2026-12-08: Convert admonitions to blockquotes per CLAUDE.md "What to Avoid" rule — fixes :::caution rendering as literal text - Greg Kolinski
*/}

import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';

# InterchangeDate

Extract the interchange datetime from a raw EDI envelope header (ISA for X12 or UNB for EDIFACT) without needing a session.

> ⚠️ **Established API:** The SOAP API is in maintenance mode. For new integrations use the [REST equivalent](../../rest-api/interchanges/get-date.md).

## Method Signature

```
dateTime InterchangeDate(string InterchangeHeader)
```

## Parameters

| Parameter | Type | Required | Description |
|---|---|---|---|
| `InterchangeHeader` | string | Yes | Raw envelope header segment (ISA for X12, UNB for EDIFACT) |

## Response

Returns a `dateTime` parsed from the interchange envelope's date and time fields (ISA09/ISA10 for X12).

```xml
<!-- Example response XML -->
<InterchangeDateResult>2026-12-08T08:00:00Z</InterchangeDateResult>
```

> 📝 **Session optional:** This is a lightweight utility method that does not require a `SessionID`. Use [`InterchangeHeaderInfo`](./interchange-header-info.md) when you need the full parsed envelope (sender, receiver, standard) in addition to the date.

Requires `MailboxUser` authority or higher when called within an authenticated session; when called anonymously it functions purely as a parsing helper.

## Code Examples

<Tabs groupId="lang">
<TabItem value="csharp" label="C#">

```csharp
// .NET 10 — dotnet-svcutil generated proxy
using var client = new ECGridOSPortTypeClient();

var rawIsa = "ISA*00*          *00*          *ZZ*SUPPLIERID     *ZZ*BUYERID        *261208*0800*^*00501*000000001*0*P*>";

// InterchangeDate does not require a SessionID
DateTime ixDate = await client.InterchangeDateAsync(interchangeHeader: rawIsa);
Console.WriteLine($"Interchange date: {ixDate:u}");
```

</TabItem>
<TabItem value="java" label="Java">

```java
// JAX-WS generated client
// wsimport -s src https://os.ecgrid.io/v4.1/prod/ECGridOS.asmx?WSDL

ECGridOS service = new ECGridOS();
ECGridOSPortType port = service.getECGridOSPort();

XMLGregorianCalendar result = port.InterchangeDate(rawIsa);
System.out.println("Interchange date: " + result);
```

</TabItem>
<TabItem value="nodejs" label="Node.js">

```javascript
// npm install soap
import soap from 'soap';

const WSDL = 'https://os.ecgrid.io/v4.1/prod/ECGridOS.asmx?WSDL';
const client = await soap.createClientAsync(WSDL);

const [result] = await client.InterchangeDateAsync({
  InterchangeHeader: rawIsa,
});
console.log('Interchange date:', result.InterchangeDateResult);
```

</TabItem>
<TabItem value="python" label="Python">

```python
# pip install zeep
from zeep import Client

WSDL = 'https://os.ecgrid.io/v4.1/prod/ECGridOS.asmx?WSDL'
client = Client(WSDL)

result = client.service.InterchangeDate(
    InterchangeHeader=raw_isa,
)
print('Interchange date:', result)
```

</TabItem>
</Tabs>

## REST Equivalent

See [Get Interchange Date](../../rest-api/interchanges/get-date.md).
