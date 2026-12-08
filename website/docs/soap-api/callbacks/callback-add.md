---
title: CallBackAddEx
sidebar_position: 1
---
{/* AI Attribution — Loren Data AI Use Policy §8.2 | Tool: Claude Code (Anthropic) | 2026-05-07: Created SOAP CallBackAdd reference page - Greg Kolinski
    2026-05-07: Add multi-language code tabs (cURL, C#, Java, Node.js, Python) - Greg Kolinski
    2026-12-08: Retitle from ghost CallBackAdd to CallBackAddEx against v4.1 prod WSDL - Greg Kolinski
    2026-12-08: Convert admonitions to blockquotes per CLAUDE.md "What to Avoid" rule — fixes :::caution rendering as literal text - Greg Kolinski
*/}

import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';

# CallBackAddEx

Registers a new callback event so ECGridOS can POST notifications to your URL when the specified system object changes state, with full control over direction, frequency, retry, and HTTP authentication.

> ⚠️ **Established API:** The SOAP API is in maintenance mode. For new integrations use the [REST equivalent](../../rest-api/callbacks/create-callback.md).

## Method Signature

```
CallBackEventIDInfo CallBackAddEx(string SessionID, int NetworkID, int MailboxID, int UserID,
    Objects SystemObject, short ObjectStatus, Direction Direction, short Frequency,
    short MaxRetries, string URL, HTTPAuthType HTTPAuthentication, string HTTPUser,
    string HTTPPassword, Status Status)
```

## Parameters

| Parameter | Type | Required | Description |
|---|---|---|---|
| `SessionID` | string | Yes | Active session token from `Login()` |
| `NetworkID` | int | Yes | Network scope for the callback; `0` for all networks |
| `MailboxID` | int | Yes | Mailbox scope for the callback; `0` for all mailboxes under the network |
| `UserID` | int | Yes | User scope for the callback; `0` for all users |
| `SystemObject` | Objects | Yes | Object type that triggers the callback (e.g., `Parcel`, `Interchange`) |
| `ObjectStatus` | short | Yes | Status code filter — only events matching this object status are raised; `0` for all statuses |
| `Direction` | Direction | Yes | Traffic direction filter (`NoDir`, `OutBox`, `InBox`) |
| `Frequency` | short | Yes | Minimum interval in seconds between delivery attempts |
| `MaxRetries` | short | Yes | Maximum number of retry attempts before the queue entry is marked `Error` |
| `URL` | string | Yes | HTTPS endpoint that will receive the callback POST |
| `HTTPAuthentication` | HTTPAuthType | Yes | HTTP authentication method ECGridOS uses when calling your endpoint |
| `HTTPUser` | string | No | Username for HTTP Basic, Digest, or Certificate authentication; empty string if `None` |
| `HTTPPassword` | string | No | Password for HTTP Basic, Digest, or Certificate authentication; empty string if `None` |
| `Status` | Status | Yes | Initial status of the callback registration (`Active` to begin receiving notifications immediately) |

## Response Object — CallBackEventIDInfo

| Field | Type | Description |
|---|---|---|
| `CallBackEventID` | int | Identifier of the newly created callback event configuration |
| `NetworkID` | int | Network the callback is scoped to |
| `MailboxID` | int | Mailbox the callback is scoped to |
| `UserID` | int | User the callback is scoped to |
| `Created` | datetime | Timestamp when the callback was registered |
| `Modified` | datetime | Timestamp of the most recent modification |
| `SystemObject` | Objects | Object type that triggers this callback |
| `ObjectStatus` | short | Object status code filter |
| `StatusCode` | string | Status code string representation |
| `Direction` | Direction | Traffic direction filter |
| `Frequency` | short | Delivery retry interval in seconds |
| `MaxCalls` | short | Maximum retry attempts |
| `Status` | Status | Current status of the callback registration |
| `URL` | string | Registered callback endpoint URL |
| `HTTPAuthentication` | HTTPAuthentication | Nested object with `Type`, `User`, `Password` |
| `CallBackQueue` | ArrayOfCallBackQueueIDInfo | Collection of pending queue entries for this callback |

