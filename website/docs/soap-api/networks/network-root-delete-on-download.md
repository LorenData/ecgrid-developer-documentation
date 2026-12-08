---
title: NetworkRootDeleteOnDownload
sidebar_position: 15
---
{/* AI Attribution — Loren Data AI Use Policy §8.2 | Tool: Claude Code (Anthropic) | 2026-12-08: Created SOAP NetworkRootDeleteOnDownload reference page from v4.1 prod WSDL - Greg Kolinski
    2026-12-08: Convert admonitions to blockquotes per CLAUDE.md "What to Avoid" rule — fixes :::caution rendering as literal text - Greg Kolinski
*/}

import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';

# NetworkRootDeleteOnDownload

Toggles the "delete on download" flag on the network's root (default) mailbox.

> ⚠️ **Established API:** The SOAP API is in maintenance mode. For new integrations use the [closest REST equivalent](../../rest-api/mailboxes/update-config.md).

> 📝 **Operations / Support-tier Call:** `NetworkRootDeleteOnDownload` requires `Root` authority and operates on the network's root mailbox — a system-level configuration change. It is reserved for ECGrid operations and support staff, not typical customer code paths.

## Method Signature

```
bool NetworkRootDeleteOnDownload(string SessionID, int NetworkID, bool DeleteOnDownload)
```

## Parameters

| Parameter | Type | Required | Description |
|---|---|---|---|
| `SessionID` | string | Yes | Active session token from `Login()` with Root authority |
| `NetworkID` | int | Yes | Numeric identifier of the network |
| `DeleteOnDownload` | bool | Yes | `true` to delete parcels from the root mailbox after successful download; `false` to retain |

## Response

Returns `true` if the flag was updated, or `false` if the operation failed.

```xml
<!-- Example response XML -->
<NetworkRootDeleteOnDownloadResult>true</NetworkRootDeleteOnDownloadResult>
```

## Code Examples

<Tabs groupId="lang">
<TabItem value="csharp" label="C#">

```csharp
// .NET 10 — dotnet-svcutil generated proxy
// Requires Root authority — operates on the network's root mailbox
bool success = await client.NetworkRootDeleteOnDownloadAsync(
    sessionID,
    NetworkID: 500,
    DeleteOnDownload: true);

if (success)
    Console.WriteLine("Root mailbox delete-on-download enabled.");
```

</TabItem>
<TabItem value="java" label="Java">

```java
// JAX-WS generated client
// wsimport -s src https://os.ecgrid.io/v4.1/prod/ECGridOS.asmx?WSDL

ECGridOS service = new ECGridOS();
ECGridOSPortType port = service.getECGridOSPort();

boolean result = port.NetworkRootDeleteOnDownload(sessionID, 500, true);
System.out.println("Updated: " + result);
```

</TabItem>
<TabItem value="nodejs" label="Node.js">

```javascript
// npm install soap
import soap from 'soap';

const WSDL = 'https://os.ecgrid.io/v4.1/prod/ECGridOS.asmx?WSDL';
const client = await soap.createClientAsync(WSDL);

const [result] = await client.NetworkRootDeleteOnDownloadAsync({
  SessionID: sessionId,
  NetworkID: 500,
  DeleteOnDownload: true,
});
console.log('Updated:', result.NetworkRootDeleteOnDownloadResult);
```

</TabItem>
<TabItem value="python" label="Python">

```python
# pip install zeep
from zeep import Client

WSDL = 'https://os.ecgrid.io/v4.1/prod/ECGridOS.asmx?WSDL'
client = Client(WSDL)

result = client.service.NetworkRootDeleteOnDownload(
    SessionID=session_id,
    NetworkID=500,
    DeleteOnDownload=True,
)
print('Updated:', result)
```

</TabItem>
</Tabs>

## REST Equivalent

There is no direct REST equivalent for `NetworkRootDeleteOnDownload`. The closest REST surface is [Update Config](../../rest-api/mailboxes/update-config.md), which sets delete-on-download and other configuration flags at the individual mailbox level rather than on the network's root mailbox.
