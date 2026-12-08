---
title: TPUpdateDescription
sidebar_position: 18
---
{/* AI Attribution — Loren Data AI Use Policy §8.2 | Tool: Claude Code (Anthropic) | 2026-12-08: Created SOAP TPUpdateDescription reference page from v4.1 prod WSDL - Greg Kolinski
    2026-12-08: Convert admonitions to blockquotes per CLAUDE.md "What to Avoid" rule — fixes :::caution rendering as literal text - Greg Kolinski
*/}

import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';

# TPUpdateDescription

Updates the human-readable description label on an ECGrid trading partner ID.

> ⚠️ **Established API:** The SOAP API is in maintenance mode. For new integrations use the [REST equivalent](../../rest-api/ids/update-description.md).

## Method Signature

```
bool TPUpdateDescription(string SessionID, int ECGridID, string Description)
```

## Parameters

| Parameter | Type | Required | Description |
|---|---|---|---|
| `SessionID` | string | Yes | Active session token from `Login()` with NetworkAdmin or higher authority |
| `ECGridID` | int | Yes | Trading partner ID to update |
| `Description` | string | Yes | New description label for the ID |

## Response

Returns `true` if the description was updated, or `false` if the operation failed.

```xml
<!-- Example response XML -->
<TPUpdateDescriptionResult>true</TPUpdateDescriptionResult>
```

## Code Examples

<Tabs groupId="lang">
<TabItem value="csharp" label="C#">

```csharp
// .NET 10 — dotnet-svcutil generated proxy
// Rename trading partner 123456
bool success = await client.TPUpdateDescriptionAsync(
    sessionID,
    ecgridID:    123456,
    description: "Acme Corporation - East Region");

Console.WriteLine(success
    ? "Description updated."
    : "Update failed — check authority level.");
```

</TabItem>
<TabItem value="java" label="Java">

```java
// JAX-WS generated client
// wsimport -s src https://os.ecgrid.io/v4.1/prod/ECGridOS.asmx?WSDL

ECGridOS service = new ECGridOS();
ECGridOSPortType port = service.getECGridOSPort();

boolean result = port.TPUpdateDescription(
    sessionID,
    123456,
    "Acme Corporation - East Region");
System.out.println("Updated: " + result);
```

</TabItem>
<TabItem value="nodejs" label="Node.js">

```javascript
// npm install soap
import soap from 'soap';

const WSDL = 'https://os.ecgrid.io/v4.1/prod/ECGridOS.asmx?WSDL';
const client = await soap.createClientAsync(WSDL);

const [result] = await client.TPUpdateDescriptionAsync({
  SessionID: sessionId,
  ECGridID: 123456,
  Description: 'Acme Corporation - East Region',
});
console.log('Updated:', result.TPUpdateDescriptionResult);
```

</TabItem>
<TabItem value="python" label="Python">

```python
# pip install zeep
from zeep import Client

WSDL = 'https://os.ecgrid.io/v4.1/prod/ECGridOS.asmx?WSDL'
client = Client(WSDL)

result = client.service.TPUpdateDescription(
    SessionID=session_id,
    ECGridID=123456,
    Description='Acme Corporation - East Region',
)
print('Updated:', result)
```

</TabItem>
</Tabs>

## REST Equivalent

See [Update Description](../../rest-api/ids/update-description.md) — `POST /v2/ids/update-description`.
