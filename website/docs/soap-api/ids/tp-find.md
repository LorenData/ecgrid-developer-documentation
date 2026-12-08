---
title: TPFindEx
sidebar_position: 13
---
{/* AI Attribution — Loren Data AI Use Policy §8.2 | Tool: Claude Code (Anthropic) | 2026-12-08: Created SOAP TPFindEx reference page from v4.1 prod WSDL - Greg Kolinski
    2026-12-08: Convert admonitions to blockquotes per CLAUDE.md "What to Avoid" rule — fixes :::caution rendering as literal text - Greg Kolinski
*/}

import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';

# TPFindEx

Finds trading partner IDs by description substring match within a specified network and mailbox scope.

> ⚠️ **Established API:** The SOAP API is in maintenance mode. For new integrations use the [REST equivalent](../../rest-api/ids/find-id.md).

## Method Signature

```
ArrayOfECGridIDInfo TPFindEx(string SessionID, int NetworkID, int MailboxID, string Description, bool ShowInactive)
```

## Parameters

| Parameter | Type | Required | Description |
|---|---|---|---|
| `SessionID` | string | Yes | Active session token from `Login()` with MailboxUser or higher authority |
| `NetworkID` | int | Yes | Network scope; use `0` to search all accessible networks |
| `MailboxID` | int | Yes | Mailbox scope; use `0` to search all mailboxes within the network |
| `Description` | string | Yes | Partial description text to match (case-insensitive substring) |
| `ShowInactive` | bool | Yes | `true` to include suspended and terminated IDs; `false` for active only |

## Response Object — ArrayOfECGridIDInfo

Returns an array of `ECGridIDInfo` objects matching the description filter.

| Field | Type | Description |
|---|---|---|
| `ECGridID` | int | Unique numeric identifier |
| `MailboxID` | int | Owning mailbox ID |
| `NetworkID` | int | Associated network ID |
| `Qualifier` | string | ISA qualifier |
| `ID` | string | ISA ID value |
| `Description` | string | Trading partner label |
| `Status` | Status | Lifecycle status |
| `UseType` | UseType | Test / Production designation |
| `MailboxDefault` | bool | True if this ID is the mailbox default |

```xml
<!-- Example response XML -->
<TPFindExResult>
  <ECGridIDInfo>
    <ECGridID>123456</ECGridID>
    <MailboxID>789</MailboxID>
    <NetworkID>42</NetworkID>
    <Qualifier>01</Qualifier>
    <ID>ACMECORP      </ID>
    <Description>Acme Corporation Production</Description>
    <Status>Active</Status>
    <UseType>Production</UseType>
    <MailboxDefault>true</MailboxDefault>
  </ECGridIDInfo>
</TPFindExResult>
```

## Code Examples

<Tabs groupId="lang">
<TabItem value="csharp" label="C#">

```csharp
// .NET 10 — dotnet-svcutil generated proxy
// Search for all active IDs with "Acme" in the description
ECGridIDInfo[] matches = await client.TPFindExAsync(
    sessionID,
    networkID: 42,
    mailboxID: 789,
    description: "Acme",
    showInactive: false);

foreach (var id in matches)
{
    Console.WriteLine($"{id.ECGridID}: {id.Qualifier}:{id.ID} — {id.Description}");
}
```

</TabItem>
<TabItem value="java" label="Java">

```java
// JAX-WS generated client
// wsimport -s src https://os.ecgrid.io/v4.1/prod/ECGridOS.asmx?WSDL

ECGridOS service = new ECGridOS();
ECGridOSPortType port = service.getECGridOSPort();

ArrayOfECGridIDInfo results = port.TPFindEx(sessionID, 42, 789, "Acme", false);
for (ECGridIDInfo id : results.getECGridIDInfo()) {
    System.out.println(id.getECGridID() + ": " + id.getDescription());
}
```

</TabItem>
<TabItem value="nodejs" label="Node.js">

```javascript
// npm install soap
import soap from 'soap';

const WSDL = 'https://os.ecgrid.io/v4.1/prod/ECGridOS.asmx?WSDL';
const client = await soap.createClientAsync(WSDL);

const [result] = await client.TPFindExAsync({
  SessionID: sessionId,
  NetworkID: 42,
  MailboxID: 789,
  Description: 'Acme',
  ShowInactive: false,
});
console.log(result.TPFindExResult.ECGridIDInfo);
```

</TabItem>
<TabItem value="python" label="Python">

```python
# pip install zeep
from zeep import Client

WSDL = 'https://os.ecgrid.io/v4.1/prod/ECGridOS.asmx?WSDL'
client = Client(WSDL)

results = client.service.TPFindEx(
    SessionID=session_id,
    NetworkID=42,
    MailboxID=789,
    Description='Acme',
    ShowInactive=False,
)
for id_info in results:
    print(f"{id_info.ECGridID}: {id_info.Description}")
```

</TabItem>
</Tabs>

## REST Equivalent

See [Find ID](../../rest-api/ids/find-id.md) — `POST /v2/ids/find`.
