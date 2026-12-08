---
title: NetworkX12Delimiters
sidebar_position: 13
---
{/* AI Attribution — Loren Data AI Use Policy §8.2 | Tool: Claude Code (Anthropic) | 2026-12-08: Created SOAP NetworkX12Delimiters reference page from v4.1 prod WSDL - Greg Kolinski
    2026-12-08: Convert admonitions to blockquotes per CLAUDE.md "What to Avoid" rule — fixes :::caution rendering as literal text - Greg Kolinski
*/}

import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';

# NetworkX12Delimiters

Sets the network-level default X12 delimiters that new mailboxes under the network inherit.

> ⚠️ **Established API:** The SOAP API is in maintenance mode. For new integrations use the [REST equivalent](../../rest-api/networks/x12-delimiters.md).

## Method Signature

```
bool NetworkX12Delimiters(string SessionID, int NetworkID, unsignedByte SegTerm, unsignedByte ElmSep, unsignedByte SubElmSep)
```

## Parameters

| Parameter | Type | Required | Description |
|---|---|---|---|
| `SessionID` | string | Yes | Active session token from `Login()` with NetworkAdmin or higher authority |
| `NetworkID` | int | Yes | Numeric identifier of the network |
| `SegTerm` | unsignedByte | Yes | ASCII byte value for the segment terminator (e.g. `126` for `~`) |
| `ElmSep` | unsignedByte | Yes | ASCII byte value for the element separator (e.g. `42` for `*`) |
| `SubElmSep` | unsignedByte | Yes | ASCII byte value for the sub-element separator (e.g. `58` for `:`) |

## Response

Returns `true` if the delimiter defaults were saved, or `false` if the operation failed.

```xml
<!-- Example response XML -->
<NetworkX12DelimitersResult>true</NetworkX12DelimitersResult>
```

> 📝 **Inheritance:** Network-level delimiters are defaults applied when new mailboxes are provisioned. Existing mailboxes keep their current delimiter settings until updated individually via [`MailboxX12Delimiters`](../mailboxes/mailbox-x12-delimiters.md).

## Code Examples

<Tabs groupId="lang">
<TabItem value="csharp" label="C#">

```csharp
// .NET 10 — dotnet-svcutil generated proxy
// Set network defaults: ~ segment terminator, * element separator, : sub-element separator
bool success = await client.NetworkX12DelimitersAsync(
    sessionID,
    NetworkID: 500,
    SegTerm: (byte)'~',
    ElmSep: (byte)'*',
    SubElmSep: (byte)':');

if (success)
    Console.WriteLine("Network X12 delimiters updated.");
```

</TabItem>
<TabItem value="java" label="Java">

```java
// JAX-WS generated client
// wsimport -s src https://os.ecgrid.io/v4.1/prod/ECGridOS.asmx?WSDL

ECGridOS service = new ECGridOS();
ECGridOSPortType port = service.getECGridOSPort();

boolean result = port.NetworkX12Delimiters(
    sessionID, 500, (short) '~', (short) '*', (short) ':');
System.out.println("Updated: " + result);
```

</TabItem>
<TabItem value="nodejs" label="Node.js">

```javascript
// npm install soap
import soap from 'soap';

const WSDL = 'https://os.ecgrid.io/v4.1/prod/ECGridOS.asmx?WSDL';
const client = await soap.createClientAsync(WSDL);

const [result] = await client.NetworkX12DelimitersAsync({
  SessionID: sessionId,
  NetworkID: 500,
  SegTerm: 126, // ~
  ElmSep: 42,   // *
  SubElmSep: 58 // :
});
console.log('Updated:', result.NetworkX12DelimitersResult);
```

</TabItem>
<TabItem value="python" label="Python">

```python
# pip install zeep
from zeep import Client

WSDL = 'https://os.ecgrid.io/v4.1/prod/ECGridOS.asmx?WSDL'
client = Client(WSDL)

result = client.service.NetworkX12Delimiters(
    SessionID=session_id,
    NetworkID=500,
    SegTerm=126,   # ~
    ElmSep=42,     # *
    SubElmSep=58,  # :
)
print('Updated:', result)
```

</TabItem>
</Tabs>

## REST Equivalent

See [X12 Delimiters](../../rest-api/networks/x12-delimiters.md) — the REST endpoint updates the same network-level defaults.
