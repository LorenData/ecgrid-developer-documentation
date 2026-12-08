---
title: NetworkSetWebsite
sidebar_position: 12
---
{/* AI Attribution — Loren Data AI Use Policy §8.2 | Tool: Claude Code (Anthropic) | 2026-12-08: Created SOAP NetworkSetWebsite reference page from v4.1 prod WSDL - Greg Kolinski
    2026-12-08: Convert admonitions to blockquotes per CLAUDE.md "What to Avoid" rule — fixes :::caution rendering as literal text - Greg Kolinski
*/}

import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';

# NetworkSetWebsite

Sets one of the public-facing website URLs (Home, Support, or Login) for a network.

> ⚠️ **Established API:** The SOAP API is in maintenance mode. For new integrations use the [REST equivalent](../../rest-api/networks/update-network.md).

## Method Signature

```
bool NetworkSetWebsite(string SessionID, int NetworkID, string URL, WebsiteType WebsiteType)
```

## Parameters

| Parameter | Type | Required | Description |
|---|---|---|---|
| `SessionID` | string | Yes | Active session token from `Login()` with NetworkAdmin or higher authority |
| `NetworkID` | int | Yes | Numeric identifier of the network |
| `URL` | string | Yes | Fully-qualified URL to assign to the selected website slot |
| `WebsiteType` | WebsiteType | Yes | Which website slot to set (see enum below) |

## WebsiteType Enum

| Value | Description |
|---|---|
| `Home` | The network's primary home page |
| `Support` | Support / help portal URL |
| `Login` | Network's customer login page |

## Response

Returns `true` if the website URL was updated, or `false` if the operation failed.

```xml
<!-- Example response XML -->
<NetworkSetWebsiteResult>true</NetworkSetWebsiteResult>
```

## Code Examples

<Tabs groupId="lang">
<TabItem value="csharp" label="C#">

```csharp
// .NET 10 — dotnet-svcutil generated proxy
// Set the Support URL for network 500
bool success = await client.NetworkSetWebsiteAsync(
    sessionID,
    NetworkID: 500,
    URL: "https://support.example.com",
    WebsiteType: WebsiteType.Support);

if (success)
    Console.WriteLine("Support URL updated.");
```

</TabItem>
<TabItem value="java" label="Java">

```java
// JAX-WS generated client
// wsimport -s src https://os.ecgrid.io/v4.1/prod/ECGridOS.asmx?WSDL

ECGridOS service = new ECGridOS();
ECGridOSPortType port = service.getECGridOSPort();

boolean result = port.NetworkSetWebsite(
    sessionID, 500, "https://support.example.com", WebsiteType.SUPPORT);
System.out.println("Updated: " + result);
```

</TabItem>
<TabItem value="nodejs" label="Node.js">

```javascript
// npm install soap
import soap from 'soap';

const WSDL = 'https://os.ecgrid.io/v4.1/prod/ECGridOS.asmx?WSDL';
const client = await soap.createClientAsync(WSDL);

const [result] = await client.NetworkSetWebsiteAsync({
  SessionID: sessionId,
  NetworkID: 500,
  URL: 'https://support.example.com',
  WebsiteType: 'Support',
});
console.log('Updated:', result.NetworkSetWebsiteResult);
```

</TabItem>
<TabItem value="python" label="Python">

```python
# pip install zeep
from zeep import Client

WSDL = 'https://os.ecgrid.io/v4.1/prod/ECGridOS.asmx?WSDL'
client = Client(WSDL)

result = client.service.NetworkSetWebsite(
    SessionID=session_id,
    NetworkID=500,
    URL='https://support.example.com',
    WebsiteType='Support',
)
print('Updated:', result)
```

</TabItem>
</Tabs>

## REST Equivalent

See [Update Network](../../rest-api/networks/update-network.md) — network website URLs are set via the REST update endpoint.
