---
title: CallBackEventListEx
sidebar_position: 3
---
{/* AI Attribution — Loren Data AI Use Policy §8.2 | Tool: Claude Code (Anthropic) | 2026-05-07: Created SOAP CallBackEventList reference page - Greg Kolinski
    2026-05-07: Add multi-language code tabs (cURL, C#, Java, Node.js, Python) - Greg Kolinski
    2026-12-08: Retitle from ghost CallBackEventList to CallBackEventListEx against v4.1 prod WSDL - Greg Kolinski
    2026-12-08: Convert admonitions to blockquotes per CLAUDE.md "What to Avoid" rule — fixes :::caution rendering as literal text - Greg Kolinski
*/}

import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';

# CallBackEventListEx

Returns all callback event registrations for a given network and mailbox, optionally including inactive (suspended/terminated) registrations.

> ⚠️ **Established API:** The SOAP API is in maintenance mode. For new integrations use the [REST equivalent](../../rest-api/callbacks/event-list.md).

## Method Signature

```
ArrayOfCallBackEventIDInfo CallBackEventListEx(string SessionID, int NetworkID, int MailboxID,
    boolean ShowInactive)
```

## Parameters

| Parameter | Type | Required | Description |
|---|---|---|---|
| `SessionID` | string | Yes | Active session token from `Login()` |
| `NetworkID` | int | Yes | Filter by network; `0` for all accessible networks |
| `MailboxID` | int | Yes | Filter by mailbox; `0` for all mailboxes under the specified network |
| `ShowInactive` | boolean | Yes | When `true`, include registrations in `Suspended` or `Terminated` status; when `false`, return only `Active` registrations |

## Response Object — ArrayOfCallBackEventIDInfo

Returns a collection of `CallBackEventIDInfo` objects. Each element contains:

| Field | Type | Description |
|---|---|---|
| `CallBackEventID` | int | Unique identifier for the callback event registration |
| `NetworkID` | int | Network the registration is scoped to |
| `MailboxID` | int | Mailbox the registration is scoped to |
| `UserID` | int | User the registration is scoped to |
| `Created` | datetime | Timestamp when the registration was created |
| `Modified` | datetime | Timestamp of the most recent modification |
| `SystemObject` | Objects | Object type that triggers this callback |
| `ObjectStatus` | short | Object status code filter |
| `StatusCode` | string | Status code string representation |
| `Direction` | Direction | Traffic direction filter (`NoDir`, `OutBox`, `InBox`) |
| `Frequency` | short | Delivery retry interval in seconds |
| `MaxCalls` | short | Maximum retry attempts |
| `Status` | Status | Current status of the registration |
| `URL` | string | Registered callback endpoint URL |
| `HTTPAuthentication` | HTTPAuthentication | Nested object with `Type`, `User`, `Password` |
| `CallBackQueue` | ArrayOfCallBackQueueIDInfo | Collection of pending queue entries for this registration |

```xml
<!-- Example response XML -->
<CallBackEventListExResult>
  <CallBackEventIDInfo>
    <CallBackEventID>42</CallBackEventID>
    <NetworkID>1</NetworkID>
    <MailboxID>100</MailboxID>
    <UserID>0</UserID>
    <Created>2026-05-01T08:00:00</Created>
    <Modified>2026-05-07T09:00:00</Modified>
    <SystemObject>Parcel</SystemObject>
    <ObjectStatus>0</ObjectStatus>
    <StatusCode></StatusCode>
    <Direction>InBox</Direction>
    <Frequency>300</Frequency>
    <MaxCalls>5</MaxCalls>
    <Status>Active</Status>
    <URL>https://your-app.example.com/ecgrid/callback</URL>
    <HTTPAuthentication>
      <Type>Basic</Type>
      <User>callback-user</User>
      <Password>***</Password>
    </HTTPAuthentication>
    <CallBackQueue />
  </CallBackEventIDInfo>
</CallBackEventListExResult>
```

## ENUMs

### Objects

| Value | Description |
|---|---|
| `Parcel` | Parcel (file) receipt and delivery events |
| `Interchange` | EDI interchange events |
| `Mailbox` | Mailbox events |
| `ECGridID` | Trading partner ID events |
| `Interconnect` | Partner interconnect events |
| `CarbonCopy` | Carbon copy rule events |
| `User` | User account events |
| `Network` | Network configuration events |

See [Appendix — ENUMs](../../appendix/enums.md) for the complete `Objects` enumeration.

## Code Examples

<Tabs groupId="lang">
<TabItem value="csharp" label="C#">

```csharp
// .NET 10 — dotnet-svcutil generated proxy
// List every active callback registration configured on mailbox 100
var events = await client.CallBackEventListExAsync(
    sessionID,
    networkID:    1,
    mailboxID:    100,
    showInactive: false);

foreach (var ev in events)
{
    Console.WriteLine(
        $"EventID={ev.CallBackEventID} Object={ev.SystemObject} " +
        $"Dir={ev.Direction} Status={ev.Status} URL={ev.URL}");
}
```

</TabItem>
<TabItem value="java" label="Java">

```java
// JAX-WS generated client
// wsimport -s src https://os.ecgrid.io/v4.1/prod/ECGridOS.asmx?WSDL

ECGridOS service = new ECGridOS();
ECGridOSPortType port = service.getECGridOSPort();

var result = port.CallBackEventListEx(sessionID /*, additional params */);
System.out.println(result);
```

</TabItem>
<TabItem value="nodejs" label="Node.js">

```javascript
// npm install soap
import soap from 'soap';

const WSDL = 'https://os.ecgrid.io/v4.1/prod/ECGridOS.asmx?WSDL';
const client = await soap.createClientAsync(WSDL);

const [result] = await client.CallBackEventListExAsync({
  SessionID: sessionId,
  // additional params
});
console.log(result);
```

</TabItem>
<TabItem value="python" label="Python">

```python
# pip install zeep
from zeep import Client

WSDL = 'https://os.ecgrid.io/v4.1/prod/ECGridOS.asmx?WSDL'
client = Client(WSDL)

result = client.service.CallBackEventListEx(
    SessionID=session_id,
    # additional params
)
print(result)
```

</TabItem>
</Tabs>

## REST Equivalent

See [Event List](../../rest-api/callbacks/event-list.md) — `POST /v2/callbacks/event-list`.
