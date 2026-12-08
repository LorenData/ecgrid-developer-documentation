---
title: TPSuspend
sidebar_position: 11
---
{/* AI Attribution — Loren Data AI Use Policy §8.2 | Tool: Claude Code (Anthropic) | 2026-12-08: Created SOAP TPSuspend reference page from v4.1 prod WSDL - Greg Kolinski
    2026-12-08: Convert admonitions to blockquotes per CLAUDE.md "What to Avoid" rule — fixes :::caution rendering as literal text - Greg Kolinski
*/}

import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';

# TPSuspend

Suspends an active ECGrid trading partner ID, temporarily halting EDI traffic routing without deleting the record.

> ⚠️ **Established API:** The SOAP API is in maintenance mode. For new integrations use the [REST equivalent](../../rest-api/ids/update-id.md).

## Method Signature

```
bool TPSuspend(string SessionID, int ECGridID)
```

## Parameters

| Parameter | Type | Required | Description |
|---|---|---|---|
| `SessionID` | string | Yes | Active session token from `Login()` with NetworkAdmin or higher authority |
| `ECGridID` | int | Yes | Numeric identifier of the trading partner ID to suspend |

## Response

Returns `true` if the ID was transitioned to `Suspended` status, or `false` if the operation failed.

```xml
<!-- Example response XML -->
<TPSuspendResult>true</TPSuspendResult>
```

> 📝 **Reversible:** Suspension is reversible. Reactivate the ID at any time with [`TPActivate`](./tp-activate.md). For permanent removal, use [`TPTerminate`](./tp-terminate.md) instead.

## Code Examples

<Tabs groupId="lang">
<TabItem value="csharp" label="C#">

```csharp
// .NET 10 — dotnet-svcutil generated proxy
// Temporarily suspend a trading partner ID
bool success = await client.TPSuspendAsync(
    sessionID,
    ecgridID: 123456);

Console.WriteLine(success
    ? "Trading partner 123456 is now Suspended."
    : "Suspension failed — check authority level.");
```

</TabItem>
<TabItem value="java" label="Java">

```java
// JAX-WS generated client
// wsimport -s src https://os.ecgrid.io/v4.1/prod/ECGridOS.asmx?WSDL

ECGridOS service = new ECGridOS();
ECGridOSPortType port = service.getECGridOSPort();

boolean result = port.TPSuspend(sessionID, 123456);
System.out.println("Suspended: " + result);
```

</TabItem>
<TabItem value="nodejs" label="Node.js">

```javascript
// npm install soap
import soap from 'soap';

const WSDL = 'https://os.ecgrid.io/v4.1/prod/ECGridOS.asmx?WSDL';
const client = await soap.createClientAsync(WSDL);

const [result] = await client.TPSuspendAsync({
  SessionID: sessionId,
  ECGridID: 123456,
});
console.log('Suspended:', result.TPSuspendResult);
```

</TabItem>
<TabItem value="python" label="Python">

```python
# pip install zeep
from zeep import Client

WSDL = 'https://os.ecgrid.io/v4.1/prod/ECGridOS.asmx?WSDL'
client = Client(WSDL)

result = client.service.TPSuspend(
    SessionID=session_id,
    ECGridID=123456,
)
print('Suspended:', result)
```

</TabItem>
</Tabs>

## REST Equivalent

See [Update ID](../../rest-api/ids/update-id.md) — set the `Status` field to `Suspended` via `POST /v2/ids/update`.
