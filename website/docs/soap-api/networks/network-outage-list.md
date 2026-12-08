---
title: NetworkOutageList
sidebar_position: 14
---
{/* AI Attribution — Loren Data AI Use Policy §8.2 | Tool: Claude Code (Anthropic) | 2026-12-08: Created SOAP NetworkOutageList reference page from v4.1 prod WSDL - Greg Kolinski
    2026-12-08: Convert admonitions to blockquotes per CLAUDE.md "What to Avoid" rule — fixes :::caution rendering as literal text - Greg Kolinski
*/}

import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';

# NetworkOutageList

Lists all networks currently reporting an outage (scheduled or unscheduled).

> ⚠️ **Established API:** The SOAP API is in maintenance mode. For new integrations use the [closest REST equivalent](../../rest-api/networks/list-networks.md).

> 📝 **Operations / Support-tier Call:** `NetworkOutageList` requires `NetOps` authority and is intended for ECGrid operations and support staff monitoring interconnect health. It is not a typical customer-facing code path.

## Method Signature

```
ArrayOfNetworkIDInfo NetworkOutageList(string SessionID)
```

## Parameters

| Parameter | Type | Required | Description |
|---|---|---|---|
| `SessionID` | string | Yes | Active session token from `Login()` with NetOps authority |

## Response — ArrayOfNetworkIDInfo

An array of `NetworkIDInfo` objects, each representing a network currently in an outage state. Key fields:

| Field | Type | Description |
|---|---|---|
| `NetworkID` | int | Numeric network identifier |
| `Name` | string | Network name |
| `Location` | string | Geographic or data-center location |
| `AdminContact` | string | Administrative contact name |
| `AdminPhone` | string | Administrative phone |
| `AdminEMail` | string | Administrative email |
| `LastContact` | dateTime | Timestamp of last successful contact with the network |
| `Type` | enum | `Network` or `Router` |
| `Status` | Status | Account status (Development, Active, Preproduction, Suspended, Terminated) |
| `RunStatus` | enum | `Restart`, `OffLine`, `Active`, `Sleeping`, `Alert` |
| `NetworkStatus` | enum | `Redirected`, `NormalOperation`, `ECGridScheduledOutage`, `ECGridUnscheduledOutage`, `NetworkScheduledOutage`, `NetworkUnscheduledOutage` |
| `HomeWebsite` | string | Home URL |
| `SupportWebsite` | string | Support URL |
| `LoginWebsite` | string | Login URL |
| `Created` | dateTime | Record creation timestamp |
| `Modified` | dateTime | Last modification timestamp |

```xml
<!-- Example response XML -->
<NetworkOutageListResult>
  <NetworkIDInfo>
    <NetworkID>742</NetworkID>
    <Name>Example VAN</Name>
    <RunStatus>OffLine</RunStatus>
    <NetworkStatus>NetworkUnscheduledOutage</NetworkStatus>
    <LastContact>2026-12-08T09:14:00Z</LastContact>
  </NetworkIDInfo>
</NetworkOutageListResult>
```

## Code Examples

<Tabs groupId="lang">
<TabItem value="csharp" label="C#">

```csharp
// .NET 10 — dotnet-svcutil generated proxy
// Requires NetOps authority
NetworkIDInfo[] outages = await client.NetworkOutageListAsync(sessionID);

foreach (var n in outages)
    Console.WriteLine($"{n.NetworkID} {n.Name}: {n.NetworkStatus} (last seen {n.LastContact:u})");
```

</TabItem>
<TabItem value="java" label="Java">

```java
// JAX-WS generated client
// wsimport -s src https://os.ecgrid.io/v4.1/prod/ECGridOS.asmx?WSDL

ECGridOS service = new ECGridOS();
ECGridOSPortType port = service.getECGridOSPort();

ArrayOfNetworkIDInfo outages = port.NetworkOutageList(sessionID);
for (NetworkIDInfo n : outages.getNetworkIDInfo()) {
    System.out.println(n.getNetworkID() + " " + n.getName() + ": " + n.getNetworkStatus());
}
```

</TabItem>
<TabItem value="nodejs" label="Node.js">

```javascript
// npm install soap
import soap from 'soap';

const WSDL = 'https://os.ecgrid.io/v4.1/prod/ECGridOS.asmx?WSDL';
const client = await soap.createClientAsync(WSDL);

const [result] = await client.NetworkOutageListAsync({ SessionID: sessionId });
const outages = result.NetworkOutageListResult?.NetworkIDInfo ?? [];
for (const n of outages) {
  console.log(`${n.NetworkID} ${n.Name}: ${n.NetworkStatus}`);
}
```

</TabItem>
<TabItem value="python" label="Python">

```python
# pip install zeep
from zeep import Client

WSDL = 'https://os.ecgrid.io/v4.1/prod/ECGridOS.asmx?WSDL'
client = Client(WSDL)

outages = client.service.NetworkOutageList(SessionID=session_id)
for n in outages:
    print(f"{n.NetworkID} {n.Name}: {n.NetworkStatus}")
```

</TabItem>
</Tabs>

## REST Equivalent

There is no direct REST equivalent for `NetworkOutageList`. The closest REST surface is [List Networks](../../rest-api/networks/list-networks.md), which returns network records without filtering to outages — callers interested in outage state should inspect the status fields on each record.
