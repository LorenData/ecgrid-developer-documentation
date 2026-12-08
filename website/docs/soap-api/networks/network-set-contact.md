---
title: NetworkSetContact
sidebar_position: 11
---
{/* AI Attribution — Loren Data AI Use Policy §8.2 | Tool: Claude Code (Anthropic) | 2026-12-08: Created SOAP NetworkSetContact reference page from v4.1 prod WSDL - Greg Kolinski
    2026-12-08: Convert admonitions to blockquotes per CLAUDE.md "What to Avoid" rule — fixes :::caution rendering as literal text - Greg Kolinski
*/}

import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';

# NetworkSetContact

Assigns a user to a specific contact role on a network.

> ⚠️ **Established API:** The SOAP API is in maintenance mode. For new integrations use the [REST equivalent](../../rest-api/networks/update-config.md).

## Method Signature

```
bool NetworkSetContact(string SessionID, int NetworkID, int UserID, NetworkContactType ContactType)
```

## Parameters

| Parameter | Type | Required | Description |
|---|---|---|---|
| `SessionID` | string | Yes | Active session token from `Login()` with NetworkAdmin or higher authority |
| `NetworkID` | int | Yes | Numeric identifier of the network |
| `UserID` | int | Yes | Numeric identifier of the user to assign to the role |
| `ContactType` | NetworkContactType | Yes | Which contact role to assign (see enum below) |

## NetworkContactType Enum

| Value | Description |
|---|---|
| `Owner` | Primary network owner |
| `Errors` | Error notification contact |
| `Interconnects` | Interconnect / trading partner contact |
| `Notices` | General notices contact |
| `Reports` | Reporting contact |
| `Accounting` | Billing and accounting contact |
| `CustomerService` | Customer service contact |

## Response

Returns `true` if the contact assignment succeeded, or `false` if the operation failed.

```xml
<!-- Example response XML -->
<NetworkSetContactResult>true</NetworkSetContactResult>
```

## Code Examples

<Tabs groupId="lang">
<TabItem value="csharp" label="C#">

```csharp
// .NET 10 — dotnet-svcutil generated proxy
// Assign user 4210 as the Errors contact for network 500
bool success = await client.NetworkSetContactAsync(
    sessionID,
    NetworkID: 500,
    UserID: 4210,
    ContactType: NetworkContactType.Errors);

if (success)
    Console.WriteLine("Errors contact assigned.");
```

</TabItem>
<TabItem value="java" label="Java">

```java
// JAX-WS generated client
// wsimport -s src https://os.ecgrid.io/v4.1/prod/ECGridOS.asmx?WSDL

ECGridOS service = new ECGridOS();
ECGridOSPortType port = service.getECGridOSPort();

boolean result = port.NetworkSetContact(sessionID, 500, 4210, "Errors");
System.out.println("Assigned: " + result);
```

</TabItem>
<TabItem value="nodejs" label="Node.js">

```javascript
// npm install soap
import soap from 'soap';

const WSDL = 'https://os.ecgrid.io/v4.1/prod/ECGridOS.asmx?WSDL';
const client = await soap.createClientAsync(WSDL);

const [result] = await client.NetworkSetContactAsync({
  SessionID: sessionId,
  NetworkID: 500,
  UserID: 4210,
  ContactType: 'Errors',
});
console.log('Assigned:', result.NetworkSetContactResult);
```

</TabItem>
<TabItem value="python" label="Python">

```python
# pip install zeep
from zeep import Client

WSDL = 'https://os.ecgrid.io/v4.1/prod/ECGridOS.asmx?WSDL'
client = Client(WSDL)

result = client.service.NetworkSetContact(
    SessionID=session_id,
    NetworkID=500,
    UserID=4210,
    ContactType='Errors',
)
print('Assigned:', result)
```

</TabItem>
</Tabs>

## REST Equivalent

See [Update Config](../../rest-api/networks/update-config.md) — network-level contact assignments are managed under the REST config endpoints.