```xml
<!-- Example response XML -->
<CallBackAddExResult>
  <CallBackEventID>42</CallBackEventID>
  <NetworkID>1</NetworkID>
  <MailboxID>100</MailboxID>
  <UserID>0</UserID>
  <Created>2026-05-07T12:00:00</Created>
  <Modified>2026-05-07T12:00:00</Modified>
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
</CallBackAddExResult>
```

## ENUMs

### Objects

| Value | Description |
|---|---|
| `System` | System-level events |
| `User` | User account events |
| `Network` | Network configuration events |
| `Mailbox` | Mailbox events |
| `ECGridID` | Trading partner ID events |
| `Interconnect` | Partner interconnect events |
| `Parcel` | Parcel (file) receipt and delivery events |
| `Interchange` | EDI interchange events |
| `CarbonCopy` | Carbon copy rule events |
| `CallBackEvent` | Callback system events |
| `AS2` | AS2 communication events |
| `Comm` | Communication channel events |

See [Appendix — ENUMs](../../appendix/enums.md) for the full `Objects` enumeration.

### Direction

| Value | Description |
|---|---|
| `NoDir` | No direction specified — matches all directions |
| `OutBox` | Outbound traffic only |
| `InBox` | Inbound traffic only |

### HTTPAuthType

| Value | Description |
|---|---|
| `None` | No HTTP authentication |
| `Basic` | HTTP Basic authentication (Base64-encoded credentials) |
| `Digest` | HTTP Digest authentication |
| `Certificate` | Mutual TLS certificate-based authentication |

### Status

| Value | Description |
|---|---|
| `Development` | Registration created but not yet raising callbacks |
| `Active` | Registration is live and raising callbacks |
| `Preproduction` | Registration is in a pre-production/staging state |
| `Suspended` | Registration temporarily paused |
| `Terminated` | Registration permanently removed |

## Code Examples

<Tabs groupId="lang">
<TabItem value="csharp" label="C#">

```csharp
// .NET 10 — dotnet-svcutil generated proxy
// Register an active callback for inbound Parcel events on mailbox 100,
// retrying every 5 minutes up to 5 times with HTTP Basic auth
var result = await client.CallBackAddExAsync(
    sessionID,
    networkID:          1,
    mailboxID:          100,
    userID:             0,
    systemObject:       Objects.Parcel,
    objectStatus:       0,
    direction:          Direction.InBox,
    frequency:          300,
    maxRetries:         5,
    url:                "https://your-app.example.com/ecgrid/callback",
    httpAuthentication: HTTPAuthType.Basic,
    httpUser:           config["Callbacks:Username"],
    httpPassword:       config["Callbacks:Password"],
    status:             Status.Active);

Console.WriteLine($"Callback registered. CallBackEventID: {result.CallBackEventID}");
```

</TabItem>
<TabItem value="java" label="Java">

```java
// JAX-WS generated client
// wsimport -s src https://os.ecgrid.io/v4.1/prod/ECGridOS.asmx?WSDL

ECGridOS service = new ECGridOS();
ECGridOSPortType port = service.getECGridOSPort();

var result = port.CallBackAddEx(sessionID /*, additional params */);
System.out.println(result);
```

</TabItem>
<TabItem value="nodejs" label="Node.js">

```javascript
// npm install soap
import soap from 'soap';

const WSDL = 'https://os.ecgrid.io/v4.1/prod/ECGridOS.asmx?WSDL';
const client = await soap.createClientAsync(WSDL);

const [result] = await client.CallBackAddExAsync({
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

result = client.service.CallBackAddEx(
    SessionID=session_id,
    # additional params
)
print(result)
```

</TabItem>
</Tabs>

## REST Equivalent

See [Create Callback](../../rest-api/callbacks/create-callback.md) — `POST /v2/callbacks/create`.
