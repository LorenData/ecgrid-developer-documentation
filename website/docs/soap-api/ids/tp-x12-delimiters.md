---
title: TPX12Delimiters
sidebar_position: 19
---
{/* AI Attribution — Loren Data AI Use Policy §8.2 | Tool: Claude Code (Anthropic) | 2026-12-08: Created SOAP TPX12Delimiters reference page from v4.1 prod WSDL - Greg Kolinski
    2026-12-08: Convert admonitions to blockquotes per CLAUDE.md "What to Avoid" rule — fixes :::caution rendering as literal text - Greg Kolinski
*/}

import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';

# TPX12Delimiters

Overrides the X12 segment terminator, element separator, and subelement separator characters for a specific trading partner ID.

> ⚠️ **Established API:** The SOAP API is in maintenance mode. For new integrations use the [REST equivalent](../../rest-api/ids/x12-delimiters.md).

## Method Signature

```
bool TPX12Delimiters(string SessionID, int ECGridID, unsignedByte SegTerm, unsignedByte ElmSep, unsignedByte SubElmSep)
```

## Parameters

| Parameter | Type | Required | Description |
|---|---|---|---|
| `SessionID` | string | Yes | Active session token from `Login()` with NetworkAdmin or higher authority |
| `ECGridID` | int | Yes | Trading partner ID whose delimiters are being overridden |
| `SegTerm` | unsignedByte | Yes | Segment terminator character as an ASCII code (e.g. `126` for `~`) |
| `ElmSep` | unsignedByte | Yes | Element separator character as an ASCII code (e.g. `42` for `*`) |
| `SubElmSep` | unsignedByte | Yes | Subelement separator character as an ASCII code (e.g. `58` for `:`) |

## Response

Returns `true` if the delimiter overrides were applied, or `false` if the operation failed.

```xml
<!-- Example response XML -->
<TPX12DelimitersResult>true</TPX12DelimitersResult>
```

> 📝 **Override Precedence:** TP-level delimiter overrides supersede mailbox and network defaults. Set all three values to `0` to clear the override and fall back to the mailbox configuration.

## Code Examples

<Tabs groupId="lang">
<TabItem value="csharp" label="C#">

```csharp
// .NET 10 — dotnet-svcutil generated proxy
// Set X12 delimiters to ~ (segment), * (element), : (subelement)
bool success = await client.TPX12DelimitersAsync(
    sessionID,
    ecgridID:  123456,
    segTerm:   126,  // ~
    elmSep:    42,   // *
    subElmSep: 58);  // :

Console.WriteLine(success
    ? "X12 delimiters updated."
    : "Update failed — check authority level.");
```

</TabItem>
<TabItem value="java" label="Java">

```java
// JAX-WS generated client
// wsimport -s src https://os.ecgrid.io/v4.1/prod/ECGridOS.asmx?WSDL

ECGridOS service = new ECGridOS();
ECGridOSPortType port = service.getECGridOSPort();

boolean result = port.TPX12Delimiters(
    sessionID,
    123456,
    (short) 126,  // ~
    (short) 42,   // *
    (short) 58);  // :
System.out.println("Updated: " + result);
```

</TabItem>
<TabItem value="nodejs" label="Node.js">

```javascript
// npm install soap
import soap from 'soap';

const WSDL = 'https://os.ecgrid.io/v4.1/prod/ECGridOS.asmx?WSDL';
const client = await soap.createClientAsync(WSDL);

const [result] = await client.TPX12DelimitersAsync({
  SessionID: sessionId,
  ECGridID: 123456,
  SegTerm: 126,   // ~
  ElmSep: 42,     // *
  SubElmSep: 58,  // :
});
console.log('Updated:', result.TPX12DelimitersResult);
```

</TabItem>
<TabItem value="python" label="Python">

```python
# pip install zeep
from zeep import Client

WSDL = 'https://os.ecgrid.io/v4.1/prod/ECGridOS.asmx?WSDL'
client = Client(WSDL)

result = client.service.TPX12Delimiters(
    SessionID=session_id,
    ECGridID=123456,
    SegTerm=126,    # ~
    ElmSep=42,      # *
    SubElmSep=58,   # :
)
print('Updated:', result)
```

</TabItem>
</Tabs>

## REST Equivalent

See [X12 Delimiters](../../rest-api/ids/x12-delimiters.md) — `POST /v2/ids/x12-delimiters`.
