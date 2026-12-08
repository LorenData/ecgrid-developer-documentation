---
title: TPActivate
sidebar_position: 10
---
{/* AI Attribution — Loren Data AI Use Policy §8.2 | Tool: Claude Code (Anthropic) | 2026-12-08: Created SOAP TPActivate reference page from v4.1 prod WSDL - Greg Kolinski
    2026-12-08: Convert admonitions to blockquotes per CLAUDE.md "What to Avoid" rule — fixes :::caution rendering as literal text - Greg Kolinski
*/}

import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';

# TPActivate

Activates a suspended ECGrid trading partner ID so it can route EDI traffic again.

> ⚠️ **Established API:** The SOAP API is in maintenance mode. For new integrations use the [REST equivalent](../../rest-api/ids/update-id.md).

## Method Signature

```
bool TPActivate(string SessionID, int ECGridID)
```

## Parameters

| Parameter | Type | Required | Description |
|---|---|---|---|
| `SessionID` | string | Yes | Active session token from `Login()` with NetworkAdmin or higher authority |
| `ECGridID` | int | Yes | Numeric identifier of the trading partner ID to activate |

## Response

Returns `true` if the ID was transitioned to `Active` status, or `false` if the operation failed.

```xml
<!-- Example response XML -->
<TPActivateResult>true</TPActivateResult>
```

## Code Examples

<Tabs groupId="lang">
<TabItem value="csharp" label="C#">

```csharp
// .NET 10 — dotnet-svcutil generated proxy
// Reactivate a suspended trading partner ID
bool success = await client.TPActivateAsync(
    sessionID,
    ecgridID: 123456);

Console.WriteLine(success
    ? "Trading partner 123456 is now Active."
    : "Activation failed — check authority level and current status.");
```

</TabItem>
<TabItem value="java" label="Java">

```java
// JAX-WS generated client
// wsimport -s src https://os.ecgrid.io/v4.1/prod/ECGridOS.asmx?WSDL

ECGridOS service = new ECGridOS();
ECGridOSPortType port = service.getECGridOSPort();

boolean result = port.TPActivate(sessionID, 123456);
System.out.println("Activated: " + result);
```

</TabItem>
<TabItem value="nodejs" label="Node.js">

```javascript
// npm install soap
import soap from 'soap';

const WSDL = 'https://os.ecgrid.io/v4.1/prod/ECGridOS.asmx?WSDL';
const client = await soap.createClientAsync(WSDL);

const [result] = await client.TPActivateAsync({
  SessionID: sessionId,
  ECGridID: 123456,
});
console.log('Activated:', result.TPActivateResult);
```

</TabItem>
<TabItem value="python" label="Python">

```python
# pip install zeep
from zeep import Client

WSDL = 'https://os.ecgrid.io/v4.1/prod/ECGridOS.asmx?WSDL'
client = Client(WSDL)

result = client.service.TPActivate(
    SessionID=session_id,
    ECGridID=123456,
)
print('Activated:', result)
```

</TabItem>
</Tabs>

## REST Equivalent

See [Update ID](../../rest-api/ids/update-id.md) — set the `Status` field to `Active` via `POST /v2/ids/update`.
